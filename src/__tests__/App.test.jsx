import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

test("renders the Get started heading", () => {
  render(<App />);
  const headerElement = screen.getByRole("heading", { name: "Get started" });
  expect(headerElement).toBeInTheDocument();
});

test("increments count on button click", () => {
  render(<App />);
  const buttonElement = screen.getByText(/Count is 0/i);
  expect(buttonElement).toBeInTheDocument();

  fireEvent.click(buttonElement);
  expect(buttonElement).toHaveTextContent("Count is 1");

  fireEvent.click(buttonElement);
  expect(buttonElement).toHaveTextContent("Count is 2");
});
