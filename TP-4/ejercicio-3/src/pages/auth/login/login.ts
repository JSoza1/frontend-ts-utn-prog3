// Vista de Login - la consigna del integrador está en src/main.ts.
import type { IUser } from "../../../types/IUser";
import { getUsers, saveUser } from "../../../utils/localStorage";
import { navigate } from "../../../utils/navigate";

const form = document.querySelector<HTMLFormElement>("#form");

// Escucha el evento submit - '?.' indica que el form puede ser null, y si lo es, no se ejecuta el addEventListener.
form?.addEventListener("submit", (event: Event) => {
  event.preventDefault();

  // FormData obtiene los valores usando el atributo name de cada input.
  const formElement = event.currentTarget as HTMLFormElement;
  const formData = new FormData(formElement);

  // El email se normaliza para comparar sin importar mayúsculas ni espacios.
  const email = (formData.get("email") as string).trim().toLowerCase();
  const password = formData.get("password") as string;

  // Se obtienen todos los usuarios guardados en localStorage.
  const users = getUsers();

  // Se busca un usuario que coincida con ambos datos.
  let loggedUser: IUser | undefined;
  users.forEach((user) => {
    if (user.email === email && user.password === password) {
      loggedUser = user;
    }
  });

  // Si no hay coincidencias, se muestra un error y se corta el flujo.
  if (!loggedUser) {
    alert("El email o la contraseña son incorrectos.");
    return;
  }

  // Se arma la sesión activa con loggedIn en true.
  const sessionUser: IUser = {
    email: loggedUser.email,
    password: loggedUser.password,
    role: loggedUser.role,
    loggedIn: true,
  };

  // Se guarda la sesión en localStorage bajo "userData".
  saveUser(sessionUser);

  // El rol guardado determina la zona permitida.
  if (sessionUser.role === "admin") {
    navigate("/src/pages/admin/home/home.html");
  } else {
    navigate("/src/pages/client/home/home.html");
  }
});
