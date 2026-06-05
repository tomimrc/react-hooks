import { useEffect, useState } from 'react'

type ParametrosConsulta = Record<string, string>

// Hook para leer los parámetros de la URL actual.
//
// Cuándo usarlo:
// - Cuando la pantalla depende de query strings como ?id=10 o ?filtro=activo.
// - Cuando querés conservar filtros, búsquedas o flags en la URL.
// - Cuando necesitás leer lo que el usuario o el router puso en la barra del navegador.
//
// Cómo funciona:
// - Lee window.location.search.
// - Convierte la cadena de consulta en pares clave/valor usando URLSearchParams.
// - Guarda esos parámetros en un estado local.
// - Escucha el evento popstate para actualizarse si el usuario navega hacia atrás o hacia adelante.
//
// Qué devuelve:
// - Un objeto con las claves y valores encontrados en la URL.
// - Si la URL no tiene query string, devuelve un objeto vacío.
//
// Nota importante:
// - Este hook no usa react-router-dom.
// - Es una versión simple para estudiar la idea de lectura de parámetros sin sumar dependencias extra.
export function useParams(): ParametrosConsulta {
	const leerParametrosActuales = () => {
		const parametrosURL = new URLSearchParams(window.location.search)
		const nuevosParametros: ParametrosConsulta = {}

		parametrosURL.forEach((valor, clave) => {
			nuevosParametros[clave] = valor
		})

		return nuevosParametros
	}

	const [parametros, setParametros] = useState<ParametrosConsulta>(leerParametrosActuales)

	// Actualiza el estado si el usuario navega hacia atrás o hacia adelante y cambia la URL.
	// Si la barra del navegador cambia, volvemos a leer la query string.
	useEffect(() => {
		const actualizarParametros = () => {
			setParametros(leerParametrosActuales())
		}

		window.addEventListener('popstate', actualizarParametros)

		return () => {
			window.removeEventListener('popstate', actualizarParametros)
		}
	}, [])

	return parametros
}
