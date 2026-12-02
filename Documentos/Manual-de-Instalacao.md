# Manual de Instalação e Execução Local — Bookverse

**Projeto:** Bookverse — Sistema Web de Avaliação de Livros  
**Curso:** Engenharia de Software — ICET/UFAM  
**Tipo de documento:** Manual de instalação e execução em ambiente local  
**Versão:** 1.0 — 01/12/2026

---

## 1. Objetivo do manual

Este documento apresenta o procedimento para instalar, configurar, executar e verificar o **Bookverse** em um computador local. Destina-se a integrantes da equipe, avaliadores e pessoas que precisem reproduzir o ambiente de desenvolvimento. 

O Bookverse permite consultar e pesquisar livros, visualizar avaliações e, mediante autenticação, publicar avaliações, gerenciar favoritos e editar o perfil.

## 2. Requisitos de instalação

Antes de começar, tenha os seguintes programas instalados:

| Recurso | Utilização |
|---|---|
| Node.js e npm | Executar o servidor e instalar as dependências |
| PostgreSQL | Armazenar usuários, livros, avaliações, favoritos e sessões |
| Visual Studio Code | Abrir e editar o projeto |
| Extensão Database/PostgreSQL para VS Code | Criar e consultar o banco, executar SQL |
| Navegador atualizado | Acessar a aplicação em `http://localhost:3000` |
| Thunder Client (opcional) | Testar endpoints da API |

**Verificação rápida:** no terminal do VS Code, execute:

```powershell
node --version
npm --version
```

Se ambos retornarem números de versão, Node.js e npm estão acessíveis. É necessário que o serviço PostgreSQL esteja em execução no computador.

## 3. Organização dos arquivos do projeto

Abra **a pasta interna `Bookverse_Completo`**, onde estão `server.js` e `package.json`:

```text
Bookverse_Completo/
├── server.js                   # Servidor Express e montagem das rotas
├── config.js                   # Porta da aplicação
├── db.js                       # Conexão PostgreSQL (pg/Pool)
├── package.json                # Dependências e scripts npm
├── package-lock.json
├── .env.example                # Modelo de variáveis de ambiente
├── .env                        # Criado localmente; não versionar
├── .gitignore
├── middleware/
│   └── auth.js                 # Sessões e acesso autenticado
├── microservices/
│   ├── auth/routes.js          # Cadastro, login e logout
│   ├── livros/routes.js        # Catálogo, pesquisa e detalhes
│   ├── avaliacoes/routes.js    # Avaliações e histórico
│   ├── favoritos/routes.js     # Favoritos
│   └── usuarios/routes.js      # Nome, senha e foto de perfil
├── utils/
│   └── response.js
├── sql/
│   ├── schema.sql              # Criação das tabelas
│   ├── seed_livros.sql         # Catálogo inicial
│   └── seed_home_extra.sql     # Livros adicionais da Home
└── public/
    ├── index.html
    ├── explorar.html
    ├── livro.html
    ├── cadastro.html
    ├── login.html
    ├── favoritos.html
    ├── historico.html
    ├── perfil.html
    ├── style.css
    ├── script.js
    ├── icons.js
    └── img/
        ├── livros/             # Capas dos livros
        └── avatar/             # Fotos de perfil
```

Arquivos `.sql` adicionais para novas obras podem ser incluídos em `sql/`. As imagens devem ser copiadas para a pasta pública correspondente.

## 4. Instalação das dependências

1. Extraia o ZIP do projeto, se necessário.
2. No VS Code, selecione **Arquivo → Abrir Pasta** e abra `Bookverse_Completo`.
3. Abra **Terminal → Novo Terminal**.
4. Confira que o caminho do terminal termina em `Bookverse_Completo`.
5. Execute:

```powershell
npm install
```

O `npm` instalará as dependências declaradas em `package.json`: **Express**, **pg**, **dotenv**, **Multer** e **bcryptjs**. A pasta `node_modules/` será gerada automaticamente e não deve ser enviada ao GitHub.

