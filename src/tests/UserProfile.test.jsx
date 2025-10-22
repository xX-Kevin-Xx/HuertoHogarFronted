import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import UserProfile from "../components/pages/UserProfile";

describe("UserProfile Component", () => {
  const mockUser = {
    name: "Kevin Catalan",
    email: "kevin@example.com",
    phone: "+56 9 1234 5678",
    address: "Santiago, Chile",
    loyaltyPoints: 120
  };

  const mockOnBackToHome = jest.fn();
  const mockOnUpdateProfile = jest.fn();

  beforeEach(() => {
    render(
      <UserProfile
        user={mockUser}
        onBackToHome={mockOnBackToHome}
        onUpdateProfile={mockOnUpdateProfile}
      />
    );
  });

  test("Renderiza los datos del usuario correctamente", () => {
    expect(screen.getByDisplayValue("Kevin Catalan")).toBeInTheDocument();
    expect(screen.getByDisplayValue("kevin@example.com")).toBeInTheDocument();
    expect(screen.getByText(/120/)).toBeInTheDocument();
  });

  test("Renderiza los botones principales correctamente", () => {
  const saveButton = screen.getByRole("button", { name: /Guardar Cambios/i });
  const backButton = screen.getByRole("button", { name: /Volver al Inicio/i });

  expect(saveButton).toBeInTheDocument();
  expect(backButton).toBeInTheDocument();
});


  test("Llama a las funciones de actualización y retorno al enviar", () => {
    const submitButton = screen.getByRole("button", { name: /Guardar Cambios/i });
    fireEvent.click(submitButton);

    expect(mockOnUpdateProfile).toHaveBeenCalledTimes(1);
    expect(mockOnBackToHome).toHaveBeenCalledTimes(1);
  });
});
