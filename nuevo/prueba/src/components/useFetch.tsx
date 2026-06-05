import { useEffect, useRef, useState } from 'react'

type MetodoHttp = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type OpcionesFetch = Omit<RequestInit, 'body' | 'method'> & {
	metodo?: MetodoHttp
	body?: unknown
}

type ResultadoFetch<TipoDato> = {
	dato: TipoDato | null
	error: string | null
	cargando: boolean
	refrescar: () => Promise<void>
	cancelar: () => void
	reiniciar: () => void
}

// Hook para consumir una API con fetch de forma completa y reutilizable.
//
// Cuándo usarlo:
// - Cuando querés traer datos desde un endpoint sin repetir la lógica en cada componente.
// - Cuando necesitás manejar cargando, error, éxito y cancelación en un mismo lugar.
// - Cuando querés un ejemplo claro de ciclo completo de consumo de API.
//
// Cómo funciona:
// - Recibe una URL, opciones de configuración y una bandera para disparar la carga automáticamente.
// - Mantiene tres estados principales: dato, error y cargando.
// - Ejecuta la petición con fetch.
// - Si la respuesta no es correcta, guarda un mensaje de error.
// - Si la respuesta es correcta, convierte el JSON y lo guarda en estado.
// - Permite repetir la petición, cancelar la actual o reiniciar el estado.
//
// Qué devuelve:
// - dato: el resultado devuelto por la API o null si todavía no hay respuesta.
// - error: un mensaje de error legible o null si todo salió bien.
// - cargando: indica si hay una petición en curso.
// - refrescar: vuelve a ejecutar la petición manualmente.
// - cancelar: aborta la petición en curso.
// - reiniciar: limpia dato y error para volver a un estado inicial.
export function useFetch<TipoDato>(
	url: string,
	opciones: OpcionesFetch = {},
	automatico: boolean = true,
): ResultadoFetch<TipoDato> {
	const controladorAbortar = useRef<AbortController | null>(null)

	const [dato, setDato] = useState<TipoDato | null>(null)
	const [error, setError] = useState<string | null>(null)
	const [cargando, setCargando] = useState<boolean>(false)

	// Convierte la configuración recibida en una petición válida para fetch.
	// Si el body es un objeto, lo serializa a JSON para enviarlo por la red.
	const construirOpciones = (): RequestInit => {
		const { metodo = 'GET', body, headers, ...restoOpciones } = opciones

		const cabeceras = new Headers(headers)

		if (body !== undefined && !(body instanceof FormData)) {
			cabeceras.set('Content-Type', 'application/json')
		}

		return {
			...restoOpciones,
			method: metodo,
			headers: cabeceras,
			body:
				body === undefined
					? undefined
					: body instanceof FormData
						? body
						: JSON.stringify(body),
		}
	}

	// Ejecuta la llamada a la API y actualiza el estado según el resultado.
	const ejecutarFetch = async () => {
		if (typeof window === 'undefined') {
			return
		}

		controladorAbortar.current?.abort()

		const nuevoControlador = new AbortController()
		controladorAbortar.current = nuevoControlador

		setCargando(true)
		setError(null)

		try {
			const respuesta = await fetch(url, {
				...construirOpciones(),
				signal: nuevoControlador.signal,
			})

			if (!respuesta.ok) {
				throw new Error(`La petición falló con estado ${respuesta.status}`)
			}

			const contenido = (await respuesta.json()) as TipoDato
			setDato(contenido)
		} catch (errorDesconocido) {
			if (errorDesconocido instanceof DOMException && errorDesconocido.name === 'AbortError') {
				return
			}

			const mensajeError = errorDesconocido instanceof Error
				? errorDesconocido.message
				: 'No se pudo completar la petición'

			setError(mensajeError)
		} finally {
			setCargando(false)
		}
	}

	// Permite repetir la solicitud cuando el componente lo necesite.
	// Útil para botones de recarga o reintentos manuales.
	const refrescar = async () => {
		await ejecutarFetch()
	}

	// Corta la petición activa.
	// Se usa cuando el componente se desmonta o cuando querés cancelar una consulta vieja.
	const cancelar = () => {
		controladorAbortar.current?.abort()
	}

	// Limpia el resultado anterior para volver a un estado inicial.
	// No hace una nueva petición: solo borra lo que había en memoria.
	const reiniciar = () => {
		setDato(null)
		setError(null)
		setCargando(false)
	}

	// Dispara la petición automáticamente cuando la URL o las opciones cambian.
	// Si automatico es false, el hook queda preparado para que llames refrescar manualmente.
	useEffect(() => {
		if (!automatico || !url) {
			return
		}

		ejecutarFetch()

		return () => {
			controladorAbortar.current?.abort()
		}
	}, [automatico, url])

	return {
		dato,
		error,
		cargando,
		refrescar,
		cancelar,
		reiniciar,
	}
}