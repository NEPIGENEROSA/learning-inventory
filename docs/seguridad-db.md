# Seguridad de base de datos

## ¿Qué es una inyección SQL?

La inyección SQL es una vulnerabilidad que ocurre cuando la entrada del usuario se concatena directamente dentro de una consulta SQL.

Un atacante puede modificar la consulta original y acceder, modificar o eliminar información de la base de datos.

## Ejemplo inseguro

```js
const query = "SELECT * FROM products WHERE id = " + userId;