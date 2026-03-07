import { pool } from "../db/db.js";
import bcrypt from 'bcrypt'

export async function listarClientes(req, res) {
    try {
        const [rows] = await pool.execute('SELECT * FROM users');
        return res.status(200).json(rows);

    } catch (error) {
        return res.status(500).json({
            message: 'Erro no servidor',
            error: error.message
        })
    }
}

export async function criarCliente(req, res) {
    try {
        const { nome, email, senha, confirmarSenha } = req.body;

        if (!nome || !email || !senha || !confirmarSenha) {
            return res.status(400).json({message: 'Todos os campos são obrigatorios'})
        }

        if (senha !== confirmarSenha) {
            return res.status(400).json({ message: "As senhas tem que ser iguais" })
        }

        const [usuarioExistente] = await pool.execute(
            'SELECT email FROM users WHERE email = ?',
            [email]
        );

        if (usuarioExistente.length > 0) {
            return res.status(409).json({ message: "Email já cadastrado" })
        }


        const salt = await bcrypt.genSalt(12);

        const passwordHash = await bcrypt.hash(senha, salt);

        const [result] = await pool.query(
            'INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, passwordHash]
        );
        return res.status(202).json({ message: 'Sucesso!' });
    } catch (error) {
        return res.status(500).json({
            message: 'erro no servidor',
            error: error.message
        })
    }
}

export async function alterarSenha(req, res) {
    try {
        const { userId } = req.params;
        const {novaSenha, confNovaSenha} = req.body;

        if (!novaSenha || !confNovaSenha) {
            res.send('Todos os campos são obrigatorios')
        }

        if (novaSenha !== confNovaSenha) {
            res.send('As senhas devem ser iguais')
        }

        const salt = await bcrypt.genSalt(12);
        const passwordHash = await bcrypt.hash(novaSenha, salt);

        const [result] = await pool.query(
            'UPDATE users SET senha = ? WHERE id = ?;',
            [passwordHash, userId]
        );
        return res.status(202).json({ message: 'Sucesso!' });


    } catch (err) {
        res.status(500).json({
            message: "Erro no servidor",
            error: err.message
        })
    }
}