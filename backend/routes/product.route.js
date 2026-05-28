import express from "express"
import { deleteProducts, createProducts, updateProducts, getProducts} from "../controller/product.controller.js";

const router = express.Router();

// these post, get, delete are the CRUD(create , read, upadte adn delete) operations needed 
// everwhere in each router. Buuilding blocks they are:
// GET = READING
// POST = CREATING
// PUT/ PATCH = UPDATING
// DELETE = DESTROYING

router.get("/", getProducts)
router.post("/", createProducts)
router.put("/:id", updateProducts)
router.delete("/:id", deleteProducts) 

export default router;