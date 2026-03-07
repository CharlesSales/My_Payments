import { pool } from "../db/db.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export async function login(req, res) {
    try {
        const { email, senha } = req.body || {};
        if (!email) {
            return res.status(422).json({ msg: 'O email é obrigatorio!' });
        }
        if (!senha) {
            return res.status(422).json({ msg: 'A senha é obrigatoria!' });
        }

        const [usuarioExistente] = await pool.execute(
            'SELECT id, nome, email, senha FROM users WHERE email = ?',
            [email]
        );

        if (!usuarioExistente.length) {
            return res.status(409).json({ message: "Nenhum usuario encontrado" })
        }

        // Verificar a senha
        const usuario = usuarioExistente[0];
        const checkPassword = await bcrypt.compare(senha, usuario.senha);
        if (!checkPassword) {
            return res.status(401).json({ msg: 'Senha invalida!' });
        }

        // Gerar token JWT
        const token = jwt.sign(
            { userId: usuario.id, nome: usuario.nome, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        return res.status(200).json({ 
            message: "Deu certo",
            token: token 
        })



    } catch (error) {
        res.status(500).json({ 
            msg: "Você fez alguma merda", 
            error: error.message
        });
    }

}