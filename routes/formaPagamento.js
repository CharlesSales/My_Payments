import { Router } from "express";
import { listarFormasDePagamento, criarFormaDePagamento } from "../controllers/formaPagamento.js";

const router = Router();

router.get('/formaPagamento/get', listarFormasDePagamento);
router.post('/formaPagamento/post', criarFormaDePagamento);

export default router;