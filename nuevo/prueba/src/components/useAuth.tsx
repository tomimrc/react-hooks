import { useEffect, useState } from 'react'

export type UsuarioAuth = {
	id: string
	name: string
}

type ResultadoUseAuth = {
	usuario: UsuarioAuth | null
	estaAutenticado: boolean
	iniciarSesion: (nuevoUsuario: UsuarioAuth) => void
	cerrarSesion: () => void
}

// Hook para manejar un usuario autenticado y persistirlo en el navegador.
//
// Cuándo usarlo:
// - Cuando querés mantener una sesión simple del lado del cliente.
// - Cuando necesitás iniciar y cerrar sesión sin repetir la misma lógica en varios componentes.
// - Cuando te alcanza con guardar el usuario en localStorage y no necesitás una solución completa de backend.
//
// Cómo funciona:
// - Recibe un usuario inicial opcional.
// - Crea un estado interno con useState para guardar el usuario actual.
// - Al montar el componente, intenta leer authUser desde localStorage para recuperar la sesión.
// - Devuelve funciones para iniciar sesión, cerrar sesión y consultar si existe un usuario activo.
//
// Qué devuelve:
// - usuario: el usuario actual o null si no hay sesión.
// - estaAutenticado: true cuando hay un usuario cargado.
// - iniciarSesion: guarda un usuario nuevo en estado y en localStorage.
// - cerrarSesion: limpia el estado y borra la sesión persistida.
export function useAuth(usuarioInicial: UsuarioAuth | null = null): ResultadoUseAuth {
	const [usuario, setUsuario] = useState<UsuarioAuth | null>(usuarioInicial)

	// Efecto que se ejecuta una sola vez cuando el componente se monta.
	// En ese momento intenta recuperar un usuario guardado previamente.
	useEffect(() => {
		const usuarioGuardado = window.localStorage.getItem('authUser')

		if (usuarioGuardado) {
			setUsuario(JSON.parse(usuarioGuardado) as UsuarioAuth)
		}
	}, [])

	// Guarda el usuario en estado y en localStorage.
	// Se usa cuando la app ya validó credenciales y quiere recordar la sesión.
	const iniciarSesion = (nuevoUsuario: UsuarioAuth) => {
		setUsuario(nuevoUsuario)
		window.localStorage.setItem('authUser', JSON.stringify(nuevoUsuario))
	}

	// Elimina la sesión activa.
	// Se usa para cortar el vínculo con el usuario actual y volver al estado anónimo.
	const cerrarSesion = () => {
		setUsuario(null)
		window.localStorage.removeItem('authUser')
	}

	return {
		usuario,
		estaAutenticado: usuario !== null,
		iniciarSesion,
		cerrarSesion,
	}
}
