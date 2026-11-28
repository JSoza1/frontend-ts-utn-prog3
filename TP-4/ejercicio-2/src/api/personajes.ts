/* Consigna: ver el comienzo de main.ts.
   Capa API: hace el fetch y devuelve los datos ya tipados. */

import type { Personaje, RespuestaPersonajes } from '../types/personaje'

const URL_API = 'https://thesimpsonsapi.com/api/characters'

export const obtenerPersonajes = async (): Promise<Personaje[]> => {
    try {
        // Pedido HTTP a la API
        const respuesta = await fetch(URL_API);

        // Verificación de errores del servidor
        if (!respuesta.ok) {
            throw new Error("Error al cargar datos");
        }

        // Se tipa la respuesta del .json() con la interfaz RespuestaPersonajes
        const datos = await respuesta.json() as RespuestaPersonajes;

        // Verificación por consola antes de renderizar
        console.log("Personajes obtenidos:", datos.results);

        // La función promete Personaje[], por eso se devuelve solo results
        return datos.results;
    } catch (error) {
        console.error(error);
        return [];
    }
}
