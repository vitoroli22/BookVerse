# PLANO DE TRABALHO

| Nome do Projeto | BookVerse |
| --- | --- |
| Versão | 1.0 |
| Executor Principal | João Vitor Oliveira Simões |
| Docente | Antônio Alberto Sena dos Santos |


## HISTÓRICO DE ALTERAÇÕES

| Data | Versão | Descrição | Autor |
| --- | --- | --- | --- |
| 17/11/2026 | 1.0 | Elaboração do plano de trabalho | João Vitor Oliveira Simões |
| 18/11/2026 | 1.0 | Definição do escopo, identificação dos usuários, levantamento dos requisitos funcionais e não funcionais, elaboração das regras de negócio | João Vitor Oliveira Simões |
| 20/11/2026 | 1.0 | Elaboração dos diagramas, modelo conceitual e lógico do banco de dados, definição das rotas da API | João Vitor Oliveira Simões |
| 22/11/2026 | 1.0 | Criação dos wireframes e mockups no Figma | Chyntia Freitas Prestes |
| 23/11/2026 | 1.0 | Implementação do Back-End com Node.js e Express, criação do banco de dados PostgreSQL, | João Vitor Oliveira Simões |
| 25/11/2026 | 1.0 | cadastro prévio dos livros e desenvolvimento das interfaces com HTML, CSS e JavaScript. | Chyntia Freitas Prestes |
| 26/11/2026 | 1.0 | Integração entre Front-End, Back-End e banco de dados; execução dos testes funcionais, validação das regras de negócio, identificação e correção de falhas. | João Vitor Oliveira Simões |
| 29/11/26 | 1.0 | Verificação das funcionalidades implementadas, ajustes finais da interface, revisão da documentação e preparação da entrega e apresentação do sistema. | Chyntia Freitas Prestes |

## 1. Introdução

A busca por informações antes de adquirir um produto ou utilizar um serviço constitui uma etapa importante no processo de decisão do consumidor, uma vez que permite conhecer diferentes experiências e avaliar alternativas disponíveis. Nesse contexto, as opiniões e recomendações de outras pessoas podem influenciar diretamente as escolhas individuais, especialmente quando são provenientes de consumidores que já tiveram contato com determinado produto ou serviço. Essa prática, conhecida como comunicação boca a boca, caracteriza-se pelo compartilhamento informal de experiências e percepções entre indivíduos. Segundo Tomas, Meschgrahw e Alcantara (2012), a busca por informações e a avaliação de alternativas fazem parte do processo de decisão de compra, sendo influenciadas por fatores individuais e externos. Dessa forma, as experiências compartilhadas por outros consumidores constituem uma fonte de informação que pode contribuir para decisões mais conscientes.

Com o desenvolvimento da internet e a expansão das plataformas digitais, a comunicação boca a boca passou a ocorrer também no ambiente virtual, ampliando as possibilidades de compartilhamento de opiniões e recomendações. Esse fenômeno, denominado boca a boca eletrônico (electronic word of mouth — eWOM), permite que experiências positivas e negativas sejam divulgadas a um público mais amplo, por meio de comentários, avaliações e outras formas de interação digital. Hoffmann (2017) destaca a importância dessas comunicações para o comportamento do consumidor, especialmente no processo de busca de informações e na formação de opiniões sobre produtos e serviços. Além disso, Tubenchlak et al. (2015) identificaram que a preocupação em ajudar outros consumidores e o desejo de interação social estão entre as motivações para o compartilhamento de experiências positivas no ambiente digital, evidenciando o papel das relações sociais na circulação dessas informações.

No contexto literário, o compartilhamento de opiniões também pode contribuir para a escolha de livros, considerando que a experiência de leitura envolve percepções individuais sobre aspectos como narrativa, personagens, linguagem e desenvolvimento da história. Antes de adquirir ou iniciar uma obra, o leitor pode recorrer às experiências de outras pessoas para conhecer diferentes perspectivas e identificar livros compatíveis com seus interesses. Tubenchlak et al. (2015), ao discutirem estudos sobre a comunicação boca a boca eletrônica, destacam a existência de pesquisas que relacionam avaliações on-line à comercialização de livros, demonstrando a pertinência desse fenômeno ao mercado editorial. Assim, as avaliações e recomendações literárias podem funcionar como fontes complementares de informação, favorecendo a descoberta de obras e a formação de expectativas sobre a experiência de leitura.

