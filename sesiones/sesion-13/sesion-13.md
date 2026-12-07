Conviene usar callbacks porque casi todas las funciones que hacen operaciones parecidas comparten la misma estructura y
solo cambia un pedazo. Si escribo una función completa para sumar, otra para restar y otra para multiplicar, en cada una
repito lo mismo: recibir los números, recorrerlos o procesarlos, y devolver el resultado. Lo único distinto es la operación
del medio. Con un callback, esa parte que cambia se recibe como parámetro y la función base se escribe una sola vez.

Esto trae ventajas bastante prácticas. El código es más corto, y si hay que corregir algo del flujo 
común (por ejemplo, validar que los datos lleguen bien), se arregla en un solo lugar y no en cinco. También se pueden 
agregar operaciones nuevas sin tocar la función original: basta con pasarle otro callback. Y con TypeScript, el tipo 
del callback (por ejemplo (a: number, b: number) => number) obliga a que la función que se pase tenga la forma correcta, así 
que los errores salen al compilar y no cuando el programa ya está corriendo.