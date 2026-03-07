import { pool } from "../db/db.js";

export async function listarContas(req, res) {
    try {
        const [ result ] = await pool.execute(`
    SELECT 
        contas.nome AS conta,
        users.nome AS usuario
    FROM contas
    JOIN users 
        ON contas.user_id = users.id
`);

return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            message: "Erro no servidor",
            error: error.message
        });
    }
}

export async function listarContasPorUsuario(req, res) {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({ message: "ID do usuário é obrigatorio" });
        }

        const [ result ] = await pool.execute(`
            SELECT 
                contas.id,
                contas.nome AS conta,
                users.nome AS usuario
            FROM contas
            JOIN users 
                ON contas.user_id = users.id
            WHERE contas.user_id = ?
        `, [userId]);

        if (!result.length) {
            return res.status(404).json({ message: "Nenhuma conta encontrada para este usuário" });
        }

        return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            message: "Erro no servidor",
            error: error.message
        });
    }
}

export async function cadastrarConta(req, res) {
    try{
        const { user_id, nome } = req.body;

        if(!user_id || !nome) {
            return res.status(400).json({message: "Os campos são obrigatorio"})
        }
        
        const [ result ] = await pool.execute(
            'INSERT INTO contas (user_id, nome) VALUES (?, ?)',
            [user_id, nome]
        );
        return res.status(201).json({ message: 'Conta adicionada com sucesso!' });

    } catch (err) {
        return res.status(500).json({
            message: 'Erro no servidor', 
            error: err.message
        })
    }
}