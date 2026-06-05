import { useContext as useReactContext, type Context } from 'react'

// Hook para leer el valor de un contexto de React de forma tipada.
//
// Cuándo usarlo:
// - Cuando ya tenés un Context creado con React.createContext.
// - Cuando querés acceder a un valor compartido por varios componentes sin hacer prop drilling.
// - Cuando trabajás con providers de tema, autenticación, idioma o estado global.
//
// Cómo funciona:
// - Recibe una instancia de Context.
// - Devuelve el valor actual que entregó el Provider más cercano en el árbol.
// - Si no hay Provider, React devolverá el valor por defecto definido al crear el contexto.
//
// Qué devuelve:
// - El valor tipado del contexto.
// - Eso te permite autocompletado, validación de tipos y menos errores al consumirlo.
export function useContext<ValorTipo>(contexto: Context<ValorTipo>): ValorTipo {
	return useReactContext(contexto)
}
