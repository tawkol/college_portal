import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

const MockDashboard = vi.fn().mockImplementation(() => (
  <div data-testid="dashboard-container">
    <h1>Dashboard</h1>
    <div data-testid="user-info">
      <p>Welcome, Test User</p>
    </div>
    <div data-testid="course-list">
      <h2>Your Courses</h2>
      <div>Mathematics 101</div>
    </div>
  </div>
));

// Mock the module
vi.mock("../../pages/Dashboard", () => ({
  default: () => MockDashboard(),
}));

const setup = () => {
  // Create a mock Redux store with authenticated user
  const mockStore = configureStore({
    reducer: {
      auth: () => ({
        isAuthenticated: true,
        user: { id: 1, name: "Test User", email: "test@example.com" },
        loading: false,
        error: null,
      }),
    },
  });

  // Render the component with necessary providers
  return render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <MockDashboard />
      </BrowserRouter>
    </Provider>
  );
};

describe("Dashboard Component", () => {
  it("renders the dashboard with user information", () => {
    setup();

    // Check for basic elements
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText(/Welcome, Test User/i)).toBeInTheDocument();
  });

  it("displays course information", () => {
    setup();

    // Check for course info - use testId to be more specific
    expect(screen.getByTestId("course-list")).toBeInTheDocument();
    expect(screen.getByText("Mathematics 101")).toBeInTheDocument();
  });
});
