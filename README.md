<h1 align="center">📚 Bookverse</h1><p align="center"><strong>Sistema Web de Avaliação de Livros</strong></p><p align="center">Projeto acadêmico • Engenharia de Software • ICET/UFAM</p><p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-333333?style=flat-square&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL">
</p>O Bookverse é um projeto acadêmico desenvolvido no curso de Engenharia de Software do ICET/UFAM, voltado à descoberta, consulta e avaliação de livros. A aplicação possui um catálogo próprio armazenado no PostgreSQL e permite que leitores autenticados avaliem obras e organizem seus favoritos.

O projeto segue a organização de arquivos trabalhada em aula: Front-End com HTML, CSS e JavaScript separados, Back-End em Node.js e Express e banco de dados PostgreSQL, com rotas distribuídas na pasta microservices.
Funcionalidades
Visitante (sem login):
- Acessar a página inicial e o catálogo;
- Pesquisar livros por título ou autor;
- Filtrar o catálogo por gênero e faixa de avaliação;
- Consultar detalhes, sinopses, notas e comentários de livros;
- Visualizar as opções Entrar e Cadastrar ao tentar usar uma funcionalidade restrita.
Usuário autenticado:
- Utilizar todas as funções públicas;
- Registrar uma avaliação de 1 a 5 estrelas por livro, com comentário opcional;
- Editar e excluir as próprias avaliações;
- Adicionar e remover livros dos favoritos;
- Consultar seu histórico de avaliações;
- Atualizar nome, foto de perfil e senha; encerrar a sessão.
A seleção de gênero em Explorar atualiza os livros na própria página, destacando a categoria ativa. As permissões de acesso também são verificadas nas rotas do servidor.
Tecnologias e dependências
Camada	Ferramentas
Front-End	HTML5, CSS3, JavaScript e Fetch API
Back-End	Node.js e Express
Banco de dados	PostgreSQL
Acesso ao banco	pg (Pool)
Configuração	dotenv
Autenticação	bcryptjs e sessões armazenadas no banco
Upload de imagens	multer
Desenvolvimento	Visual Studio Code
Administração do banco	Extensão Database/PostgreSQL no VS Code
Testes de API	Thunder Client
Versionamento	Git e GitHub


As dependências estão declaradas no arquivo [`package.json`](./package.json). Os scripts disponíveis são npm start, npm run dev e npm run check.
Estrutura principal
Bookverse_Completo/
├── server.js                 # Servidor Express, páginas e rotas da API
├── config.js                 # Configurações gerais
├── db.js                     # Conexão com PostgreSQL usando pg/Pool
├── package.json              # Dependências e scripts npm
├── package-lock.json
├── .env.example              # Modelo de variáveis de ambiente
├── .gitignore
├── middleware/
│   └── auth.js               # Sessões e verificação de autenticação
├── microservices/
│   ├── auth/routes.js        # Cadastro, login, sessão e logout
│   ├── livros/routes.js      # Catálogo, busca, detalhes e avaliações públicas
│   ├── avaliacoes/routes.js  # Avaliações e histórico pessoal
│   ├── favoritos/routes.js   # Lista de favoritos
│   └── usuarios/routes.js    # Nome, senha e foto de perfil
├── utils/
│   └── response.js           # Funções auxiliares
├── sql/
│   ├── schema.sql            # Criação das tabelas
│   ├── seed_livros.sql       # Livros iniciais
│   └── seed_home_extra.sql   # Livros adicionais para a Home
└── public/
    ├── index.html            # Página inicial
    ├── explorar.html         # Catálogo e pesquisa
    ├── livro.html            # Detalhes e comentários
    ├── login.html
    ├── cadastro.html
    ├── favoritos.html
    ├── historico.html
    ├── perfil.html
    ├── style.css             # Estilização
    ├── script.js            # Funcionalidades e chamadas à API
    ├── icons.js             # Ícones SVG locais
    └── img/                 # Logo, banners, capas e avatares
