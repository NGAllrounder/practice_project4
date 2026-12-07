import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import SearchResults from "./searchResults";

vi.mock("../../App.jsx", () => ({
  Container: ({ children }) => <div>{children}</div>,
  Button: ({ children, onClick }) => <button onClick={onClick}>{children}</button>,
}));

const sampleFoods = [
  {
    name: "RAMEN",
    price: 25,
    text: "Delicious ramen",
    image: "/images/ramen.png",
    type: "lunch",
  },
];

test("renders food item and handles add to cart click", () => {
  const addToCart = vi.fn();
  render(<SearchResults data={sampleFoods} addToCart={addToCart} />);

  expect(screen.getByText("RAMEN")).toBeTruthy();
  fireEvent.click(screen.getByText("$25.00"));
  expect(addToCart).toHaveBeenCalledTimes(1);
});