-- BOOKVERSE | Livros extras exibidos no painel da HOME.
-- Execute no banco bookverse após seed_livros.sql.
-- Seguro para repetir: usa ON CONFLICT (id_livro) DO NOTHING.
INSERT INTO livros (id_livro,titulo,autor,genero,sinopse,capa) VALUES
(11,'Mindset','Carol S. Dweck','Educacional','Uma introdução às diferentes mentalidades e seu papel no aprendizado.','/img/livros/capa-11.jpg'),
(12,'Inteligência Emocional','Daniel Goleman','Educacional','Uma leitura sobre emoções, consciência e relações pessoais.','/img/livros/capa-12.jpg'),
(13,'Como Estudar Melhor','Rodrigo F. Alves','Educacional','Estratégias de estudo, organização e aprendizagem.','/img/livros/capa-13.jpg'),
(14,'Orgulho e Preconceito','Jane Austen','Romance','Um clássico sobre relações, expectativas sociais e descobertas.','/img/livros/capa-14.jpg'),
(15,'Um Dia','David Nicholls','Romance','O passar dos anos transforma uma amizade e seus caminhos.','/img/livros/capa-15.jpg'),
(16,'Teto para Dois','Beth O Leary','Romance','Dois desconhecidos compartilham um apartamento em horários diferentes.','/img/livros/capa-16.jpg')
ON CONFLICT (id_livro) DO NOTHING;
SELECT setval(pg_get_serial_sequence('livros','id_livro'), COALESCE((SELECT MAX(id_livro) FROM livros), 1));
