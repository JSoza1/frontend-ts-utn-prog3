// Vista de Registro - la consigna del integrador está en src/main.ts.
import type { IUser } from "../../../types/IUser";
import type { Rol } from "../../../types/Rol";
import { getUsers, saveUsers } from "../../../utils/localStorage";
import { navigate } from "../../../utils/navigate";

// Formulario de registro
const form = document.querySelector<HTMLFormElement>("#form");

// Escucha el evento submit - '?.' indica que el form puede ser null, y si lo es, no se ejecuta el addEventListener.
form?.addEventListener("submit", (event: Event) => {
  event.preventDefault();

  // FormData obtiene los valores de los inputs usando sus atributos name.
  const formElement = event.currentTarget as HTMLFormElement;
  const formData = new FormData(formElement);

  // Se normaliza el email para evitar duplicados por mayúsculas.
  const email = (formData.get("email") as string).trim().toLowerCase();
  const password = formData.get("password") as string;
  const users = getUsers();

  // Se revisan todos los usuarios para evitar emails duplicados.
  let emailAlreadyRegistered = false;
  users.forEach((user) => {
    if (user.email === email) {
      emailAlreadyRegistered = true;
    }
  });

  if (emailAlreadyRegistered) {
    alert("Ese email ya está registrado.");
    return;
  }

  let role: Rol = "client";

  // El rol se define según el email. El enunciado del TP no aclara cómo
  // asignarlo, así que se usa este criterio para poder probar el admin.
  if (email === "admin@tp4.com") {
    role = "admin";
  }

  const newUser: IUser = {
    email,
    password,
    role,
    loggedIn: false,
  };

  // Se agrega el usuario nuevo al array y se guarda en localStorage.
  saveUsers([...users, newUser]);

  alert("Registro exitoso. Ahora podés iniciar sesión.");

  // Se redirige al login.
  navigate("../login/login.html");
});
