# Análisis SQL

## Diferencia entre INNER JOIN y LEFT JOIN

INNER JOIN devuelve únicamente los registros que tienen coincidencia en ambas tablas.

Ejemplo:
Mostrar productos que tienen una categoría asignada.

LEFT JOIN devuelve todos los registros de la tabla izquierda aunque no exista coincidencia en la tabla derecha.

Ejemplo:
Mostrar todas las categorías aunque algunas no tengan productos asociados.

LEFT JOIN es útil para detectar relaciones vacías o datos faltantes.