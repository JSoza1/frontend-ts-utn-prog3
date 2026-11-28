// Home del Administrador - la consigna del integrador está en src/main.ts.
import { checkAuthUser } from "../../../main";
import { logout } from "../../../utils/auth";

// Se obtiene el botón de cerrar sesión del DOM.
const buttonLogout = document.querySelector<HTMLButtonElement>("#logoutButton");

// Se cierra la sesión cuando el usuario hace clic.
buttonLogout?.addEventListener("click", () => {
  logout();
});

// Se protege esta página para que solo pueda acceder un admin.
const initPage = (): void => {
  checkAuthUser(
    "/src/pages/auth/login/login.html", // si no hay sesión, va al login
    "/src/pages/client/home/home.html", // si es client, va a su home
    "admin" // rol requerido para esta página
  );
};

// Se ejecuta la verificación al cargar la página.
initPage();
