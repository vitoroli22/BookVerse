function usuarioPublico(row) {
    return {
        id: row.id_usuario,
        nome: row.nome,
        email: row.email,
        foto: row.foto_perfil || '/img/avatar/padrao.svg'
    };
}
function inteiro(value) {
    const n = Number(value);
    return Number.isSafeInteger(n) && n > 0 ? n : null;
}
module.exports = { usuarioPublico, inteiro };
