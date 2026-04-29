import { pool } from "../db/db.js";
import { cadastrarTransacaoFromIAData, validarDadosIA } from "../service/transacaoService.js";

// Listar todas as transações do banco
export async function listarTransacoes(req, res) {
    try {
        const [result] = await pool.execute(`
    SELECT
    transacoes.id,
    users.nome AS usuario,
    contas.nome AS conta,
    categoria.nome_categoria AS categoria,
    valor
        FROM transacoes
        JOIN users 
            ON transacoes.user_id = users.id
        JOIN contas 
            ON transacoes.conta_id = contas.id
        JOIN categoria 
            ON transacoes.categoria_id = categoria.id;
`);
        return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            message: "Erro no servidor",
            error: error.message
        });
    }
}

// Buscar transação por Usuarios
export async function listarTransacoesPorUser(req, res) {
    try {
        const { userId } = req.params;
        const [result] = await pool.execute(`
    SELECT
    transacoes.id,
    users.nome AS usuario,
    contas.nome AS conta,
    valor,
    categoria.nome_categoria AS categoria,
    descricao,
    data_transacao
FROM transacoes
JOIN users 
    ON transacoes.user_id = users.id
JOIN contas 
    ON transacoes.conta_id = contas.id
JOIN categoria 
    ON transacoes.categoria_id = categoria.id
WHERE transacoes.user_id = ?
ORDER BY transacoes.id DESC
`, [userId]);
        return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            message: "Erro no servidor",
            error: error.message
        });
    }
}


//Função para buscar Data e hora atual:
function getDate() {
    const now = new Date();
    return now.toISOString().slice(0, 19).replace('T', ' ');
}

// Função para Cadastrar Transação
export async function cadastrarTransancao(req, res) {
    try {
        const { user_id, conta_id, categoria_id, descricao, valor, tipo_pagamento } = req.body;

        if (!user_id) {
            return res.status(400).json({ message: "user_id é obrigatorio" })
        }
        if (!conta_id) {
            return res.status(400).json({ message: "conta_id é obrigatorio" })
        }
        if (!categoria_id) {
            return res.status(400).json({ message: "categoria_id é obrigatorio" })
        }
        if (!valor) {
            return res.status(400).json({ message: "valor é obrigatorio" })
        }
        if (!tipo_pagamento) {
            return res.status(400).json({ message: "tipo_pagamento é obrigatorio" })
        }
      

        console.log(getDate())

        const [result] = await pool.execute(
            'INSERT INTO transacoes (user_id, conta_id, categoria_id, descricao, valor, tipo_pagamento, data_transacao) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [user_id, conta_id, categoria_id, descricao, valor, tipo_pagamento, getDate()]
        );
        return res.status(201).json({ message: 'transação feita com sucesso!' });

    } catch (err) {
        return res.status(500).json({
            message: 'Erro no servidor',
            error: err.message
        })
    }
}

// Função para Cadastrar Transação a partir dos dados da IA
export async function cadastrarTransacaoFromIA(req, res) {
    try {
        const { user_id, iaData } = req.body;

        // Validar user_id
        if (!user_id) {
            return res.status(400).json({ message: "user_id é obrigatorio" })
        }

        // Validar dados da IA
        try {
            validarDadosIA(iaData);
        } catch (validationError) {
            return res.status(400).json({ message: validationError.message });
        }

        // Cadastrar transação usando o service
        const resultado = await cadastrarTransacaoFromIAData(user_id, iaData);
        console.log(`Resultado ${resultado}`);

        return res.status(201).json(resultado);

    } catch (err) {
        return res.status(500).json({
            message: 'Erro ao processar transação',
            error: err.message
        })
    }
}