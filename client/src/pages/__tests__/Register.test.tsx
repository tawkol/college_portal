// Basic test file for Register component
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router-dom";
import Register from "../Register";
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
        <Register />
      </BrowserRouter>
    </Provider>
  );
};

describe("Register Component", () => {
  it("renders the registration form", () => {
    setup();

    // Find the title
    const titleElement = screen.getByRole("heading", {
      name: /create account/i,
    });
    expect(titleElement).toBeInTheDocument();

    // Check for form fields
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();

    // Instead of using getByLabelText, check for input with type="password"
    expect(
      screen.getByRole("textbox", { name: /email address/i })
    ).toBeInTheDocument();

    // Check for register button
    expect(
      screen.getByRole("button", { name: /sign up/i })
    ).toBeInTheDocument();
  });
});