### 1.1 Descrição do sistema

O bookverse é uma plataforma web desenvolvida para permitir que leitores compartilhem suas experiências de leitura e consultem avaliações de diferentes obras literárias. O sistema tem como finalidade disponibilizar um ambiente para a descoberta de livros, no qual os usuários possam conhecer opiniões de outros leitores e obter informações que auxiliem na escolha de suas próximas leituras.

O sistema permite pesquisar livros por título ou autor, consultar informações como capa, gênero e sinopse, além de visualizar avaliações e comentários publicados por outros leitores. Os usuários cadastrados podem atribuir notas de 1 a 5 estrelas, acompanhadas de um comentário sobre a obra, sendo permitida apenas uma avaliação por usuário para cada livro. As avaliações podem ser editadas ou excluídas pelos próprios autores, e as notas atribuídas são utilizadas para calcular a média de avaliação de cada obra.

Além dos recursos de avaliação, o bookverse disponibiliza filtros de livros por média de estrelas, uma lista pessoal de favoritos e um perfil no qual o usuário pode consultar seu histórico de avaliações. Dessa forma, a plataforma busca reunir informações, opiniões e preferências literárias em um único ambiente, permitindo que os leitores compartilhem suas experiências e organizem os livros de seu interesse.

### 1.2 Motivação, Justificativa e Oportunidade

A motivação para o desenvolvimento do bookverse surge da importância que as opiniões e experiências de outros leitores exercem na escolha de obras literárias. Antes de adquirir ou iniciar a leitura de um livro, muitas pessoas procuram recomendações que as ajudem a identificar se determinada obra corresponde aos seus interesses e expectativas. Entretanto, essas informações podem estar dispersas em diferentes sites, redes sociais e outros meios de comunicação, dificultando a consulta e a comparação de avaliações. Além disso, as recomendações pessoais nem sempre apresentam informações suficientes sobre aspectos específicos de uma obra, como a narrativa, o desenvolvimento dos personagens e o estilo de escrita.

Nesse contexto, observa-se a relevância de ambientes digitais que permitam reunir informações sobre livros e experiências compartilhadas por seus leitores. Embora existam plataformas voltadas à literatura, a busca por opiniões pode exigir a consulta a diferentes fontes, especialmente quando se deseja conhecer tanto a avaliação geral de uma obra quanto os comentários individuais de quem já a leu. A utilização de classificações por estrelas, acompanhadas de comentários, possibilita uma análise mais ampla das percepções dos leitores, considerando que uma mesma obra pode despertar opiniões distintas. Dessa forma, justifica-se a criação de um ambiente que facilite o acesso a essas informações e permita aos usuários compartilhar suas próprias experiências de leitura.

Diante desse cenário, identifica-se uma oportunidade para o desenvolvimento de uma plataforma que reúna, em um único ambiente, informações sobre livros, avaliações de leitores e recursos de organização pessoal. O bookverse propõe facilitar a descoberta de obras por meio de pesquisas, filtros por média de avaliações e comentários publicados pelos usuários, além de permitir o acompanhamento do histórico de avaliações e a criação de uma lista de favoritos. Ao reunir esses recursos, o sistema busca contribuir para escolhas de leitura mais informadas e incentivar o compartilhamento de experiências literárias, valorizando a opinião dos leitores como fonte de informação para outras pessoas.

### 1.3 Identificação dos usuários

O bookverse será destinado a pessoas interessadas em literatura que desejam pesquisar livros, consultar avaliações e compartilhar experiências de leitura. O sistema contará com dois tipos de usuários, diferenciados de acordo com suas permissões de acesso: visitante e usuário autenticado. O visitante poderá acessar os conteúdos públicos da plataforma, enquanto o usuário autenticado terá acesso a todas as funcionalidades disponíveis, incluindo os recursos de avaliação e gerenciamento de informações pessoais.



