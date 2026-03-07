import { Router } from "express";
import { filtrarTransacoes, gastoMesAtual } from "../controllers/relatorio.js";

const router = Router();

router.get("/relatorio", filtrarTransacoes);
router.get("/relatorio/gastomes", gastoMesAtual);

export default router;