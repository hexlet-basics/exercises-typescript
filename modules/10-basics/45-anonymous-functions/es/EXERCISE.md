Una tienda calcula el precio medio a partir de una lista de precios guardada en una hoja de cálculo, y el contenido de todas las celdas llega como cadenas. Algunos productos no tienen precio, por lo que la celda está vacía o contiene el texto «agotado». Al convertirla en número, una cadena vacía se transforma en cero y reduce el precio medio, mientras que el texto se convierte en `NaN` y arruina todo el cálculo. Por eso la tienda primero selecciona de la lista solo los precios reales.

Completa la función `getPrices()`. Recibe un array de cadenas `cells` con el contenido de las celdas y devuelve un array de precios en forma de números. Se considera precio un número mayor que cero. La función `Number()` convierte una cadena en número.

```typescript
getPrices(["1200", "", "agotado", "350"]); // [1200, 350]
getPrices(["", "agotado"]); // []
```

Resuelve la tarea con funciones anónimas. No hace falta indicar los tipos de sus parámetros, porque TypeScript los infiere.
