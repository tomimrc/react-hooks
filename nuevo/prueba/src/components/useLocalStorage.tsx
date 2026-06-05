import { useEffect, useState } from 'react'

// Hook para trabajar con localStorage de forma completa y reutilizable.
//
// Cuándo usarlo:
// - Cuando querés persistir un valor del lado del navegador entre recargas.
// - Cuando necesitás leer un valor guardado al iniciar el componente.
// - Cuando querés mantener sincronizados el estado de React y localStorage.
// - Cuando querés tener operaciones claras para guardar, borrar y restaurar un valor.
//
// Cómo funciona:
// - Recibe una clave y un valor inicial.
// - Intenta leer primero lo que ya existe en localStorage para esa clave.
// - Si encuentra algo, lo usa como estado inicial.
// - Si no encuentra nada, usa el valor inicial que le pasaste.
// - Cada vez que el valor cambia, lo guarda automáticamente en localStorage.
// - También escucha cambios de localStorage hechos desde otra pestaña.
//
// Qué devuelve:
// - valor: el valor actual que está en React.
// - guardarValor: actualiza el estado y, por consecuencia, localStorage.
// - eliminarValor: borra la clave específica.
// - restaurarValorInicial: vuelve al valor inicial y lo guarda otra vez.
// - existeValorGuardado: indica si la clave existe en localStorage.
// - recargarDesdeLocalStorage: vuelve a leer la clave desde el almacenamiento.
type ResultadoLocalStorage<TipoValor> = {
	valor: TipoValor
	guardarValor: (nuevoValor: TipoValor) => void
	eliminarValor: () => void
	restaurarValorInicial: () => void
	existeValorGuardado: boolean
	recargarDesdeLocalStorage: () => void
}

export function useLocalStorage<TipoValor>(
	clave: string,
	valorInicial: TipoValor,
): ResultadoLocalStorage<TipoValor> {
	const leerValorInicial = (): TipoValor => {
		if (typeof window === 'undefined') {
			return valorInicial
		}

		try {
			const valorGuardado = window.localStorage.getItem(clave)

			if (valorGuardado === null) {
				return valorInicial
			}

			return JSON.parse(valorGuardado) as TipoValor
		} catch {
			return valorInicial
		}
	}

	// Estado local que refleja el valor actual persistido en localStorage.
	const [valor, setValor] = useState<TipoValor>(leerValorInicial)

	// Cuando el estado cambia, se guarda el nuevo valor en localStorage.
	// Esto mantiene sincronizados React y el navegador sin que tengas que hacerlo a mano en cada componente.
	useEffect(() => {
		if (typeof window === 'undefined') {
			return
		}

		try {
			window.localStorage.setItem(clave, JSON.stringify(valor))
		} catch {
			// Si el navegador bloquea el almacenamiento o el dato no puede serializarse,
			// simplemente dejamos que la app siga funcionando con el estado en memoria.
		}
	}, [clave, valor])

	// Si otra pestaña o ventana cambia el mismo localStorage,
	// este efecto permite que nuestro componente se entere y se actualice.
	useEffect(() => {
		if (typeof window === 'undefined') {
			return
		}

		const sincronizarDesdeOtraPestana = (evento: StorageEvent) => {
			if (evento.key !== clave) {
				return
			}

			if (evento.newValue === null) {
				setValor(valorInicial)
				return
			}

			try {
				setValor(JSON.parse(evento.newValue) as TipoValor)
			} catch {
				setValor(valorInicial)
			}
		}

		window.addEventListener('storage', sincronizarDesdeOtraPestana)

		return () => {
			window.removeEventListener('storage', sincronizarDesdeOtraPestana)
		}
	}, [clave, valorInicial])

	// Guarda un valor nuevo en el estado.
	// El efecto superior se encarga después de persistirlo en localStorage.
	const guardarValor = (nuevoValor: TipoValor) => {
		setValor(nuevoValor)
	}

	// Elimina la clave concreta de localStorage y vuelve al valor inicial.
	const eliminarValor = () => {
		if (typeof window !== 'undefined') {
			window.localStorage.removeItem(clave)
		}

		setValor(valorInicial)
	}

	// Restaura el valor inicial y vuelve a guardarlo.
	// Es útil cuando querés resetear preferencias o limpiar un formulario persistido.
	const restaurarValorInicial = () => {
		setValor(valorInicial)
	}

	// Vuelve a leer la clave directamente desde localStorage.
	// Sirve si querés forzar una recarga manual del dato persistido.
	const recargarDesdeLocalStorage = () => {
		setValor(leerValorInicial())
	}

	return {
		valor,
		guardarValor,
		eliminarValor,
		restaurarValorInicial,
		existeValorGuardado: typeof window !== 'undefined' && window.localStorage.getItem(clave) !== null,
		recargarDesdeLocalStorage,
	}
}