**Tabela 1 - Tipos de Usuários**

| Tipos de Usuários | Descrição | Funcionalidades permitidas |
| --- | --- | --- |
| Visitante | Pessoa que acessa a plataforma sem realizar login ou possuir uma sessão autenticada. | Pesquisar livros, utilizar filtros para avaliações, visualizar informações e detalhes das obras, consultar médias de estrelas e ler avaliações e comentários publicados por outros leitores. Também poderá acessar as opções de cadastro e login. |
| Usuário autenticado | Pessoa que possui uma conta cadastrada e realiza login para acessar todas as funcionalidades da plataforma. | Todas as funcionalidades do visitante, além de avaliar livros com notas de 1 a 5 estrelas, publicar comentários, editar ou excluir suas próprias avaliações, adicionar ou remover livros dos favoritos e acessar seu perfil com o histórico de avaliações realizadas. |

**Fonte:** Elaborado pelos autores (2026).


## 2. Requisitos

Para facilitar a organização, identificação e gerenciamento dos requisitos do sistema bookverse , foram definidas tabelas auxiliares contendo a padronização dos identificadores utilizados e a classificação das prioridades de implementação.A primeira tabela apresenta as siglas utilizadas para identificar cada categoría de requisito, permitindo diferenciar requisitos funcionais, requisitos não funcionais e regras de negócio. Essa identificação auxilia na rastreabilidade dos requisitos ao longo do desenvolvimento do sistema, tornando mais clara a relação entre as necessidades levantadas e as funcionalidades ou características esperadas da aplicação.

A segunda tabela apresenta a definição das prioridades atribuídas aos requisitos, classificadas como Essencial, Importante e Desejável. Essa classificação foi utilizada para indicar o nível de importância de cada requisito para o funcionamento do sistema, auxiliando na organização das atividades de desenvolvimento e na definição das funcionalidades que possuem maior impacto para a entrega da solução.As tabelas a seguir apresentam os critérios adotados para identificação e priorização dos requisitos do bookverse.



**Tabela 2 - Identificação dos Requisitos**

| Sigla | Conceito |
| --- | --- |
| RF | Requisito Funcional. Representa as funcionalidades e serviços que o sistema deve disponibilizar ao usuário, descrevendo ações ou comportamentos esperados da aplicação |
| RNF | Requisito Não Funcional. Representa características relacionadas à qualidade do sistema, como usabilidade, desempenho, confiabilidade, compatibilidade e outras restrições de funcionamento |
| RN | Regra de Negócio. Representa condições, critérios ou restrições que definem como o sistema deve se comportar de acordo com as necessidades do domínio da aplicação |

**Fonte:** Elaborado pelos autores (2026).




**Tabela 3 - Classificação de Prioridades dos Requisitos**

| Prioridade | Conceito |
| --- | --- |
| Essencial | Requisito considerado indispensável para o funcionamento do sistema. Sua implementação é obrigatória, pois representa uma funcionalidade ou característica fundamental da aplicação |
| Importante | Requisito que agrega valor ao sistema e melhora sua utilização, porém sua ausência não impede o funcionamento das principais funcionalidades |
| Desejável | Requisito complementar que contribui para aprimorar a experiência do usuário ou ampliar as capacidades do sistema, podendo ser implementado posteriormente |

**Fonte:** Elaborado pelos autores (2026).


### 2.1 Requisitos Funcionais

Os requisitos funcionais definem as principais funcionalidades que o sistema deve disponibilizar ao usuário, descrevendo os comportamentos e serviços esperados da aplicação. A Tabela 4 apresenta os requisitos funcionais identificados para o bookverse, organizados de acordo com seu identificador, descrição e prioridade de implementação.



**Tabela 4 - Requisitos Funcionais**

