/* ============================================================
   BOOKVERSE | server.js
   Servidor principal: Express, arquivos públicos e rotas da API.
   Padrão de organização: portfólio do professor (server.js + db.js
   + microservices/.../routes.js + public/).
   ============================================================ */
const express = require('express');
const path = require('path');
const pool = require('./db');
const config = require('./config');
const { readSession } = require('./middleware/auth');

const app = express();
app.disable('x-powered-by');

// Recebe JSON de formulários enviados via Fetch API.
app.use(express.json({ limit: '32kb' }));
app.use(express.urlencoded({ extended: false }));

// Protege operações alteradoras contra requisições de outras origens.
app.use((req, res, next) => {
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.headers.origin) {
        try {
            const origem = new URL(req.headers.origin);
            if (origem.host !== req.headers.host || !['http:', 'https:'].includes(origem.protocol)) {
                return res.status(403).json({ erro: 'Origem não permitida.' });
            }
        } catch {
            return res.status(403).json({ erro: 'Origem inválida.' });
        }
    }
    next();
});

// IMAGENS: public/img/logo-bookverse.png, livros/, banner-*.jpg, avatar/.
app.use('/img', express.static(path.join(__dirname, 'public/img')));

// Lê o cookie da sessão e associa o usuário à requisição, quando válido.
app.use(readSession);

/* ============================================================
   ROTAS DE API: chamadas feitas pelo arquivo public/script.js.
   Cada módulo fica em microservices/<assunto>/routes.js.
   ============================================================ */
app.use('/api/auth', require('./microservices/auth/routes'));
app.use('/api/livros', require('./microservices/livros/routes'));
app.use('/api/avaliacoes', require('./microservices/avaliacoes/routes'));
app.use('/api/favoritos', require('./microservices/favoritos/routes'));
app.use('/api/usuarios', require('./microservices/usuarios/routes'));

// Rota simples para conferir PostgreSQL na extensão ou no navegador.
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'ok', banco: 'conectado' });
    } catch {
        res.status(503).json({ status: 'erro', banco: 'indisponível' });
    }
});

// Front-End: HTML, CSS e JavaScript ficam juntos na pasta public.
app.use(express.static(path.join(__dirname, 'public')));

// Endereços amigáveis; arquivos HTML continuam separados na pasta public.
const paginas = {
    '/': 'index.html',
    '/explorar': 'explorar.html',
    '/livro': 'livro.html',
    '/login': 'login.html',
    '/cadastro': 'cadastro.html',
    '/favoritos': 'favoritos.html',
    '/historico': 'historico.html',
    '/perfil': 'perfil.html'
};

Object.entries(paginas).forEach(([rota, arquivo]) => {
    app.get(rota, (req, res) => {
        res.sendFile(path.join(__dirname, 'public', arquivo));
    });
});

// Resposta padronizada para rotas inexistentes ou erros de execução.
app.use('/api', (req, res) => {
    res.status(404).json({ erro: 'Rota de API não encontrada.' });
});

app.use((erro, req, res, next) => {
    if (erro instanceof SyntaxError && erro.status === 400) {
        return res.status(400).json({ erro: 'JSON inválido.' });
    }
    if (erro.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({ erro: 'Imagem excede 5 MB.' });
    }
    if (erro.code === 'LIMIT_UNEXPECTED_FILE') {
        return res.status(400).json({ erro: 'Campo de arquivo não esperado.' });
    }
    console.error('Erro na API:', erro);
    res.status(500).json({ erro: 'Falha interna. Tente novamente mais tarde.' });
});

app.listen(config.port, () => {
    console.log(`Bookverse disponível em http://localhost:${config.port}`);
});