## 5. Configuração do PostgreSQL no VS Code

### 5.1. Criar ou abrir uma conexão

Na extensão Database/PostgreSQL do VS Code, informe os dados do servidor PostgreSQL instalado em seu computador. Valores comuns:

| Campo | Exemplo |
|---|---|
| Tipo de servidor | PostgreSQL |
| Host | `127.0.0.1` |
| Porta | `5432` |
| Usuário | `postgres` |
| Senha | A senha definida na instalação do PostgreSQL |
| Banco inicial | `postgres` |

**Atenção:** a extensão de banco de dados e o Back-End têm conexões independentes. A configuração do Back-End será feita posteriormente no arquivo `.env`.

### 5.2. Criar o banco de dados (somente na primeira instalação)

Conectado ao banco administrativo `postgres`, abra uma consulta SQL e execute:

```sql
CREATE DATABASE bookverse;
```

Se o banco `bookverse` já existir, **não execute esse comando novamente**. Apenas selecione a conexão existente com `bookverse`.

### 5.3. Criar as tabelas

1. Selecione o banco `bookverse` na extensão.
2. Abra o arquivo `sql/schema.sql`.
3. Execute todo o conteúdo no editor SQL da extensão.
4. Atualize a visualização das tabelas.

Devem existir as tabelas:

| Tabela | Finalidade |
|---|---|
| `usuarios` | Dados de contas de leitores |
| `livros` | Catálogo próprio |
| `avaliacoes` | Notas e comentários |
| `favoritos` | Livros salvos pelos usuários |
| `sessoes` | Controle de sessões autenticadas |

Não recrie tabelas em um banco que já contém dados válidos sem antes fazer backup e compreender o efeito do script.

### 5.4. Inserir os livros do catálogo

Em uma instalação **nova**, execute nesta ordem:

1. `sql/seed_livros.sql` — catálogo inicial.
2. `sql/seed_home_extra.sql` — livros complementares, caso ainda não estejam cadastrados.
3. Outros scripts de cadastro de livros, se disponibilizados pela equipe, **somente quando necessário**.

Evite executar repetidamente scripts de inserção que não impeçam duplicatas.

**Consulta para conferir os registros:**

```sql
SELECT id_livro, titulo, autor, genero, capa
FROM livros
ORDER BY id_livro;
```

**Consulta da quantidade de livros:**

```sql
SELECT COUNT(*) AS total_livros FROM livros;
```

## 6. Configuração do arquivo `.env`

Na raiz de `Bookverse_Completo`:

1. Localize `.env.example`.
2. Faça uma cópia e renomeie-a para `.env` (com ponto no início e sem extensão `.txt`).
3. Preencha os dados **da mesma instalação PostgreSQL** utilizada na extensão do VS Code.

Modelo:

```dotenv
PORT=3000
PG_HOST=127.0.0.1
PG_PORT=5432
PG_DATABASE=bookverse
PG_USER=postgres
PG_PASSWORD=SUA_SENHA_LOCAL
NODE_ENV=development
```

Substitua `SUA_SENHA_LOCAL` pela senha definida em seu PostgreSQL. A porta `5432` é do **PostgreSQL**, enquanto a `3000` é do **site/API**.

O arquivo `db.js` lê essas variáveis com `dotenv` e estabelece a conexão pelo `Pool` do pacote `pg`.

> **Segurança:** não publique `.env` no GitHub, não registre senhas reais em documentos e confira que `.gitignore` contém `.env` e `node_modules/`.

## 7. Executar o sistema

No terminal aberto **na raiz `Bookverse_Completo`**, execute:

```powershell
npm start
```

Esse comando inicia `node server.js`. Quando estiver funcionando, o terminal deverá exibir mensagem semelhante a:

```text
Bookverse disponível em http://localhost:3000
```

Mantenha o servidor em execução enquanto utiliza a aplicação. Abra os endereços abaixo no navegador:

