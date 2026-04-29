import { Router } from "express";
import { listarTransacoes, cadastrarTransancao, listarTransacoesPorUser, cadastrarTransacaoFromIA } from "../controllers/transacoes.js";

const router = Router();

router.get('/transacoes', listarTransacoes);
router.get('/transacoes/usuario/:userId', listarTransacoesPorUser);
router.post('/transacoes', cadastrarTransancao);
router.post('/transacoes/from-ia', cadastrarTransacaoFromIA);

export default router;