import type { Rol } from "./Rol";

// Contrato de datos de un usuario del sistema
export interface IUser {
  email: string;
  password: string;
  loggedIn: boolean;
  role: Rol;
}
