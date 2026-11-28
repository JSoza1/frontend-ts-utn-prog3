/*
Consigna:
Trabajo Práctico Integrador - TypeScript & Autenticación.

Evolucionar Food Store a un sistema con autenticación y roles, protegiendo
el contenido según el tipo de usuario mediante TypeScript y localStorage.

• Paso 1 - Registro (src/pages/auth/registro/):
  - Formulario con email y contraseña (sin selector de rol).
  - Guardar los usuarios en un array de objetos en localStorage bajo "users".

• Paso 2 - Login y sesión (src/pages/auth/login/):
  - Buscar en "users" una coincidencia de email y contraseña.
  - Si es correcta, guardar el usuario en "userData" para iniciar la sesión.

• Paso 3 - Protección de rutas (src/main.ts):
  - Centralizar en checkAuthUser() la validación al cargar cada página.
  - Si no hay sesión, redirigir al login.
  - Si el rol no coincide (ej. client en /admin/), redirigir a su zona permitida.
*/

import type { IUser } from "./types/IUser";
import type { Rol } from "./types/Rol";
import { getUser } from "./utils/localStorage";
import { navigate } from "./utils/navigate";

// ===== Guard de rutas =====
// Verifica que exista una sesión activa y que el rol sea el requerido.
export const checkAuthUser = (loginRoute: string, allowedRoute: string, requiredRole: Rol): void => {
  // Se busca la sesión guardada en localStorage
  const userData = getUser();

  // Si no hay sesión, el usuario debe iniciar sesión
  if (!userData) {
    navigate(loginRoute);
    return;
  }

  try {
    // Se convierte el texto JSON guardado en un objeto IUser
    const sessionUser: IUser = JSON.parse(userData);

    // Si la sesión no está activa, se vuelve al login
    if (!sessionUser.loggedIn) {
      navigate(loginRoute);
      return;
    }

    // Si el rol no coincide con el requerido, se redirige a su zona permitida
    if (sessionUser.role !== requiredRole) {
      navigate(allowedRoute);
    }
  } catch {
    // Si el JSON está dañado, se vuelve al login
    navigate(loginRoute);
  }
};