| ID | Descrição | Prioridade |
| --- | --- | --- |
| RF001 | O sistema deve permitir que o usuário crie uma conta | Essencial |
| RF002 | O sistema deve permitir que o usuário realize login | Essencial |
| RF003 | O sistema deve permitir que o usuário pesquise livros por título ou autor | Essencial |
| RF004 | O sistema deve exibir os resultados da pesquisa e permitir que o usuário selecione um livro para visualizar seus detalhes | Essencial |
| RF005 | O sistema deve exibir, na página de detalhes do livro, informações como título, autor, gênero, sinopse, capa, média de avaliações e comentários | Essencial |
| RF006 | O sistema deve permitir que o usuário visualize as avaliações e os comentários publicados por outros leitores. | Essencial |
| RF007 | O sistema deve permitir que o usuário filtre livros de acordo com intervalos de médias de avaliações | Desejável |
| RF008 | O sistema deve permitir que o usuário autenticado avalie livros, atribuindo notas de 1 a 5 estrelas | Essencial |
| RF009 | O sistema deve permitir que o usuário autenticado registre um comentário associado à avaliação de um livro | Essencial |
| RF010 | O sistema deve permitir que o usuário autenticado edite suas avaliações realizadas anteriormente | Essencial |
| RF011 | O sistema deve permitir que o usuário autenticado exclua suas avaliações realizadas anteriormente | Essencial |
| RF012 | O sistema deve calcular e exibir a média das notas atribuídas pelos usuários a cada livro | Essencial |
| RF013 | O sistema deve permitir que o usuário autenticado adicione livros à sua lista de favoritos | Importante |
| RF014 | O sistema deve permitir que o usuário autenticado visualize sua lista de livros favoritos | Importante |
| RF015 | O sistema deve permitir que o usuário autenticado remova livros de sua lista de favoritos | Importante |
| RF016 | O sistema deve disponibilizar uma área de perfil para o usuário autenticado | Essencial |
| RF017 | O sistema deve exibir, na área de perfil, o histórico de avaliações realizadas pelo usuário, incluindo os livros, as notas e os comentários registrados | Essencial |
| RF018 | O sistema deve permitir que o usuário autenticado encerre sua sessão por meio da opção de logout | Essencial |
| RF019 | O sistema deve permitir que o usuário autenticado adicione ou altere sua foto de perfil | Essencial |
| RF020 | O sistema deve exibir a foto de perfil do usuário autenticado em sua área de perfil | Essencial |

**Fonte:** Elaborado pelos autores (2026).


### 2.2 Requisitos Não Funcionais

Os requisitos não funcionais estabelecem características e condições relacionadas à qualidade e ao funcionamento do sistema, como usabilidade, confiabilidade, compatibilidade e desempenho. A Tabela 5 apresenta os requisitos não funcionais definidos para o bookverse, juntamente com suas respectivas categorias e prioridades.



**Tabela 5 - Requisitos Não Funcionais**

| ID | Descrição | Categoria | Prioridade |
| --- | --- | --- | --- |
| RNF001 | O sistema deve possuir uma interface responsiva, adaptando-se a diferentes tamanhos de tela, como computadores, tablets e smartphones | Usabilidade | Essencial |
| RNF002 | O sistema deve armazenar as senhas dos usuários de forma segura, utilizando algoritmos de hash apropriados | Segurança | Essencial |
| RNF003 | O sistema deve proteger as informações pessoais dos usuários contra acessos não autorizados | Segurança | Essencial |
| RNF004 | O sistema deve garantir a integridade dos dados armazenados no banco de dados PostgreSQL | Confiabilidade | Essencial |
| RNF005 | O sistema deve apresentar mensagens de erro e sucesso de forma clara e compreensível durante as interações do usuário | Usabilidade | Essencial |
| RNF006 | O sistema deve manter a consistência das informações apresentadas após operações de cadastro, edição ou exclusão de avaliações. | Confiabilidade | Essencial |
| RNF007 | O sistema deve apresentar tratamento adequado para falhas de conexão com o servidor ou banco de dados, evitando a exposição de informações técnicas sensíveis ao usuário | Confiabilidade | Essencial |

**Fonte:** Elaborado pelos autores (2026).


### 2.3 Regras de Negócios

