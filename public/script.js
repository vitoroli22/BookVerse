/* ================================================================
   BOOKVERSE | script.js
   Front-End: DOM, eventos e Fetch API (padrão estudado na disciplina).

   IMPORTANTE: este arquivo NÃO armazena usuários, senhas ou avaliações
   no navegador. Tudo isso é obtido/salvo nas rotas Express + PostgreSQL.

   Se alterar a rota de API, procure a seção "1. CONFIGURAÇÕES".
   As imagens são definidas em public/img/ e, no caso das capas,
   no campo "capa" da tabela livros do PostgreSQL.
   ================================================================ */

/* ================================================================
   1. CONFIGURAÇÕES E FUNÇÕES AUXILIARES
   ================================================================ */
const pagina = document.body.dataset.page;
const $ = (id) => document.getElementById(id);
const parametros = new URLSearchParams(window.location.search);
const rotaLivro = (id) => `/livro?id=${encodeURIComponent(id)}`;

// Previne que textos cadastrados apareçam como HTML ao montar cards.
const escapar = (valor) => String(valor ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const numeroNota = (nota) => nota == null ? '—' : Number(nota).toFixed(1).replace('.', ',');
const desenhoIcone = (nome, tamanho = 22) => typeof icon === 'function' ? icon(nome, tamanho) : '';
const imagemPadrao = '/img/avatar/padrao.svg';

// Nome da rota e método HTTP são definidos individualmente em cada chamada.
async function api(rota, opcoes = {}) {
    const config = { credentials: 'same-origin', ...opcoes };
    if (config.body && !(config.body instanceof FormData)) {
        config.headers = { 'Content-Type': 'application/json', ...config.headers };
        config.body = JSON.stringify(config.body);
    }
    let resposta;
    try {
        resposta = await fetch(`/api${rota}`, config);
    } catch {
        throw new Error('Não foi possível acessar o servidor. Verifique sua conexão.');
    }
    const tipo = resposta.headers.get('content-type') || '';
    const dados = tipo.includes('application/json') ? await resposta.json() : {};
    if (!resposta.ok) {
        const erro = new Error(dados.erro || `Falha na requisição (${resposta.status}).`);
        erro.status = resposta.status;
        throw erro;
    }
    return dados;
}

function mensagem(elemento, texto, erro = false) {
    if (!elemento) return;
    elemento.textContent = texto;
    elemento.style.color = erro ? '#9b2535' : '';
}

function estrelas(nota) {
    if (nota == null) return '<span class="no-reviews">Sem avaliações</span>';
    const valor = Math.min(5, Math.max(0, Math.round(Number(nota))));
    return `<span class="stars" aria-label="${numeroNota(nota)} de cinco estrelas">${'★'.repeat(valor)}${'☆'.repeat(5 - valor)}</span>`;
}

function dataBR(data) {
    const parsed = new Date(data);
    return isNaN(parsed.getTime()) ? '—' : parsed.toLocaleDateString('pt-BR');
}

/* ================================================================
   2. SESSÃO DO USUÁRIO E MENU SUPERIOR
   ================================================================ */
let usuarioAtual = null;
let favoritosAtuais = new Set();

async function verificarSessao() {
    try {
        const dados = await api('/auth/me');
        usuarioAtual = dados.usuario;
    } catch (erro) {
        // 401 = visitante; não é falha do site.
        if (erro.status !== 401) console.warn('Não foi possível verificar a sessão:', erro.message);
        usuarioAtual = null;
    }
}

async function atualizarFavoritos() {
    if (!usuarioAtual) {
        favoritosAtuais = new Set();
        return;
    }
    try {
        favoritosAtuais = new Set((await api('/favoritos')).map((livro) => Number(livro.id)));
    } catch (erro) {
        console.warn('Falha ao consultar favoritos:', erro.message);
        favoritosAtuais = new Set();
    }
}

// Ao tentar usar uma função restrita, o visitante vê Entrar / Cadastrar
// no mesmo menu abaixo de "Minha Conta", como no protótipo aprovado.
function mostrarEntrarCadastrar() {
    const menu = $('accountMenu');
    const botao = $('accountTrigger');
    if (!menu || !botao) return;
    menu.hidden = false;
    botao.setAttribute('aria-expanded', 'true');
    botao.focus();
}

function exigirLogin() {
    if (usuarioAtual) return true;
    mostrarEntrarCadastrar();
    return false;
}

function montarMenuConta() {
    const menu = $('accountMenu');
    const rotulo = $('accountLabel');
    if (!menu || !rotulo) return;

    if (usuarioAtual) {
        const primeiroNome = usuarioAtual.nome.split(' ')[0] || 'Leitor';
        rotulo.textContent = `Olá, ${primeiroNome}`;
        menu.innerHTML = `
            <a href="/perfil">${desenhoIcone('user', 20)} Meu Perfil</a>
            <a href="/historico">${desenhoIcone('book', 20)} Histórico</a>
            <a href="/perfil">${desenhoIcone('edit', 20)} Configurações</a>
            <button type="button" id="logoutBtn">${desenhoIcone('logout', 20)} Sair</button>
        `;
        $('logoutBtn').addEventListener('click', async () => {
            try {
                await api('/auth/logout', { method: 'POST' });
                window.location.href = '/';
            } catch (erro) {
                alert(erro.message);
            }
        });
    } else {
        rotulo.textContent = 'Minha Conta';
        menu.innerHTML = '<a href="/login">Entrar</a><a href="/cadastro">Cadastrar</a>';
    }
}

function inicializarCabecalho() {
    const botao = $('accountTrigger');
    const menu = $('accountMenu');
    if (!botao || !menu) return;

    montarMenuConta();
    menu.hidden = true;
    botao.querySelector('.user-symbol').innerHTML = desenhoIcone('user', 35);

    botao.addEventListener('click', () => {
        menu.hidden = !menu.hidden;
        botao.setAttribute('aria-expanded', String(!menu.hidden));
    });
    document.addEventListener('click', (evento) => {
        if (!evento.target.closest('.header-actions')) {
            menu.hidden = true;
            botao.setAttribute('aria-expanded', 'false');
        }
    });

    const atalho = $('favoritesShortcut');
    if (atalho) {
        atalho.innerHTML = desenhoIcone('bookmark', 32);
        atalho.addEventListener('click', (evento) => {
            if (!usuarioAtual) {
                evento.preventDefault();
                mostrarEntrarCadastrar();
            }
        });
    }

    const simboloBusca = document.querySelector('.search-symbol');
    if (simboloBusca) simboloBusca.innerHTML = desenhoIcone('search', 31);
    if (parametros.has('busca') && $('buscaGlobal')) $('buscaGlobal').value = parametros.get('busca');

    // Segundo os mockups, histórico, favoritos e busca exibem somente
    // o cabeçalho (sem a linha de gêneros).
    if (['favorites', 'history', 'profile'].includes(pagina) && $('genreNav')) {
        $('genreNav').hidden = true;
    }
}

/* ================================================================
   3. CARDS DE LIVROS E CATÁLOGO
   ================================================================ */
function cardLivro(livro, favorito = false) {
    const iconeFavorito = favorito
        ? `<span class="bookmark-active" title="Nos seus favoritos">${desenhoIcone('bookmark', 22)}</span>`
        : '';
    return `
        <article class="book-card">
            <a class="cover-link" href="${rotaLivro(livro.id)}">
                <img class="book-cover" src="${escapar(livro.capa)}"
                     alt="Capa de ${escapar(livro.titulo)}" loading="lazy">
            </a>
            <div class="book-content">
                <h2>${escapar(livro.titulo)}</h2>
                <p class="book-author">${escapar(livro.autor)} ${iconeFavorito}</p>
                <div class="book-rule">
                    <div class="rating-label">Avaliação geral</div>
                    <div class="rating-row">
                        ${estrelas(livro.media)}
                        ${livro.media == null ? '' : `<span class="rating-number">${numeroNota(livro.media)}</span>`}
                    </div>
                    <a class="btn btn-wine" href="${rotaLivro(livro.id)}">Ver detalhes ${desenhoIcone('arrow', 19)}</a>
                </div>
            </div>
        </article>
    `;
}

async function carregarLivros(busca = '', genero = '', faixa = '') {
    const q = new URLSearchParams();
    if (busca) q.set('busca', busca);
    if (genero) q.set('genero', genero);
    if (faixa) q.set('faixa', faixa);
    return api(`/livros${q.size ? `?${q}` : ''}`);
}

async function iniciarCatalogo() {
    const grade = $('bookGrid');
    const titulo = $('catalogTitle');
    const contador = $('catalogCount');
    const filtro = $('filtroNota');
    const cabecalho = document.querySelector('.catalog-heading');
    const navegacao = $('genreNav');
    let busca = parametros.get('busca') || '';
    let genero = parametros.get('genero') || '';
    let ordemAtual = 0;

    function destacarGenero() {
        if (!navegacao) return;
        navegacao.querySelectorAll('a').forEach((link) => {
            const g = new URL(link.href).searchParams.get('genero') || '';
            const ativo = !busca && g.toLowerCase() === genero.toLowerCase();
            link.classList.toggle('genre-active', ativo);
            if (ativo) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });
    }

    async function atualizar() {
        const requisicaoAtual = ++ordemAtual;
        destacarGenero();
        if (busca) {
            titulo.innerHTML = `Resultados da pesquisa para “<em>${escapar(busca)}</em>”`;
            cabecalho.classList.remove('catalog-heading-compact');
            navegacao.hidden = true;
        } else if (genero) {
            titulo.textContent = genero;
            cabecalho.classList.add('catalog-heading-compact');
            navegacao.hidden = false;
        } else {
            titulo.textContent = 'Explorar livros';
            cabecalho.classList.add('catalog-heading-compact');
            navegacao.hidden = false;
        }
        contador.textContent = 'Carregando livros...';
        try {
            const livros = await carregarLivros(busca, genero, filtro.value);
            if (requisicaoAtual !== ordemAtual) return;
            contador.textContent = `${livros.length} resultado(s) encontrado(s)`;
            grade.innerHTML = livros.length
                ? livros.map((livro) => cardLivro(livro)).join('')
                : '<p class="empty-message">Nenhum livro encontrado nesta categoria ou filtro.</p>';
        } catch (erro) {
            if (requisicaoAtual !== ordemAtual) return;
            contador.textContent = '';
            grade.innerHTML = `<p class="empty-message">${escapar(erro.message)}</p>`;
        }
    }

    // CRUCIAL: o clique num gênero não troca de página nem recarrega!
    // Atualiza os cards e a cor do texto selecionado no MESMO catálogo.
    navegacao.addEventListener('click', (evento) => {
        const link = evento.target.closest('a[href*="/explorar"]');
        if (!link) return;
        evento.preventDefault();
        genero = new URL(link.href).searchParams.get('genero') || '';
        busca = '';
        if ($('buscaGlobal')) $('buscaGlobal').value = '';
        const caminho = genero ? `/explorar?genero=${encodeURIComponent(genero)}` : '/explorar';
        history.pushState({}, '', caminho);
        atualizar();
    });

    // Também permite voltar/avançar pelo histórico do navegador.
    window.addEventListener('popstate', () => {
        const valores = new URLSearchParams(location.search);
        genero = valores.get('genero') || '';
        busca = valores.get('busca') || '';
        atualizar();
    });
    filtro.addEventListener('change', atualizar);
    await atualizar();
}

/* ================================================================
   4. HOME - SLIDES E DESTAQUES POR GÊNERO
   ================================================================ */
async function iniciarHome() {
    try {
        const livros = await carregarLivros();
        for (const [elemento, genero] of [
            ['homeRomance', 'Romance'],
            ['homeEducacional', 'Educacional']
        ]) {
            const ordemHome = genero === 'Romance' ? [1, 7, 8, 9] : [3, 5, 15, 14];
            const alvos = ordemHome.map((id) => livros.find((livro) => Number(livro.id) === id))
                .filter(Boolean);
            if (!alvos.length) alvos.push(...livros.filter((livro) => livro.genero === genero).slice(0, 4));
            $(elemento).innerHTML = alvos.map((livro) => `
                <a href="${rotaLivro(livro.id)}" title="${escapar(livro.titulo)}">
                    <img src="${escapar(livro.capa)}" alt="${escapar(livro.titulo)}" loading="lazy">
                </a>
            `).join('');
        }
    } catch (erro) {
        $('homeRomance').textContent = erro.message;
        $('homeEducacional').textContent = erro.message;
    }

    // PARA TROCAR IMAGENS: substitua os arquivos banner-*.jpg na pasta public/img.
    const slides = [
        { titulo: 'Descubra', complemento: 'novas histórias', texto: 'Avalie, compartilhe e encontre seu próximo livro favorito.', img: '/img/banner-romance.jpg' },
        { titulo: 'Explore', complemento: 'outros mundos', texto: 'Um universo de livros e descobertas para você.', img: '/img/banner-livros.jpg' },
        { titulo: 'Compartilhe', complemento: 'suas leituras', texto: 'Leia opiniões e encontre sua próxima história.', img: '/img/banner-genero-3.jpg' },
        { titulo: 'Encontre', complemento: 'o seu gênero', texto: 'Romance, suspense, terror e ficção.', img: '/img/banner-genero-4.jpg' }
    ];
    let indice = 0;

    function mostrarSlide() {
        const slide = slides[indice];
        $('hero').querySelector('h1').innerHTML = `${escapar(slide.titulo)}<br> ${escapar(slide.complemento)}`;
        $('hero').querySelector('p').textContent = slide.texto;
        $('hero').querySelector('.hero-photo').src = slide.img;
        $('heroDots').innerHTML = slides.map((_, i) => `
            <button type="button" class="${i === indice ? 'active' : ''}"
                    data-slide="${i}" aria-label="Ir para banner ${i + 1}"></button>
        `).join('');
    }
    $('heroPrev').addEventListener('click', () => { indice = (indice + slides.length - 1) % slides.length; mostrarSlide(); });
    $('heroNext').addEventListener('click', () => { indice = (indice + 1) % slides.length; mostrarSlide(); });
    $('heroDots').addEventListener('click', (evento) => {
        const botao = evento.target.closest('[data-slide]');
        if (botao) { indice = Number(botao.dataset.slide); mostrarSlide(); }
    });
    mostrarSlide();
}

/* ================================================================
   5. DETALHES DO LIVRO: NOTAS, FAVORITOS E COMENTÁRIOS
   ================================================================ */
async function iniciarDetalhes() {
    const id = Number(parametros.get('id') || 1);
    let livro;
    try { livro = await api(`/livros/${id}`); }
    catch (erro) { $('bookDetails').innerHTML = `<p class="empty-message">${escapar(erro.message)}</p>`; return; }

    const media = livro.media == null ? 'Sem avaliações' : `${numeroNota(livro.media)} ★`;
    $('bookDetails').innerHTML = `
        <div class="details-layout">
            <aside class="details-sidebar">
                <img src="${escapar(livro.capa)}" alt="Capa de ${escapar(livro.titulo)}">
                <h1>${escapar(livro.titulo)}</h1>
                <p class="detail-author">${desenhoIcone('user', 19)} ${escapar(livro.autor)}</p>
                <span class="genre-tag">${escapar(livro.genero)}</span>
                <div class="average-box">
                    <span>Nota geral: <strong>${media}</strong></span>
                    <small>(${Number(livro.avaliacoes)} avaliações)</small>
                </div>
                <button class="btn btn-wine detail-fav" id="toggleFavorite" type="button">
                    ${desenhoIcone('bookmark', 20)} <span id="favoriteAction">Adicionar aos Favoritos</span>
                </button>
            </aside>
            <div class="details-main">
                <h2>${desenhoIcone('book', 28)} Sinopse</h2>
                <p class="synopsis">${escapar(livro.sinopse)}</p>
                <hr>
                <h2>${desenhoIcone('bookmark', 28)} Avalie este livro</h2>
                <div class="rate-stars" id="rateStars" role="group" aria-label="Escolha uma nota de 1 a 5 estrelas"></div>
                <h2>${desenhoIcone('edit', 28)} Deixe seu comentário</h2>
                <textarea id="reviewComment" maxlength="500" placeholder="Escreva sua opinião sobre o livro..."></textarea>
                <div class="review-limit"><span id="commentLength">0</span>/500</div>
                <div class="rate-actions"><button class="btn btn-wine" id="submitReview" type="button">Avaliar ${desenhoIcone('arrow', 20)}</button></div>
                <p class="rate-feedback" id="reviewFeedback" role="status"></p>
            </div>
        </div>
    `;

    let propriaAvaliacao = null;
    if (usuarioAtual) {
        try {
            propriaAvaliacao = (await api('/avaliacoes/minhas')).find((item) => Number(item.livroId) === id) || null;
        } catch (erro) { console.warn(erro.message); }
    }
    let nota = propriaAvaliacao ? Number(propriaAvaliacao.nota) : 0;
    $('reviewComment').value = propriaAvaliacao?.comentario || '';
    $('commentLength').textContent = $('reviewComment').value.length;

    function renderizarEstrelas() {
        $('rateStars').innerHTML = [1, 2, 3, 4, 5].map((n) => `
            <button type="button" data-star="${n}" aria-label="${n} estrelas"
                    aria-pressed="${nota === n}">${n <= nota ? '★' : '☆'}</button>
        `).join('');
    }
    renderizarEstrelas();

    // Visitante vê o formulário, mas precisa entrar para usá-lo.
    $('rateStars').addEventListener('click', (evento) => {
        const botao = evento.target.closest('[data-star]');
        if (!botao || !exigirLogin()) return;
        nota = Number(botao.dataset.star);
        renderizarEstrelas();
    });
    $('reviewComment').addEventListener('focus', () => { if (!usuarioAtual) mostrarEntrarCadastrar(); });
    $('reviewComment').addEventListener('input', () => {
        $('commentLength').textContent = $('reviewComment').value.length;
    });

    function atualizarBotaoFavorito() {
        $('favoriteAction').textContent = favoritosAtuais.has(id) ? 'Remover dos Favoritos' : 'Adicionar aos Favoritos';
    }
    atualizarBotaoFavorito();
    $('toggleFavorite').addEventListener('click', async () => {
        if (!exigirLogin()) return;
        const ativo = favoritosAtuais.has(id);
        try {
            if (ativo) await api(`/favoritos/${id}`, { method: 'DELETE' });
            else await api('/favoritos', { method: 'POST', body: { livroId: id } });
            if (ativo) favoritosAtuais.delete(id);
            else favoritosAtuais.add(id);
            atualizarBotaoFavorito();
        } catch (erro) { mensagem($('reviewFeedback'), erro.message, true); }
    });

    $('submitReview').addEventListener('click', async () => {
        if (!exigirLogin()) return;
        if (nota < 1 || nota > 5) {
            mensagem($('reviewFeedback'), 'Escolha uma nota de 1 a 5 estrelas.', true);
            return;
        }
        const body = { livroId: id, nota, comentario: $('reviewComment').value.trim() };
        try {
            if (propriaAvaliacao) {
                propriaAvaliacao = await api(`/avaliacoes/${propriaAvaliacao.id}`, { method: 'PUT', body });
            } else {
                propriaAvaliacao = await api('/avaliacoes', { method: 'POST', body });
            }
            mensagem($('reviewFeedback'), 'Sua avaliação foi salva com sucesso!');
            await renderizarComentarios();
            // Média e quantidade são recalculadas no PostgreSQL.
            const atual = await api(`/livros/${id}`);
            $('bookDetails').querySelector('.average-box').innerHTML = `
                <span>Nota geral: <strong>${atual.media == null ? 'Sem avaliações' : numeroNota(atual.media) + ' ★'}</strong></span>
                <small>(${atual.avaliacoes} avaliações)</small>`;
        } catch (erro) { mensagem($('reviewFeedback'), erro.message, true); }
    });

    async function renderizarComentarios() {
        try {
            const ordem = $('sortReviews').value;
            const avaliacoes = await api(`/livros/${id}/avaliacoes?ordem=${ordem}`);
            $('reviewCount').textContent = `(${avaliacoes.length})`;
            $('reviewsList').innerHTML = avaliacoes.length ? avaliacoes.map((avaliacao) => `
                <article class="review-item">
                    <img src="${escapar(avaliacao.foto || imagemPadrao)}" alt="Foto de perfil">
                    <div class="review-content">
                        <strong class="review-name">${escapar(avaliacao.nome)}</strong>
                        <div>${estrelas(avaliacao.nota)} <span class="review-meta">· ${dataBR(avaliacao.data)}</span></div>
                        <p>${escapar(avaliacao.comentario || 'Avaliação sem comentário.')}</p>
                    </div>
                </article>
            `).join('') : '<p class="empty-message">Ainda não há avaliações para este livro.</p>';
        } catch (erro) { $('reviewsList').textContent = erro.message; }
    }
    $('sortReviews').addEventListener('change', renderizarComentarios);
    await renderizarComentarios();
}

/* ================================================================
   6. FAVORITOS E HISTÓRICO DO USUÁRIO LOGADO
   ================================================================ */
async function iniciarFavoritos() {
    if (!usuarioAtual) { location.replace('/login'); return; }
    try {
        const livros = await api('/favoritos');
        $('bookGrid').innerHTML = livros.length
            ? livros.map((livro) => cardLivro(livro, true)).join('')
            : '<p class="empty-message">Sua lista está vazia. Explore livros para adicionar seus favoritos.</p>';
    } catch (erro) { $('bookGrid').textContent = erro.message; }
}

async function iniciarHistorico() {
    if (!usuarioAtual) { location.replace('/login'); return; }
    const lista = $('historyList');
    let livros = [];
    let avaliacoes = [];
    try {
        [livros, avaliacoes] = await Promise.all([carregarLivros(), api('/avaliacoes/minhas')]);
    } catch (erro) { lista.textContent = erro.message; return; }

    function renderizar() {
        if (!avaliacoes.length) {
            lista.innerHTML = '<p class="empty-message">Você ainda não avaliou nenhum livro.</p>';
            return;
        }
        lista.innerHTML = avaliacoes.map((avaliacao) => {
            const livro = livros.find((item) => Number(item.id) === Number(avaliacao.livroId));
            if (!livro) return '';
            return `
                <article class="history-card">
                    <a href="${rotaLivro(livro.id)}"><img src="${escapar(livro.capa)}" alt="Capa de ${escapar(livro.titulo)}"></a>
                    <div class="history-info">
                        <h2>${escapar(livro.titulo)}</h2>
                        <p>${escapar(livro.autor)}</p>
                        <span class="genre-tag">${escapar(livro.genero)}</span>
                    </div>
                    <div class="history-text">
                        <h3>Sua avaliação</h3>
                        <div class="rating-row">${estrelas(avaliacao.nota)} <span>(${numeroNota(avaliacao.nota)})</span></div>
                        <h3>Seu comentário</h3>
                        <p>“${escapar(avaliacao.comentario || 'Sem comentário')}”</p>
                    </div>
                    <div class="history-tools">
                        <div class="tool-buttons">
                            <button type="button" data-edit="${livro.id}" aria-label="Editar avaliação">${desenhoIcone('edit', 29)}</button>
                            <button type="button" data-delete="${avaliacao.id}" aria-label="Excluir avaliação">${desenhoIcone('trash', 29)}</button>
                        </div>
                        <time>${dataBR(avaliacao.data)}</time>
                    </div>
                </article>`;
        }).join('');
    }

    lista.addEventListener('click', async (evento) => {
        const editar = evento.target.closest('[data-edit]');
        const excluir = evento.target.closest('[data-delete]');
        if (editar) location.href = rotaLivro(editar.dataset.edit);
        if (!excluir || !confirm('Excluir esta avaliação?')) return;
        try {
            await api(`/avaliacoes/${excluir.dataset.delete}`, { method: 'DELETE' });
            avaliacoes = avaliacoes.filter((item) => Number(item.id) !== Number(excluir.dataset.delete));
            renderizar();
        } catch (erro) { alert(erro.message); }
    });
    renderizar();
}

/* ================================================================
   7. PERFIL: NOME, FOTO E SENHA
   ================================================================ */
async function iniciarPerfil() {
    if (!usuarioAtual) { location.replace('/login'); return; }
    $('profileName').value = usuarioAtual.nome;
    $('profileEmail').value = usuarioAtual.email;
    $('profileAvatar').src = usuarioAtual.foto || imagemPadrao;

    $('profilePhoto').addEventListener('change', async (evento) => {
        const arquivo = evento.target.files[0];
        if (!arquivo) return;
        if (!['image/jpeg', 'image/png'].includes(arquivo.type) || arquivo.size > 5 * 1024 * 1024) {
            mensagem($('profileFeedback'), 'Envie JPG ou PNG de até 5 MB.', true);
            return;
        }
        const form = new FormData();
        form.append('foto', arquivo);
        try {
            const dados = await api('/usuarios/foto', { method: 'POST', body: form });
            usuarioAtual = dados.usuario;
            $('profileAvatar').src = usuarioAtual.foto;
            mensagem($('profileFeedback'), 'Foto atualizada com sucesso!');
        } catch (erro) { mensagem($('profileFeedback'), erro.message, true); }
    });

    $('profileForm').addEventListener('submit', async (evento) => {
        evento.preventDefault();
        try {
            const dados = await api('/usuarios/me', {
                method: 'PATCH', body: { nome: $('profileName').value.trim() }
            });
            usuarioAtual = dados.usuario;
            montarMenuConta();
            mensagem($('profileFeedback'), 'Perfil atualizado com sucesso!');
        } catch (erro) { mensagem($('profileFeedback'), erro.message, true); }
    });

    // Campos para alterar senha são mostrados abaixo do painel de conta.
    const formularioSenha = $('passwordChangeForm');
    if (formularioSenha) formularioSenha.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        const fd = new FormData(formularioSenha);
        try {
            await api('/usuarios/senha', {
                method: 'PATCH', body: {
                    senhaAtual: fd.get('senhaAtual'), novaSenha: fd.get('novaSenha')
                }
            });
            formularioSenha.reset();
            mensagem($('passwordFeedback'), 'Senha alterada com sucesso!');
        } catch (erro) { mensagem($('passwordFeedback'), erro.message, true); }
    });
}

