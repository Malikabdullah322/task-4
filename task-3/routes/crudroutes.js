import express from "express";
import { createUser, getUser, getUserById, updateUser, deleteUser } from "../controllers/crudController.js"


const router = express.Router()

router.post("/create", createUser);
router.get("/users", getUser);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

export default router
