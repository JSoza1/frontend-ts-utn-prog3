import type { IUser } from "../types/IUser";

// ===== Sesión activa =====
// Guarda en "userData" el usuario que tiene la sesión activa.
export const saveUser = (user: IUser): void => {
  const userJson = JSON.stringify(user);
  localStorage.setItem("userData", userJson);
};

// Recupera la sesión activa como texto JSON.
export const getUser = (): string | null => {
  return localStorage.getItem("userData");
};

// Elimina la sesión activa del navegador.
export const removeUser = (): void => {
  localStorage.removeItem("userData");
};

// ===== Base de datos simulada de usuarios =====
// Recupera todos los usuarios registrados.
export const getUsers = (): IUser[] => {
  // Se lee el texto guardado bajo la clave "users"
  const users = localStorage.getItem("users");

  // Si todavía no hay usuarios, se devuelve un array vacío
  if (!users) {
    return [];
  }

  try {
    // Se convierte el texto JSON nuevamente en un array
    const parsedUsers: unknown = JSON.parse(users);

    // Se verifica que el dato convertido sea realmente un array
    if (Array.isArray(parsedUsers)) {
      return parsedUsers as IUser[];
    }

    // Si el dato no es un array, se devuelve una lista vacía
    return [];

  } catch {
    // Si el JSON está dañado, se devuelve una lista vacía
    return [];
  }
};

// Persiste el arreglo completo de usuarios.
export const saveUsers = (users: IUser[]): void => {
  // Se convierte el array en texto para poder guardarlo
  localStorage.setItem("users", JSON.stringify(users));
};
