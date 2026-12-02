// Avaliações: cada usuário só pode avaliar cada livro uma vez.
const express = require('express');
const pool = require('../../db');
const { requireAuth } = require('../../middleware/auth');
const { inteiro } = require('../../utils/response');
const router = express.Router();
router.use(requireAuth);
const dadosValidos = (nota, comentario) => Number.isInteger(nota) && nota >= 1 && nota <= 5 &&
    typeof comentario === 'string' && comentario.length <= 1000;
router.get('/minhas', async (req, res, next) => {
    try {
        const { rows } = await pool.query(`SELECT a.id_avaliacao AS id,
            a.id_livro AS "livroId", a.nota, a.texto_comentario AS comentario,
            a.data_avaliacao AS data FROM avaliacoes a WHERE a.id_usuario=$1
            ORDER BY a.data_avaliacao DESC, a.id_avaliacao DESC`, [req.usuario.id_usuario]);
        res.json(rows);
    } catch (err) { next(err); }
});
router.post('/', async (req, res, next) => {
    try {
        const livroId = inteiro(req.body.livroId);
        const nota = Number(req.body.nota);
        const comentario = req.body.comentario ?? '';
        if (!livroId || !dadosValidos(nota, comentario))
            return res.status(400).json({ erro: 'Informe um livro, nota inteira de 1 a 5 e comentário até 1000 caracteres.' });
        const { rows } = await pool.query(`INSERT INTO avaliacoes (id_usuario,id_livro,nota,texto_comentario)
            VALUES ($1,$2,$3,$4) RETURNING id_avaliacao AS id, id_livro AS "livroId",
            nota, texto_comentario AS comentario, data_avaliacao AS data`,
            [req.usuario.id_usuario,livroId,nota,comentario.trim()]);
        res.status(201).json(rows[0]);
    } catch (err) {
        if (err.code==='23505') return res.status(409).json({ erro: 'Você já avaliou esse livro. Edite sua avaliação.' });
        if (err.code==='23503') return res.status(404).json({ erro: 'Livro não encontrado.' });
        next(err);
    }
});
router.put('/:id', async (req, res, next) => {
    try {
        const id=inteiro(req.params.id);
        const nota=Number(req.body.nota), comentario=req.body.comentario ?? '';
        if (!id || !dadosValidos(nota,comentario))
            return res.status(400).json({ erro: 'Informe nota inteira de 1 a 5 e comentário até 1000 caracteres.' });
        const { rows } = await pool.query(`UPDATE avaliacoes SET nota=$1, texto_comentario=$2,
            data_avaliacao=NOW() WHERE id_avaliacao=$3 AND id_usuario=$4
            RETURNING id_avaliacao AS id, id_livro AS "livroId", nota,
            texto_comentario AS comentario, data_avaliacao AS data`,
            [nota,comentario.trim(),id,req.usuario.id_usuario]);
        if (!rows.length) return res.status(404).json({ erro: 'Avaliação não encontrada na sua conta.' });
        res.json(rows[0]);
    } catch (err) { next(err); }
});
router.delete('/:id', async (req, res, next) => {
    try {
        const id=inteiro(req.params.id);
        if (!id) return res.status(400).json({ erro: 'ID inválido.' });
        const { rowCount }=await pool.query('DELETE FROM avaliacoes WHERE id_avaliacao=$1 AND id_usuario=$2',
            [id,req.usuario.id_usuario]);
        if (!rowCount) return res.status(404).json({ erro: 'Avaliação não encontrada na sua conta.' });
        res.json({ mensagem: 'Avaliação excluída.' });
    } catch (err) { next(err); }
});
module.exports = router;
