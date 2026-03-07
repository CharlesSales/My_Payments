import { pool } from "../db/db.js";

export async function listarCategorias(req, res) {
    try {
        const [ result ] = await pool.execute(
            'SELECT * from categoria'
        )
        return res.status(200).json(result)
    } catch (err) {
        return res.status(500).json({
            message: 'Erro no servidor',
            error: err.message
        })
    }
}