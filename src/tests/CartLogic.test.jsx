import React from "react";
import { render, fireEvent } from "@testing-library/react";
import Cart from "../components/pages/Cart";

test("Permite aumentar y disminuir cantidad de productos en el carrito", () => {
  const mockCart = [
    { id: 1, name: "Manzana Fuji", price: 1200, quantity: 1, image: "" },
  ];

  const mockUpdate = jest.fn();

  const { getByText } = render(
    <Cart
      cart={mockCart}
      onUpdateQuantity={mockUpdate}
      onRemoveFromCart={() => {}}
    />
  );

  // Simula aumentar cantidad
  const increaseButton = getByText("+");
  fireEvent.click(increaseButton);
  expect(mockUpdate).toHaveBeenCalledWith(1, 2);

  // Simula disminuir cantidad
  const decreaseButton = getByText("-");
  fireEvent.click(decreaseButton);
  expect(mockUpdate).toHaveBeenCalledWith(1, 0);
});