As regras de negócio definem as condições e critérios que orientam o comportamento do sistema durante a execução de suas funcionalidades. No bookverse, essas regras estão principalmente relacionadas ao processo de revisão espaçada, à avaliação da memorização e ao planejamento das próximas revisões. A Tabela 6 apresenta as regras de negócio identificadas, relacionando cada uma aos requisitos funcionais correspondentes.



**Tabela 6 - Regras de Negócios**

| ID | Descrição | Requisitos Relacionados |
| --- | --- | --- |
| RN001 | No cadastro, o usuário deve informar nome, e-mail, senha e foto de perfil para criar sua conta | RF001 |
| RN002 | O e-mail informado no cadastro deve ser único no sistema, não sendo permitido o cadastro de contas com o mesmo endereço de e-mail | RF001 |
| RN003 | A senha deve conter no mínimo 6 caracteres, incluindo pelo menos uma letra, um número e um caractere especial | RF001 |
| RN004 | Em caso de e-mail já cadastrado, o sistema deve informar sua indisponibilidade ao usuário | RF001 |
| RN005 | O login deve ser realizado utilizando e-mail e senha previamente cadastrados no sistema | RF002 |
| RN006 | Os visitantes podem pesquisar livros, utilizar filtros, visualizar detalhes das obras e consultar avaliações, mas não podem publicar avaliações, gerenciar favoritos ou acessar uma área de perfil pessoal | RF003, RF004, RF005, RF006, RF007 |
| RN007 | A pesquisa de livros deve permitir buscas pelo título da obra ou nome do autor, apresentando apenas resultados correspondentes aos termos informados pelo usuário | RF003, RF004 |
| RN008 | Na página de detalhes do livro, devem ser exibidas informações como título, autor, gênero, sinopse, capa e média de avaliações. Abaixo dessas informações, devem ser apresentados os comentários e as avaliações publicados por outros usuários | RF005, RF006, RF012 |
| RN009 | Os filtros por avaliação devem considerar a média das notas atribuídas a cada livro, permitindo a consulta de obras com médias entre 4 e 5 estrelas e entre 2 e menos de 4 estrelas | RF007, RF012 |
| RN010 | Somente usuários autenticados podem avaliar livros, publicar comentários e adicionar ou remover livros de sua lista de favoritos | RF008, RF009, RF013, RF015 |
| RN011 | A avaliação de um livro deve variar de 1 a 5 estrelas, sendo permitidas apenas notas inteiras | RF008 |
| RN012 | Cada usuário pode registrar apenas uma avaliação por livro, podendo editá-la ou excluí-la posteriormente | RF008, RF010, RF011 |
| RN013 | Cada avaliação deve possuir, no máximo, um comentário textual associado à nota atribuída ao livro | RF009 |
| RN014 | O usuário pode editar ou excluir somente as avaliações realizadas por sua própria conta | RF010, RF011 |
| RN015 | A média de avaliação de cada livro deve ser calculada com base nas notas registradas pelos usuários, sendo atualizada após o cadastro, a edição ou a exclusão de avaliações | RF012 |
| RN016 | Os livros que ainda não possuem avaliações não devem apresentar uma média calculada, devendo ser identificados como obras sem avaliações | RF005, RF012 |
| RN017 | Um mesmo livro não pode ser adicionado mais de uma vez à lista de favoritos do mesmo usuário | RF013 |
| RN018 | A lista de favoritos deve apresentar somente os livros adicionados pelo usuário autenticado, permitindo sua consulta e remoção | RF013, RF014, RF015 |
| RN019 | O histórico de avaliações deve apresentar somente as avaliações realizadas pelo usuário autenticado, organizadas da mais recente para a mais antiga | RF016, RF017 |
| RN020 | A área de perfil deve ser acessível somente ao usuário autenticado, exibindo suas informações pessoais e seu histórico de avaliações | RF016, RF017 |
| RN021 | Ao realizar logout, o usuário deve encerrar sua sessão autenticada, deixando de ter acesso às funcionalidades restritas até efetuar um novo login | RF018 |
| RN022 | As pesquisas, avaliações e listas de favoritos devem utilizar exclusivamente os livros previamente cadastrados no catálogo do sistema | RF003, RF004, RF005, RF008, RF013 |
| RN023 | Somente o usuário autenticado pode adicionar ou alterar sua própria foto de perfil | RF019 |
| RN024 | A foto de perfil deve ser enviada em formato JPG, JPEG ou PNG, com tamanho máximo de 5 MB | RF019 |
| RN025 | Caso o usuário não tenha cadastrado uma foto de perfil, o sistema deve apresentar uma imagem padrão | RF020 |
| RN026 | A foto de perfil cadastrada deve ser exibida na área de perfil do usuário, sendo atualizada após a alteração da imagem | RF019, RF020 |

