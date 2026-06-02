import { sql } from "../lib/db.js";

export const getProducts = async (req, res) => {
  try {
    const products = await sql`
      SELECT 
        products.id,
        products.name,
        products.price,
        products.stock,
        categories.name AS category
      FROM products
      INNER JOIN categories
      ON products.category_id = categories.id
      ORDER BY products.name ASC
    `;

    res.json(products);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching products"
    });
  }
};

export const createProduct = async (req, res) => {
  try {

    const {
      name,
      price,
      stock,
      category_id
    } = req.body;

    const newProduct = await sql`
      INSERT INTO products (
        name,
        price,
        stock,
        category_id
      )
      VALUES (
        ${name},
        ${price},
        ${stock},
        ${category_id}
      )
      RETURNING *
    `;

    res.status(201).json(newProduct);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error creating product"
    });
  }
};