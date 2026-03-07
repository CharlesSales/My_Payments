import { Router } from "express";
import { listarTransacoes, cadastrarTransancao, listarTransacoesPorUser } from "../controllers/transacoes.js";

const router = Router();

router.get('/transacoes', listarTransacoes);
router.get('/transacoes/usuario/:userId', listarTransacoesPorUser);
router.post('/transacoes', cadastrarTransancao);

export default router;