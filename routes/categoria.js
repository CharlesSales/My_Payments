import { Router } from "express";
import { listarCategorias } from "../controllers/categoria.js";

const router = Router();

router.get('/listarCategoria', listarCategorias);

export default router;