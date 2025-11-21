import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Products from "../components/pages/Products";

test("Filtra productos por categoría correctamente", () => {
  const mockAddToCart = jest.fn();
  const mockBackToHome = jest.fn();

  render(
    <Products
      onAddToCart={mockAddToCart}
      onBackToHome={mockBackToHome}
      initialCategory="Todos"
      onOpenCart={() => {}}
      cartItemsCount={0}
      onOpenReviews={() => {}}
    />
  );

  expect(screen.getByText(/Manzanas Fuji/i)).toBeInTheDocument();

  const button = screen.getByText("Verduras Orgánicas");
  fireEvent.click(button);

  expect(screen.getByText(/Zanahorias Orgánicas/i)).toBeInTheDocument();

  expect(screen.queryByText(/Manzanas Fuji/i)).toBeNull();
});
