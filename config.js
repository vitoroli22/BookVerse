// Configurações carregadas do arquivo .env; nunca publicar senhas.
require('dotenv').config();
module.exports = {
    port: Number(process.env.PORT || 3000),
    production: process.env.NODE_ENV === 'production'
};
