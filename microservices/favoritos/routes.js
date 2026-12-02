// Favoritos exclusivos do usuário logado.
const express = require('express');
const pool = require('../../db');
const { requireAuth } = require('../../middleware/auth');
const { inteiro } = require('../../utils/response');
const router = express.Router();
router.use(requireAuth);
router.get('/', async (req,res,next) => {
    try {
        const { rows }=await pool.query(`SELECT l.id_livro AS id,l.titulo,l.autor,l.genero,
            l.sinopse,l.capa,ROUND(AVG(a.nota)::numeric,1)::float AS media,
            COUNT(a.id_avaliacao)::int AS avaliacoes
            FROM favoritos f JOIN livros l ON l.id_livro=f.id_livro
            LEFT JOIN avaliacoes a ON a.id_livro=l.id_livro
            WHERE f.id_usuario=$1 GROUP BY f.id_favorito,l.id_livro
            ORDER BY MAX(f.data_favorito) DESC`,[req.usuario.id_usuario]);
        res.json(rows);
    } catch(err){next(err);}
});
router.post('/', async (req,res,next) => {
    try {
        const livroId=inteiro(req.body.livroId);
        if (!livroId) return res.status(400).json({ erro: 'ID do livro inválido.' });
        const { rows }=await pool.query(`INSERT INTO favoritos(id_usuario,id_livro)
            VALUES($1,$2) ON CONFLICT(id_usuario,id_livro) DO NOTHING
            RETURNING id_favorito AS id,id_livro AS "livroId"`,[req.usuario.id_usuario,livroId]);
        if (!rows.length) return res.status(200).json({ mensagem: 'Livro já está nos favoritos.' });
        res.status(201).json(rows[0]);
    } catch(err){if(err.code==='23503')return res.status(404).json({ erro: 'Livro não encontrado.' });next(err);}
});
router.delete('/:livroId',async (req,res,next)=>{
    try {
        const id=inteiro(req.params.livroId);
        if(!id)return res.status(400).json({ erro: 'ID inválido.' });
        const { rowCount }=await pool.query(`DELETE FROM favoritos
            WHERE id_usuario=$1 AND id_livro=$2`,[req.usuario.id_usuario,id]);
        if(!rowCount)return res.status(404).json({ erro: 'Livro não estava na sua lista.' });
        res.json({ mensagem: 'Livro removido dos favoritos.' });
    } catch(err){next(err);}
});
module.exports=router;