Como executar localmente
1. Pré-requisitos
Instale Node.js (com npm) e PostgreSQL. Para administrar o banco, pode utilizar a extensão PostgreSQL no Visual Studio Code; não é obrigatório usar o pgAdmin.
2. Instalar dependências
Abra a pasta Bookverse_Completo no VS Code, onde se encontram package.json e server.js. No terminal:
npm install
3. Preparar o banco PostgreSQL
Conectado ao banco padrão postgres, crie o banco caso ele ainda não exista:
CREATE DATABASE bookverse;
Em seguida, conecte sua consulta ao banco bookverse e execute nesta ordem os arquivos:
1. [`sql/schema.sql`](./sql/schema.sql) — cria usuarios, livros, avaliacoes, favoritos e sessoes;
2. [`sql/seed_livros.sql`](./sql/seed_livros.sql) — cadastra os livros iniciais;
3. [`sql/seed_home_extra.sql`](./sql/seed_home_extra.sql) — inclui títulos adicionais da página inicial.
Se já tiver criado as tabelas e cadastrado os livros, não execute novamente os arquivos de criação/cadastro indiscriminadamente. Consulte os dados antes de aplicar novos scripts SQL.

Para conferir os livros:
SELECT id_livro, titulo, autor, genero FROM livros ORDER BY id_livro;
4. Configurar o .env
Na mesma pasta de server.js, copie .env.example para um arquivo chamado .env e ajuste os valores locais:
PORT=3000
PG_HOST=127.0.0.1
PG_PORT=5432
PG_DATABASE=bookverse
PG_USER=postgres
PG_PASSWORD=SUA_SENHA_LOCAL
NODE_ENV=development
Segurança: não publique o arquivo .env, senhas, tokens ou fotos pessoais no GitHub. A conexão configurada na extensão do VS Code não substitui a configuração do .env utilizada pelo Node.js.

5. Iniciar o servidor
npm start
Abra no navegador:
- Sistema: http://localhost:3000
- Verificação do banco: http://localhost:3000/api/health
- Catálogo em JSON: http://localhost:3000/api/livros
A rota /api/health deverá responder com {"status":"ok","banco":"conectado"} quando o servidor conseguir acessar o PostgreSQL. Não abra os arquivos HTML diretamente com file://, pois as rotas da API e a autenticação dependem do servidor Express.
Mapa resumido das rotas da API
Método	Endpoint	Finalidade
POST	/api/auth/cadastro	Cadastrar usuário
POST	/api/auth/login	Entrar no sistema
GET	/api/auth/me	Consultar a sessão autenticada
POST	/api/auth/logout	Encerrar a sessão
GET	/api/livros	Listar, pesquisar e filtrar livros
GET	/api/livros/:id	Consultar um livro
GET	/api/livros/:id/avaliacoes	Listar avaliações de um livro
GET	/api/avaliacoes/minhas	Histórico do usuário
POST	/api/avaliacoes	Registrar avaliação
PUT	/api/avaliacoes/:id	Atualizar avaliação própria
DELETE	/api/avaliacoes/:id	Excluir avaliação própria
GET	/api/favoritos	Listar favoritos
POST	/api/favoritos	Adicionar favorito
DELETE	/api/favoritos/:livroId	Remover favorito pelo ID do livro
PATCH	/api/usuarios/me	Atualizar nome
PATCH	/api/usuarios/senha	Alterar senha
POST	/api/usuarios/foto	Atualizar foto de perfil
GET	/api/health	Verificar conexão com o PostgreSQL


As rotas privadas exigem autenticação. Para testes detalhados, utilize o Thunder Client no VS Code.
Imagens e catálogo
- As imagens usadas na aplicação ficam em [`public/img/`](./public/img/).
- As capas ficam em public/img/livros/.
- No banco, o campo capa deve apontar para um caminho público, por exemplo: /img/livros/nome-do-livro.jpg.
- Para cadastrar mais livros, utilize um INSERT INTO livros (titulo, autor, genero, sinopse, capa) ... em uma consulta conectada ao banco bookverse.
- Não é necessário modificar os cards do HTML para incluir obras: o Front-End obtém os registros pela API.
Manual de instalação e execução
O passo a passo completo de configuração, testes e resolução de problemas está no documento independente [`MANUAL_INSTALACAO_BOOKVERSE.md`](./MANUAL_INSTALACAO_BOOKVERSE.md), que deve ser mantido na raiz do repositório junto deste README.
Observações sobre a implementação
- O catálogo utiliza dados próprios no PostgreSQL; a integração com APIs externas de livros está fora do escopo desta versão.
- A média das notas é calculada com base nas avaliações registradas. Livros ainda não avaliados são mostrados sem média.
- O cadastro via API recebe nome, e-mail e senha; o envio da foto é realizado pela rota autenticada /api/usuarios/foto. Se a documentação de requisitos exigir foto obrigatória durante o cadastro, esse fluxo ainda precisa ser alinhado.
Bookverse — Seu universo de histórias.
Projeto acadêmico • Engenharia de Software • ICET/UFAM