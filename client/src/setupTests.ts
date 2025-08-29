// setup file for testing environment
import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock matchMedia for material-ui tests
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Global mock for Material UI icons to avoid too many file handles
vi.mock("@mui/icons-material", () => {
  return new Proxy(
    {},
    {
      get: (_, prop) => {
        if (prop === "__esModule") {
          return true;
        }
        // Return a function that returns a mock component (not using JSX here)
        return () => ({
          type: "div",
          props: {
            "data-testid": `mui-icon-${String(prop)}`,
            children: String(prop),
          },
        });
      },
    }
  );
});

// Mock IntersectionObserver
class IntersectionObserver {
  observe = vi.fn();
  disconnect = vi.fn();
  unobserve = vi.fn();
}

Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  configurable: true,
  value: IntersectionObserver,
});

// Mock scrollTo
window.scrollTo = vi.fn();
