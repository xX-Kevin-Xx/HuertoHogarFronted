import { calculateTotal, addToCart, removeFromCart } from "../utils/cartUtils";

test("calculateTotal suma correctamente los items", () => {
  const cart = [
    { id: "A", price: 1000, quantity: 2 },
    { id: "B", price: 500, quantity: 1 },
  ];
  expect(calculateTotal(cart)).toBe(2500);
});

test("addToCart agrega un nuevo producto si no existe", () => {
  const cart = [];
  const product = { id: "X", name: "Test", price: 100 };
  const result = addToCart(cart, product);
  expect(result).toHaveLength(1);
  expect(result[0].quantity).toBe(1);
  expect(result[0].id).toBe("X");
});

test("addToCart aumenta cantidad si producto existe", () => {
  const cart = [{ id: "X", price: 100, quantity: 1 }];
  const product = { id: "X", name: "Test", price: 100 };
  const result = addToCart(cart, product);
  expect(result).toHaveLength(1);
  expect(result[0].quantity).toBe(2);
});

test("removeFromCart elimina correctamente", () => {
  const cart = [{ id: "X", price: 100, quantity: 1 }, { id: "Y", price: 200, quantity: 1 }];
  const result = removeFromCart(cart, "X");
  expect(result.find(i => i.id === "X")).toBeUndefined();
  expect(result).toHaveLength(1);
});