/* ================================================================
   8. FORMULÁRIOS DE LOGIN E CADASTRO
   ================================================================ */
function botoesMostrarSenha() {
    document.querySelectorAll('.toggle-pass').forEach((botao) => {
        botao.addEventListener('click', () => {
            const campo = $(botao.dataset.target);
            if (!campo) return;
            campo.type = campo.type === 'password' ? 'text' : 'password';
            botao.setAttribute('aria-label', campo.type === 'password' ? 'Mostrar senha' : 'Ocultar senha');
        });
    });
}

function iniciarAutenticacao() {
    botoesMostrarSenha();
    if (pagina === 'login') {
        $('forgotPass').addEventListener('click', (evento) => {
            evento.preventDefault();
            mensagem($('authFeedback'), 'A recuperação de senha por e-mail não faz parte desta versão inicial.');
        });
        $('loginForm').addEventListener('submit', async (evento) => {
            evento.preventDefault();
            const fd = new FormData(evento.target);
            try {
                await api('/auth/login', {
                    method: 'POST', body: { email: fd.get('email'), senha: fd.get('senha') }
                });
                location.href = '/explorar';
            } catch (erro) { mensagem($('authFeedback'), erro.message, true); }
        });
        return;
    }

    $('registerPhoto').addEventListener('change', (evento) => {
        const arquivo = evento.target.files[0];
        if (!arquivo) return;
        if (!['image/jpeg', 'image/png'].includes(arquivo.type) || arquivo.size > 5 * 1024 * 1024) {
            mensagem($('authFeedback'), 'Envie uma imagem JPG ou PNG de até 5 MB.', true);
            evento.target.value = '';
            return;
        }
        $('registerAvatarPreview').src = URL.createObjectURL(arquivo);
    });

    $('registerForm').addEventListener('submit', async (evento) => {
        evento.preventDefault();
        const fd = new FormData(evento.target);
        const senha = String(fd.get('senha') || '');
        if (senha.length < 6 || !/[a-zA-Z]/.test(senha) || !/\d/.test(senha) || !/[^a-zA-Z\d]/.test(senha)) {
            mensagem($('authFeedback'), 'Senha: mínimo 6 caracteres, com letra, número e caractere especial.', true);
            return;
        }
        try {
            await api('/auth/cadastro', { method: 'POST', body: {
                nome: fd.get('nome'), email: fd.get('email'), senha
            }});
            const foto = $('registerPhoto').files[0];
            if (foto) {
                const form = new FormData();
                form.append('foto', foto);
                try { await api('/usuarios/foto', { method: 'POST', body: form }); }
                catch (erro) { console.warn('Cadastro salvo; foto não enviada:', erro.message); }
            }
            location.href = '/explorar';
        } catch (erro) { mensagem($('authFeedback'), erro.message, true); }
    });
}

/* ================================================================
   9. INICIALIZAÇÃO CENTRAL (uma função para cada página)
   ================================================================ */
document.addEventListener('DOMContentLoaded', async () => {
    await verificarSessao();
    inicializarCabecalho();
    await atualizarFavoritos();

    switch (pagina) {
        case 'home': await iniciarHome(); break;
        case 'catalog': await iniciarCatalogo(); break;
        case 'detail': await iniciarDetalhes(); break;
        case 'favorites': await iniciarFavoritos(); break;
        case 'history': await iniciarHistorico(); break;
        case 'profile': await iniciarPerfil(); break;
        case 'login':
        case 'register': iniciarAutenticacao(); break;
    }
});
