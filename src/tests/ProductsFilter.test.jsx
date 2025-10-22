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

  // Verifica que aparezcan productos de frutas frescas inicialmente
  expect(screen.getByText(/Manzanas Fuji/i)).toBeInTheDocument();

  // Cambia el filtro a "Verduras Orgánicas"
  const button = screen.getByText("Verduras Orgánicas");
  fireEvent.click(button);

  // Espera que aparezca un producto de esa categoría
  expect(screen.getByText(/Zanahorias Orgánicas/i)).toBeInTheDocument();

  // Verifica que ya no aparezcan productos de otras categorías
  expect(screen.queryByText(/Manzanas Fuji/i)).toBeNull();
});
