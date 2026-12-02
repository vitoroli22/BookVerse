-- Execute no Query Tool do banco BOOKVERSE criado previamente no pgAdmin.
-- Modelo principal: usuarios, livros, avaliacoes, favoritos.
-- sesssoes: tabela técnica adicional para autenticação/logout.
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL, -- hash bcrypt; NUNCA texto puro
    foto_perfil TEXT,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS livros (
    id_livro SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    autor VARCHAR(200) NOT NULL,
    genero VARCHAR(100) NOT NULL,
    sinopse TEXT NOT NULL,
    capa TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS avaliacoes (
    id_avaliacao SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    id_livro INT NOT NULL REFERENCES livros(id_livro) ON DELETE CASCADE,
    nota INT NOT NULL CHECK (nota BETWEEN 1 AND 5),
    texto_comentario VARCHAR(1000),
    data_avaliacao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_avaliacao_usuario_livro UNIQUE (id_usuario,id_livro)
);
CREATE TABLE IF NOT EXISTS favoritos (
    id_favorito SERIAL PRIMARY KEY,
    id_usuario INT NOT NULL REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    id_livro INT NOT NULL REFERENCES livros(id_livro) ON DELETE CASCADE,
    data_favorito TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_favorito_usuario_livro UNIQUE (id_usuario,id_livro)
);
CREATE TABLE IF NOT EXISTS sessoes (
    id_sessao BIGSERIAL PRIMARY KEY,
    id_usuario INT NOT NULL REFERENCES usuarios(id_usuario) ON DELETE CASCADE,
    token_hash CHAR(64) NOT NULL UNIQUE,
    expira_em TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_avaliacoes_livro ON avaliacoes(id_livro);
CREATE INDEX IF NOT EXISTS idx_avaliacoes_usuario_data ON avaliacoes(id_usuario,data_avaliacao DESC);
CREATE INDEX IF NOT EXISTS idx_favoritos_usuario ON favoritos(id_usuario);
CREATE INDEX IF NOT EXISTS idx_sessoes_expiracao ON sessoes(expira_em);
