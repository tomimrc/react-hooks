import { useEffect as useReactEffect, type DependencyList, type EffectCallback } from 'react'

// Hook para ejecutar una función después de renderizar el componente.
//
// Cuándo usarlo:
// - Cuando necesitás sincronizar el componente con algo externo: una API, un evento del DOM, un timer o una suscripción.
// - Cuando una acción debe correr al montar el componente, al cambiar ciertos valores o al desmontarlo.
//
// Cómo funciona:
// - La primera función contiene el efecto principal.
// - El segundo parámetro es la lista de dependencias.
// - Si una dependencia cambia, React vuelve a ejecutar el efecto.
// - Si el efecto devuelve una función, esa función se usa para limpiar recursos antes del próximo efecto o al desmontar.
//
// Ejemplo mental:
// - Si observás `busqueda`, el efecto se repite cada vez que cambia `busqueda`.
// - Eso permite volver a consultar datos, recalcular algo o actualizar una suscripción.
export function useEffect(
	efecto: EffectCallback,
	dependencias?: DependencyList,
): void {
	useReactEffect(efecto, dependencias)
}