| Tela | Endereço local |
|---|---|
| Home | `http://localhost:3000/` |
| Catálogo / Explorar | `http://localhost:3000/explorar` |
| Login | `http://localhost:3000/login` |
| Cadastro | `http://localhost:3000/cadastro` |
| Favoritos | `http://localhost:3000/favoritos` (exige login) |
| Histórico | `http://localhost:3000/historico` (exige login) |
| Perfil | `http://localhost:3000/perfil` (exige login) |

Para encerrar o servidor, utilize **Ctrl + C** no terminal em execução.

Não abra os arquivos HTML diretamente com `file://`, pois a interface utiliza rotas Express e chamadas à API.

## 8. Conferir a conexão e as rotas da API

### 8.1. Teste de integridade do banco

Abra no navegador:

```text
http://localhost:3000/api/health
```

Resposta esperada:

```json
{"status":"ok","banco":"conectado"}
```

Se a API responder `"banco":"indisponível"`, revise o PostgreSQL e as configurações do `.env`.

### 8.2. Teste de consulta de livros

Abra:

```text
http://localhost:3000/api/livros
```

Deve retornar uma lista JSON com os livros. Outras consultas úteis:

```text
http://localhost:3000/api/livros?genero=Romance
http://localhost:3000/api/livros?genero=Educacional
http://localhost:3000/api/livros?busca=amor
http://localhost:3000/api/livros/1
http://localhost:3000/api/livros/1/avaliacoes
```

Se o livro ainda não tiver avaliações, `"media": null` e `"avaliacoes": 0` são valores esperados.

### 8.3. Rotas do sistema

| Método | Rota | Função |
|---|---|---|
| POST | `/api/auth/cadastro` | Cadastrar usuário |
| POST | `/api/auth/login` | Autenticar usuário |
| GET | `/api/auth/me` | Consultar sessão autenticada |
| POST | `/api/auth/logout` | Encerrar sessão |
| GET | `/api/livros` | Listar, pesquisar e filtrar |
| GET | `/api/livros/:id` | Detalhes do livro |
| GET | `/api/livros/:id/avaliacoes` | Avaliações públicas de um livro |
| GET | `/api/avaliacoes/minhas` | Histórico pessoal |
| POST | `/api/avaliacoes` | Cadastrar avaliação |
| PUT | `/api/avaliacoes/:id` | Editar avaliação própria |
| DELETE | `/api/avaliacoes/:id` | Excluir avaliação própria |
| GET | `/api/favoritos` | Listar favoritos |
| POST | `/api/favoritos` | Adicionar favorito |
| DELETE | `/api/favoritos/:livroId` | Remover favorito pelo ID do livro |
| PATCH | `/api/usuarios/me` | Atualizar nome |
| PATCH | `/api/usuarios/senha` | Alterar senha |
| POST | `/api/usuarios/foto` | Atualizar foto |
| GET | `/api/health` | Diagnóstico do banco |

As rotas de avaliações próprias, favoritos e perfil exigem uma sessão autenticada. Para testá-las no Thunder Client, faça primeiro login e mantenha o cookie de sessão.

**Exemplo de cadastro (Thunder Client):**

```http
POST http://localhost:3000/api/auth/cadastro
Content-Type: application/json
```

```json
{
  "nome": "Pessoa de Teste",
  "email": "teste.bookverse@example.com",
  "senha": "Teste@123"
}
```

A senha deve conter letra, número e caractere especial, com pelo menos seis caracteres. Utilize um e-mail ainda não cadastrado.

## 9. Conferir os dois perfis de acesso

**Visitante:** consegue abrir a Home, pesquisar, filtrar por gênero, consultar livros e ler avaliações. Não pode avaliar, favoritar, acessar perfil ou histórico. A interface deve oferecer as opções **Entrar** e **Cadastrar** quando tentar uma ação restrita.

**Usuário autenticado:** pode executar as ações públicas, registrar uma avaliação por livro (nota inteira de 1 a 5 e comentário opcional), editar/excluir suas avaliações, gerenciar favoritos, consultar histórico e atualizar o perfil.

