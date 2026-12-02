// Cadastro, login, sessão e logout (sem senhas no localStorage).
const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../../db');
const { requireAuth, createSession, destroySession } = require('../../middleware/auth');
const { usuarioPublico } = require('../../utils/response');
const router = express.Router();

router.post('/cadastro', async (req, res, next) => {
    try {
        const nome = String(req.body.nome || '').trim();
        const email = String(req.body.email || '').trim().toLowerCase();
        const senha = String(req.body.senha || '');
        if (nome.length < 2 || nome.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
            return res.status(400).json({ erro: 'Informe nome e e-mail válidos.' });
        if (senha.length < 6 || !/[A-Za-z]/.test(senha) || !/\d/.test(senha) || !/[^A-Za-z0-9]/.test(senha))
            return res.status(400).json({ erro: 'Senha: mínimo 6 caracteres, com letra, número e caractere especial.' });
        const hash = await bcrypt.hash(senha, 12);
        const { rows } = await pool.query(`INSERT INTO usuarios (nome,email,senha)
            VALUES ($1,$2,$3) RETURNING id_usuario,nome,email,foto_perfil`, [nome,email,hash]);
        await createSession(res, rows[0].id_usuario);
        res.status(201).json({ usuario: usuarioPublico(rows[0]) });
    } catch (err) {
        if (err.code === '23505') return res.status(409).json({ erro: 'E-mail já cadastrado.' });
        next(err);
    }
});
router.post('/login', async (req, res, next) => {
    try {
        const email = String(req.body.email || '').trim().toLowerCase();
        const senha = String(req.body.senha || '');
        const { rows } = await pool.query(`SELECT id_usuario,nome,email,senha,foto_perfil
            FROM usuarios WHERE email=$1`, [email]);
        const user = rows[0];
        if (!user || !(await bcrypt.compare(senha, user.senha)))
            return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
        await destroySession(req, res);
        await createSession(res, user.id_usuario);
        res.json({ usuario: usuarioPublico(user) });
    } catch (err) { next(err); }
});
router.get('/me', requireAuth, (req, res) => res.json({ usuario: usuarioPublico(req.usuario) }));
router.post('/logout', async (req, res, next) => {
    try { await destroySession(req, res); res.json({ mensagem: 'Sessão encerrada.' }); }
    catch (err) { next(err); }
});
module.exports = router;
