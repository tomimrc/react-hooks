import { useMemo as useReactMemo, type DependencyList } from 'react'

// Hook para guardar el resultado de un cálculo y evitar repetirlo en cada render.
//
// Cuándo usarlo:
// - Cuando el cálculo es costoso y no querés hacerlo en cada render.
// - Cuando el valor derivado depende de pocos datos y solo cambia si cambian esas dependencias.
// - Cuando querés mejorar rendimiento sin mover lógica a otro lado.
//
// Cómo funciona:
// - Recibe una función que calcula el valor.
// - Recibe una lista de dependencias.
// - React guarda el resultado anterior y solo vuelve a ejecutar la función si alguna dependencia cambió.
//
// Qué te aporta:
// - Evita trabajo innecesario.
// - Hace más predecible el render cuando el cálculo depende de estado o props específicas.
export function useMemo<ValorResultado>(
	calcularValor: () => ValorResultado,
	dependencias: DependencyList,
): ValorResultado {
	return useReactMemo(calcularValor, dependencias)
}
