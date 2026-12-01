/* ============================================================
   BOOKVERSE | icons.js
   Ícones SVG locais: não exige Font Awesome, Bootstrap ou biblioteca extra.
   Para mudar o traço de um ícone, altere somente o respectivo path.
   ============================================================ */

const ICONS = {
    // Lupa usada na barra de busca.
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 5 5"/>',

    // Símbolo de perfil do usuário.
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',

    // Marcador de livro usado em Favoritos.
    bookmark: '<path d="M6 3h12v18l-6-4-6 4V3Z"/>',

    // Livro aberto usado em títulos de seções.
    book: '<path d="M12 6c-3-2-7-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1Zm0 0v15"/>',

    // Ícone de lápis (editar avaliação).
    edit: '<path d="m4 16 12-12 4 4-12 12-5 1 1-5ZM14 6l4 4"/>',

    // Ícone de lixeira (excluir avaliação).
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v7M14 11v7"/>',

    // Setas de navegação.
    arrow: '<path d="m9 5 7 7-7 7"/>',
    back: '<path d="m15 5-7 7 7 7"/>',

    // Fechar janelas / avisos.
    close: '<path d="M6 6l12 12M18 6 6 18"/>',

    // Câmera para editar foto de perfil.
    camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3V7Zm9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8"/>',

    // Encerrar sessão.
    logout: '<path d="M11 3H4v18h7M14 8l5 4-5 4M8 12h11"/>'
};

/*
   Gera um ícone SVG. Exemplos: icon('search', 28) / icon('trash').
   A cor acompanha a propriedade CSS color do elemento pai.
*/
function icon(name, size = 22) {
    return `
        <svg width="${size}" height="${size}" viewBox="0 0 24 24"
             fill="none" stroke="currentColor" stroke-width="1.8"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            ${ICONS[name] || ICONS.book}
        </svg>
    `;
}