**Filtro de gênero:** na tela Explorar, selecionar Romance, Terror, Suspense, Ficção ou Educacional filtra o conteúdo **sem mudar de página** e destaca a opção ativa.

**Observação sobre a versão verificada:** no Back-End analisado, o cadastro recebe nome, e-mail e senha; o envio de foto ocorre por rota separada. A exigência de foto obrigatória no próprio cadastro deve ser validada antes da entrega final.

## 10. Imagens e capas de livros

As capas ficam na pasta:

```text
public/img/livros/
```

O campo `capa` no banco usa um caminho público, por exemplo:

```text
/img/livros/o-exorcista.jpg
```

O arquivo correspondente deve existir fisicamente em:

```text
public/img/livros/o-exorcista.jpg
```

Para trocar uma capa, copie a imagem para a pasta e atualize o caminho em `livros.capa` quando necessário. Se as capas aparecerem trocadas, compare `titulo`, `genero` e `capa` no banco; **não altere o gênero apenas para tentar corrigir a imagem**.

## 11. Solução de problemas frequentes

| Sintoma | Verificação recomendada |
|---|---|
| `node` ou `npm` não reconhecido | Conferir instalação do Node.js e PATH |
| Erro `Cannot find module` | Executar `npm install` na raiz do projeto |
| `password authentication failed` | Revisar usuário e senha no `.env` |
| `ECONNREFUSED` na porta `5432` | Verificar serviço PostgreSQL e configurações de rede |
| `database "bookverse" does not exist` | Criar banco ou corrigir `PG_DATABASE` |
| `relation "livros" does not exist` | Executar `schema.sql` no banco certo |
| `Falha interna. Tente novamente mais tarde.` | Conferir terminal do Express, `/api/health` e `/api/livros` |
| Alterações não aparecem no site | Atualizar com `Ctrl + F5` e reiniciar servidor |
| Porta `3000` já está em uso | Identificar processo antigo antes de encerrá-lo |
| Capa quebrada ou incorreta | Conferir nome do arquivo e caminho no banco |
| Livro educacional aparece na área errada da Home | Conferir IDs definidos no `public/script.js` e o gênero real no banco |

**Diagnóstico da conexão diretamente pelo Node.js:**

```powershell
node -e "require('dotenv').config(); const db = require('./db'); db.query('SELECT COUNT(*) AS total FROM livros').then(r => { console.log('Livros:', r.rows[0].total); db.end(); }).catch(e => { console.error(e.message); db.end(); });"
```

Para identificar qual processo escuta na porta 3000 no PowerShell:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue | Select-Object LocalAddress,LocalPort,OwningProcess
```

Encerre processos apenas depois de confirmar que pertencem à instância antiga do Bookverse.

## 12. Checklist para entrega e execução

- [ ] Pasta `Bookverse_Completo` aberta no VS Code.
- [ ] Node.js e npm funcionando.
- [ ] Dependências instaladas (`npm install`).
- [ ] PostgreSQL em execução.
- [ ] Banco `bookverse` criado.
- [ ] Cinco tabelas disponíveis no banco.
- [ ] Catálogo de livros inserido.
- [ ] Arquivo `.env` configurado localmente e ignorado pelo Git.
- [ ] Servidor iniciado por `npm start`.
- [ ] `/api/health` confirma conexão.
- [ ] `/api/livros` retorna registros.
- [ ] Home, Explorar e Detalhes abrem no navegador.
- [ ] Cadastro, login, avaliações, favoritos e perfil foram testados.
- [ ] Capas estão em `public/img/livros/` com caminhos corretos.
- [ ] `README.md` e **este manual** estão presentes como arquivos separados no repositório.

---

**Arquivo recomendado no repositório:** `MANUAL_INSTALACAO_BOOKVERSE.md`  
**Local recomendado:** raiz do projeto, ao lado de `README.md`, `server.js` e `package.json`.  
**Documento relacionado:** `README.md` (apresentação do projeto e instruções resumidas).