**Fonte:** Elaborado pelos autores (2026).


### 2.4 Escopo Futuro

As funcionalidades apresentadas a seguir correspondem a possíveis evoluções futuras do bookverse, planejadas para ampliar os recursos da plataforma e aprimorar a experiência dos leitores. Essas propostas não fazem parte do escopo atual do sistema, mas poderão ser incorporadas em versões posteriores, contribuindo para a descoberta de novas obras, a interação entre usuários e a personalização da experiência de leitura.

- Integrar APIs externas de livros, como Google Books ou Open Library, permitindo ampliar o catálogo de obras e obter automaticamente informações como títulos, autores, gêneros, sinopses e capas.

- Desenvolver uma versão mobile da plataforma para dispositivos Android e iOS, proporcionando uma experiência de utilização adaptada aos smartphones.

- Implementar um sistema de recomendações personalizadas de livros, considerando os gêneros literários preferidos e as avaliações realizadas pelos usuários.

- Disponibilizar recursos de interação entre leitores, permitindo seguir outros usuários e acompanhar suas avaliações e recomendações literárias.

- Implementar notificações para informar os usuários sobre novas avaliações e comentários publicados em livros de seu interesse.

- Implementar um ranking global dos 100 livros mais bem avaliados, considerando as médias das notas atribuídas pelos usuários da plataforma e a quantidade de avaliações recebidas, permitindo aos leitores conhecer as obras mais bem avaliadas pela comunidade.

## 3. Diagrama UML, Banco de dados, Mapa de rotas e Planejamento visual Frontend

Para representar e documentar a estrutura e o funcionamento do bookverse, serão utilizados diferentes recursos de modelagem e planejamento, com o objetivo de orientar o desenvolvimento do sistema e facilitar a compreensão de seus componentes. Esses recursos permitem visualizar as funcionalidades disponíveis, a organização dos dados, a comunicação entre o Front-End e o Back-End e a disposição dos elementos da interface, contribuindo para um desenvolvimento mais organizado e consistente com os requisitos estabelecidos.

Neste projeto, serão apresentados quatro artefatos: o Diagrama de Caso de Uso, que representa as interações entre os usuários e as funcionalidades do sistema; o Modelo Conceitual (DER), que apresenta as entidades, seus atributos e os relacionamentos necessários para a organização do banco de dados; o Mapa de Rotas, que identifica os endpoints da aplicação e as operações responsáveis pela comunicação entre o Front-End e o Back-End; e o Planejamento Visual do Front-End (wireframes e mockups), que ilustra a estrutura das páginas, a organização das informações e a disposição dos elementos visuais. Em conjunto, esses artefatos auxiliam na definição da arquitetura, na implementação das funcionalidades e na manutenção da coerência entre os requisitos e a solução desenvolvida.

### 3.1 Mapa de rotas

O mapa de rotas mostra os endereços pelos quais o frontend se comunicará com o backend Node.js/Express.



**Tabela 7 - Mapa de Rotas da API**

