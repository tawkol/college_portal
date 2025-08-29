// Basic test file for Login component
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router-dom";
import Login from "../Login";
import "@testing-library/jest-dom";

const setup = () => {
  // Create a mock Redux store
  const mockStore = configureStore({
    reducer: {
      auth: () => ({
        isAuthenticated: false,
        loading: false,
        error: null,
      }),
    },
  });

  // Render the component with necessary providers
  return render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    </Provider>
  );
};

describe("Login Component", () => {
  it("renders the login form", () => {
    setup();

    // Find the title (using heading role with specific name)
    const titleElement = screen.getByRole("heading", { name: /sign in/i });
    expect(titleElement).toBeInTheDocument();

    // Check for form fields
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();

    // Check for login button
    expect(
      screen.getByRole("button", { name: /sign in/i })
    ).toBeInTheDocument();
  });
});
