import { pool } from "../db/db.js";

export async function listarFormasDePagamento(req, res) {
    try {
        const [ result ] = await pool.execute(
            'SELECT * FROM tipo_conta'
        )
        return res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({
            message: "Erro no servidor",
            error: error.message
        });
    }
}

export async function criarFormaDePagamento(req, res) {
    try{
        const { tipo } = req.body;

        if(!tipo) {
            return res.status(400).json({message: "O tipo de pagamento é obrigatorio"})
        }
        
        const [ result ] = await pool.execute(
            'INSERT INTO tipo_conta (tipo_pagamento) VALUES (?)',
            [tipo]
        );
        return res.status(201).json({ message: 'Forma de pagamento criada com sucesso!' });

    } catch (err) {
        return res.status(500).json({
            message: 'Erro no servidor', 
            error: err.message
        })
    }
}