# Arquitectura de datos

La columna category_id en la tabla products funciona como una foreign key que conecta cada producto con una categoría existente.

Esto garantiza la integridad relacional de la base de datos y evita que existan productos asociados a categorías inexistentes.

En este proyecto se ha utilizado ON DELETE RESTRICT porque es la opción más segura. De esta forma no se puede eliminar una categoría si todavía tiene productos asociados.

Usar ON DELETE CASCADE podría eliminar automáticamente todos los productos relacionados y provocar pérdida accidental de datos.