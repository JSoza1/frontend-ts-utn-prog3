/* Consigna: ver el comienzo de main.ts.
   Interfaces que describen la forma exacta de los datos de la API. */

export interface Personaje {
  id: number;
  age: number;
  birthdate: string;
  gender: string;
  name: string;
  occupation: string;
  portrait_path: string;
  phrases: string[];
  status: string;
}

export interface RespuestaPersonajes {
  count: number;
  // next y prev pueden venir como string o como null (union type)
  next: string | null;
  prev: string | null;
  pages: number;
  // Array de personajes (no una tupla)
  results: Personaje[];
}
