import { pool } from "../db/db.js";

export async function filtrarTransacoes(req, res) {
    try {
        const {  user_id, dataInicio, dataFim, tipoPagamento, categoriaId } = req.query;
        
        let query = `
            SELECT 
                transacoes.id,
                users.nome AS usuario,
                contas.nome AS conta,
                categoria.nome_categoria AS categoria,
                tipo_conta.tipo_pagamento AS forma_pagamento,
                transacoes.descricao,
                transacoes.valor,
                transacoes.data_transacao
            FROM transacoes
            JOIN users ON transacoes.user_id = users.id
            JOIN contas ON transacoes.conta_id = contas.id
            JOIN categoria ON transacoes.categoria_id = categoria.id
            JOIN tipo_conta ON transacoes.tipo_pagamento = tipo_conta.id
            WHERE 1=1
        `;
        const params = [];

        if (user_id) {
            query += ` AND transacoes.user_id = ?`;
            params.push(user_id);
        }
        if (dataInicio) {
            query += ` AND transacoes.data_transacao >= ?`;
            params.push(dataInicio);
        }
        if (dataFim) {
            query += ` AND transacoes.data_transacao <= ?`;
            params.push(dataFim);
        }
        if (tipoPagamento) {
            query += ` AND transacoes.tipo_pagamento = ?`;
            params.push(tipoPagamento);
        }
        if (categoriaId) {
            query += ` AND transacoes.categoria_id = ?`;
            params.push(categoriaId);
        }

        const [result] = await pool.execute(query, params);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({
            message: "Erro no servidor",
            error: error.message
        });
    }
}

export async function gastoMesAtual(req, res) {
    try {
        const { user_id } = req.query;

        if (!user_id) {
            return res.status(400).json({ message: "user_id é obrigatório" });
        }

        const [result] = await pool.execute(`
            SELECT 
                SUM(valor) AS total_gasto,
                COUNT(*) AS quantidade_transacoes,
                MONTH(data_transacao) AS mes,
                YEAR(data_transacao) AS ano
            FROM transacoes
            WHERE user_id = ?
            AND MONTH(data_transacao) = MONTH(CURDATE())
            AND YEAR(data_transacao) = YEAR(CURDATE())
            GROUP BY MONTH(data_transacao), YEAR(data_transacao)
        `, [user_id]);

        return res.status(200).json(result[0] || { total_gasto: 0, quantidade_transacoes: 0 });
    } catch (error) {
        return res.status(500).json({
            message: "Erro no servidor",
            error: error.message
        });
    }
}