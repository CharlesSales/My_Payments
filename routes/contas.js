import { Router } from "express";
import { listarContas, cadastrarConta, listarContasPorUsuario } from "../controllers/contas.js";

const router = Router();

router.get('/contas', listarContas);
router.get('/contas/usuario/:userId', listarContasPorUsuario);
router.post('/contas', cadastrarConta);

export default router;