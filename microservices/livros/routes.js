
/* ============================================================
   BOOKVERSE | microservices/livros/routes.js

   Responsável pelas rotas públicas dos livros.

   Funcionalidades:
   1. Listar e pesquisar livros
   2. Filtrar por gênero e média de avaliações
   3. Consultar avaliações de um livro
   4. Consultar detalhes de um livro

   Banco de dados: PostgreSQL
   ============================================================ */

const express = require('express');
const pool = require('../../db');
const { inteiro } = require('../../utils/response');

const router = express.Router();


/* ============================================================
   1. CONSULTA BASE DOS LIVROS
   ============================================================ */

/*
   Busca os dados da tabela livros e calcula:

   - Média das avaliações (media)
   - Quantidade de avaliações (avaliacoes)

   Se um livro ainda não possui avaliações,
   sua média será NULL e sua quantidade será zero.

   Os aliases são utilizados pelo Front-End.
*/

const consultaLivros = `
    SELECT
        l.id_livro AS id,
        l.titulo,
        l.autor,
        l.genero,
        l.sinopse,
        l.capa,

        (
            SELECT
                ROUND(AVG(a.nota)::numeric, 1)::float
            FROM avaliacoes a
            WHERE a.id_livro = l.id_livro
        ) AS media,

        (
            SELECT
                COUNT(*)::int
            FROM avaliacoes a
            WHERE a.id_livro = l.id_livro
        ) AS avaliacoes

    FROM livros l
`;


/* ============================================================
   2. LISTAR, PESQUISAR E FILTRAR LIVROS
   GET /api/livros
   ============================================================ */

router.get('/', async (req, res, next) => {

    try {

        // Parâmetros recebidos do Front-End
        const busca = String(req.query.busca || '').trim();
        const genero = String(req.query.genero || '').trim();
        const faixa = String(req.query.faixa || '');

        // Consulta com pesquisa e filtros
        const query = `

            SELECT *
            FROM (
                ${consultaLivros}
            ) AS livros

            WHERE
                (
                    $1::text = ''
                    OR titulo ILIKE '%' || $1::text || '%'
                    OR autor ILIKE '%' || $1::text || '%'
                )

                AND (
                    $2::text = ''
                    OR LOWER(genero) = LOWER($2::text)
                )

                AND (
                    $3::text = ''

                    OR (
                        $3::text = '4-5'
                        AND media BETWEEN 4 AND 5
                    )

                    OR (
                        $3::text = '2-4'
                        AND media >= 2
                        AND media < 4
                    )
                )

            ORDER BY id;
        `;

        // Executa a consulta no PostgreSQL
        const resultado = await pool.query(query, [
            busca,
            genero,
            faixa
        ]);

        // Envia os livros ao Front-End
        res.json(resultado.rows);

    } catch (err) {

        console.error('ERRO AO LISTAR LIVROS:', err);

        next(err);

    }

});


/* ============================================================
   3. LISTAR AVALIAÇÕES DE UM LIVRO
   GET /api/livros/:id/avaliacoes
   ============================================================ */

router.get('/:id/avaliacoes', async (req, res, next) => {

    try {

        const id = inteiro(req.params.id);

        // Verifica o ID do livro
        if (!id) {
            return res.status(400).json({
                erro: 'ID inválido.'
            });
        }

        // Define a ordem das avaliações
        const ordem = req.query.ordem === 'old'
            ? 'ASC'
            : 'DESC';

        const query = `

            SELECT
                a.id_avaliacao AS id,
                a.id_livro AS "livroId",
                a.nota,
                a.texto_comentario AS comentario,
                a.data_avaliacao AS data,

                u.nome,

                COALESCE(
                    u.foto_perfil,
                    '/img/avatar/padrao.svg'
                ) AS foto

            FROM avaliacoes a

            INNER JOIN usuarios u
                ON a.id_usuario = u.id_usuario

            WHERE a.id_livro = $1

            ORDER BY
                a.data_avaliacao ${ordem},
                a.id_avaliacao ${ordem};
        `;

        const resultado = await pool.query(query, [id]);

        res.json(resultado.rows);

    } catch (err) {

        console.error('ERRO AO LISTAR AVALIAÇÕES:', err);

        next(err);

    }

});


/* ============================================================
   4. CONSULTAR DETALHES DE UM LIVRO
   GET /api/livros/:id
   ============================================================ */

router.get('/:id', async (req, res, next) => {

    try {

        const id = inteiro(req.params.id);

        // Verifica o ID informado
        if (!id) {
            return res.status(400).json({
                erro: 'ID inválido.'
            });
        }

        // Consulta os dados de um livro específico
        const query = `

            SELECT *
            FROM (
                ${consultaLivros}
            ) AS livros

            WHERE id = $1;
        `;

        const resultado = await pool.query(query, [id]);

        // Livro não encontrado
        if (resultado.rows.length === 0) {

            return res.status(404).json({
                erro: 'Livro não encontrado.'
            });

        }

        // Retorna o livro encontrado
        res.json(resultado.rows[0]);

    } catch (err) {

        console.error('ERRO AO CONSULTAR LIVRO:', err);

        next(err);

    }

});


/* ============================================================
   5. EXPORTAÇÃO DAS ROTAS
   ============================================================ */

module.exports = router;
