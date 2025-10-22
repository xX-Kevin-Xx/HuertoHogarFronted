import React from "react";
import { render } from "@testing-library/react";
import App from "../App";

test("Renderiza la aplicación sin errores", () => {
  render(<App />);
});
