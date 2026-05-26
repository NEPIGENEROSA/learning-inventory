# Learning Inventory

Proyecto fullstack desarrollado con React, Express, PostgreSQL y Neon.

La aplicación permite gestionar productos y categorías mediante una base de datos relacional conectada a una API backend.

## Tecnologías utilizadas

### Frontend
- React
- Vite

### Backend
- Node.js
- Express

### Base de datos
- PostgreSQL
- Neon

## Funcionalidades

- Crear categorías
- Gestionar productos
- Relaciones entre tablas mediante foreign keys
- Consultas SQL con JOIN
- Operaciones CRUD básicas
- Seguridad mediante consultas parametrizadas

## Estructura del proyecto

```bash
project/
│
├── client/
├── server/
├── sql/
├── docs/
└── README.md
```

## Scripts SQL

Dentro de la carpeta `sql/` se encuentran:
- `schema.sql` → creación de tablas
- `seed.sql` → inserción de datos iniciales

## Documentación técnica

Dentro de `docs/`:
- arquitectura-datos.md
- analisis-sql.md
- seguridad-db.md

## Objetivos del proyecto

- Aprender fundamentos de bases de datos relacionales
- Conectar una aplicación fullstack con PostgreSQL
- Trabajar con Neon y Vercel
- Aplicar buenas prácticas de seguridad SQL

## Estado actual

Actualmente el proyecto tiene:
- Base de datos creada en Neon
- Tablas y relaciones configuradas
- Datos de prueba insertados
- Consultas SQL funcionales
- Documentación técnica inicial