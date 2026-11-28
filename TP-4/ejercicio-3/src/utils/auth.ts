import { removeUser } from "./localStorage";
import { navigate } from "./navigate";

// Cierra la sesión y vuelve al formulario de login.
export const logout = (): void => {
  removeUser();
  navigate("/src/pages/auth/login/login.html");
};
