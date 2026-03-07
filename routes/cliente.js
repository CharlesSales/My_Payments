import { Router } from "express";
import { listarClientes, criarCliente, alterarSenha } from "../controllers/clientes.js";

const router = Router();

router.get('/user/get', listarClientes);
router.post('/user/post', criarCliente);
router.put('/user/:userId', alterarSenha);

export default router;