| Método | Rota | Finalidade |
|--------|------|------------|
| POST | `/api/auth/cadastro` | Cadastrar usuário |
| POST | `/api/auth/login` | Realizar login |
| GET | `/api/auth/me` | Consultar usuário autenticado |
| POST | `/api/auth/logout` | Encerrar sessão |
| GET | `/api/livros` | Listar, pesquisar e filtrar livros |
| GET | `/api/livros/:id` | Consultar detalhes de um livro |
| GET | `/api/livros/:id/avaliacoes` | Consultar avaliações de um livro |
| POST | `/api/avaliacoes` | Registrar avaliação |
| PUT | `/api/avaliacoes/:id` | Editar avaliação |
| DELETE | `/api/avaliacoes/:id` | Excluir avaliação |
| GET | `/api/avaliacoes/minhas` | Consultar histórico de avaliações do usuário |
| GET | `/api/favoritos` | Listar livros favoritos |
| POST | `/api/favoritos` | Adicionar livro aos favoritos |
| DELETE | `/api/favoritos/:livroId` | Remover livro dos favoritos |
| PATCH | `/api/usuarios/me` | Atualizar nome do usuário |
| PATCH | `/api/usuarios/senha` | Alterar senha do usuário |
| POST | `/api/usuarios/foto` | Atualizar foto de perfil |
| GET | `/api/health` | Verificar conexão com o banco de dados |


**Fonte:** Elaborado pelos autores (2026).


## 4. Metodologia

A metodologia adotada para o desenvolvimento do bookverse organiza o projeto de forma a estabelecer as responsabilidades da equipe, as ferramentas utilizadas e as etapas necessárias para a construção do sistema. Essa organização busca proporcionar maior clareza durante o desenvolvimento e facilitar o acompanhamento das atividades realizadas ao longo do projeto.

### 4.1 Estrutura do Projeto

A estrutura do projeto define a organização da equipe responsável pelo desenvolvimento do bookverse, estabelecendo os cargos e as principais responsabilidades atribuídas a cada integrante. A distribuição das atividades considera as diferentes etapas do desenvolvimento do sistema, desde o levantamento dos requisitos e a modelagem até a implementação e realização dos testes. A Tabela 8 apresenta a organização da equipe e suas respectivas atribuições.



**Tabela 8 - Estrutura do Projeto**

| Integrante | Cargo | Responsabilidades |
| --- | --- | --- |
| João Vitor Oliveira | Analista de Requisitos e Desenvolvedor Back-End | Levantamento, organização e documentação dos requisitos e regras de negócio; elaboração dos diagramas e modelos do banco de dados; desenvolvimento do Back-End, implementação das APIs e integração com o PostgreSQL. |
| Chyntia Freitas | Designer de Interface, Desenvolvedora Front-End e Analista de Testes | Planejamento visual e prototipação das interfaces no Figma; desenvolvimento do Front-End; implementação das interações com o usuário; planejamento e execução dos testes, identificação e registro de falhas. |

**Fonte:** Elaborado pelos autores (2026).


### 4.2 Ambiente de Desenvolvimento

Para o desenvolvimento do bookverse, serão utilizadas ferramentas e tecnologias que apoiam as etapas de modelagem, prototipação, implementação, armazenamento de dados e realização de testes. A escolha dessas ferramentas considera as necessidades do projeto e os conhecimentos adquiridos ao longo da disciplina de Desenvolvimento Web. A Tabela 9 apresenta os principais recursos tecnológicos previstos e suas respectivas aplicações no desenvolvimento do sistema.



**Tabela 9 - Ambiente de Desenvolvimento**

| Tipo | Ferramentas e Tecnologias |
| --- | --- |
| Repositório Online | GitHub |
| Plataforma de Modelagem UML | Draw.io |
| Modelagem de Banco de Dados | BRModelo Web |
| Plataforma de Design e Prototipação | Figma |
| Ambiente de Desenvolvimento Integrado (IDE) | Visual Studio Code |
| Linguagens de Estruturação e Estilização | HTML E CSS |
| Linguagem de Programação | JavaScript |
| Ambiente de Execução Back-End | Node.js |
| Framework Back-End | Express |
| Sistema Gerenciador de Banco de Dados | PostgreSQL |
| Biblioteca de Acesso ao Banco | pg |
| Comunicação Front-End e Back-End | Fetch API |
| Ferramenta de Testes de API | Thunder Client |

**Fonte:** Elaborado pelos autores (2026).


### 4.3 Fases, Atividades e Cronograma

