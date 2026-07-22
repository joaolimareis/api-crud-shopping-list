import express from "express";
import { getALLItems, createItems, getAllItemsById, updateItem, deleteItem, pacthItem} from "../controllers/itemController.js";
const router = express.Router()

router.get("/itens", getALLItems)
router.post("/item", createItems)
router.get("/item/:id", getAllItemsById)
router.put("/item/:id",updateItem)
router.delete("/item/:id", deleteItem)
router.patch("/item/:id", pacthItem )

export default router