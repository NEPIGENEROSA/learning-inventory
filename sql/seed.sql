INSERT INTO categories (name, description)
VALUES
('Electrónica', 'Dispositivos tecnológicos'),
('Hogar', 'Productos para casa'),
('Gaming', 'Videojuegos y accesorios');

INSERT INTO products (name, price, stock, category_id)
VALUES
(
    'Portátil Lenovo',
    899.99,
    5,
    (SELECT id FROM categories WHERE name = 'Electrónica')
),
(
    'Silla Gaming',
    249.99,
    3,
    (SELECT id FROM categories WHERE name = 'Gaming')
),
(
    'Lámpara LED',
    39.99,
    10,
    (SELECT id FROM categories WHERE name = 'Hogar')
);