O desenvolvimento do bookverse será organizado em fases, considerando as atividades necessárias para o planejamento, modelagem, implementação, integração e validação do sistema. As etapas serão distribuídas conforme as responsabilidades de cada integrante, permitindo a execução paralela de determinadas atividades e o acompanhamento do progresso do projeto. A Tabela 10 apresenta as fases previstas, seus respectivos períodos e as principais atividades que serão realizadas durante o desenvolvimento.



**Tabela 10 - Fases, Atividades e Cronograma**

| Fase | Período | Principais Atividades |
| --- | --- | --- |
| Fase I - Planejamento e Levantamento de Requisitos | 17/11 a 19/11 | Definição do escopo, identificação dos usuários, levantamento dos requisitos funcionais e não funcionais, elaboração das regras de negócio e organização das atividades da equipe. |
| Fase II - Modelagem e Prototipação | 20/11 a 22/11 | Elaboração dos diagramas, modelo conceitual e lógico do banco de dados, definição das rotas da API e criação dos wireframes e mockups no Figma. |
| Fase III - Desenvolvimento do Sistema | 23/11 a 25/11 | Implementação do Back-End com Node.js e Express, criação do banco de dados PostgreSQL, cadastro prévio dos livros e desenvolvimento das interfaces com HTML, CSS e JavaScript. |
| Fase IV - Integração e Testes | 26/11 a 28/11 | Integração entre Front-End, Back-End e banco de dados; execução dos testes funcionais, validação das regras de negócio, identificação e correção de falhas. |
| Fase V - Validação e Finalização | 29/11 | Verificação das funcionalidades implementadas, ajustes finais da interface, revisão da documentação e preparação da entrega e apresentação do sistema. |

**Fonte:** Elaborado pelos autores (2026).


## Referências

HOFFMANN, Carlos Alberto Kalinovski. O comportamento do consumidor, o boca a boca eletrônico (eBAB) e as redes sociais on-line: conhecimento atual e direções futuras. Revista da FAE, Curitiba, v. 20, n. 1, p. 27-41, jan./jun. 2017.

TOMAS, Robson Nogueira; MESCHGRAHW, Rodolpho Pierre; ALCANTARA, Rosane Lúcia Chicarelli. As redes sociais e o comportamento de compra do consumidor: o reinado do “boca-a-boca” está de volta? Revista Brasileira de Marketing, São Paulo, v. 11, n. 2, p. 120-147, maio/ago. 2012. DOI: 10.5585/remark.v11i2.2325.

TUBENCHLAK, Daniel Buarque; DE FAVERI, Diego; ZANINI, Marco Tulio; GOLDSZMIDT, Rafael. Motivações da comunicação boca a boca eletrônica positiva entre consumidores no Facebook. Revista de Administração Contemporânea, Rio de Janeiro, v. 19, n. 1, p. 107-126, jan./fev. 2015. DOI: 10.1590/1982-7849rac20151998.

BEZERRA, Eduardo. Princípios de Análise e Projeto de Sistemas com UML. ISBN 9788535226263, Elsevier, 2014.

PRESSMAN, Roger S. Engenharia de software: uma abordagem profissional. Porto Alegre: AMGH, 2011. xxviii, 780 p. ISBN 9788563308337. 004.41 P935e 2011.

Gamma, E.; Helm, R.; Johnson, R.; Vlissides, J. (1994). Design Patterns: Elements of Reusable Object-Oriented Software. Addison-Wesley.

HUMBLE, Jez; FARLEY, David. Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation. Addison-Wesley, 2010.

KIM, Gene; HUMBLE, Jez; DEBOIS, Patrick; WILLIS, John. The DevOps Handbook: How to Create World-Class Agility, Reliability, & Security in Technology Organizations. IT Revolution Press, 2016.

FITZ, Paul M. Continuous Integration: Improving Software Quality and Reducing Risk. Addison-Wesley, 2007.

PRESSMAN, R. S.; MAXIM, B. R. Engenharia de Software: Uma Abordagem Profissional. 8a ed. McGraw-Hill, 2016.

SOMMERVILLE, I. Engenharia de Software. 10a ed. Pearson, 2019.

IEEE Std 828-2012 – IEEE Standard for Configuration Management in Systems and Software Engineering. IEEE, 2012.
