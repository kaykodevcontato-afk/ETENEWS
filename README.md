# ETE NEWS — versão organizada para apresentação

**Escola:** ETE — Escola Técnica Estadual, Arcoverde - PE  
**Professor:** Wellygton Carvalho  
**Curso:** Desenvolvimento de Sistemas — Módulo 2  
**Desenvolvido por:** Angélica, Gabriele e Kayko

## 1. Como abrir o projeto

1. Extraia a pasta `ETE_NEWS_Apresentacao`.
2. No VS Code, clique em **Arquivo > Abrir Pasta**.
3. Selecione a pasta `ETE_NEWS_Apresentacao`.
4. Abra `index.html` no navegador ou use a extensão Live Server.
5. Clique nas categorias do menu: a navegação atualiza a mesma aba e filtra as notícias.
6. Clique em um cartão para abrir a matéria completa.

## 2. Organização das pastas

```text
ETE_NEWS_Apresentacao/
├── index.html              # Página inicial e menu de categorias
├── noticia.html            # Página de leitura da matéria
├── README.md               # Este guia de apresentação
├── css/
│   └── style.css           # Cores, fontes, layout e responsividade
├── js/
│   ├── noticias.js         # Cadastro de notícias e seus conteúdos
│   ├── app.js              # Menu, busca, filtros e cartões
│   ├── materia.js          # Carrega a matéria selecionada
│   └── utilidades.js       # Funções compartilhadas
└── assets/
    └── imagens/            # Pasta para imagens locais das notícias
```

## 3. Para que serve cada arquivo?

| Arquivo | Função no site |
|---|---|
| `index.html` | Define a estrutura da página inicial: cabeçalho, menu, busca, destaque, notícias e rodapé. |
| `noticia.html` | Define a estrutura da página que apresenta uma matéria completa. |
| `css/style.css` | Controla cores, fontes, tamanhos, espaçamentos, colunas e adaptação para celular. |
| `js/noticias.js` | Guarda os dados das notícias: título, categoria, resumo, data, autor, imagem e conteúdo. |
| `js/app.js` | Lê a categoria escolhida, faz a busca, filtra e exibe os cartões e o destaque. |
| `js/materia.js` | Lê o ID da notícia no endereço e monta a página completa da matéria. |
| `js/utilidades.js` | Reúne funções reutilizadas, como formatar data, montar imagem, criar link e proteger texto. |

## 4. O que cada função JavaScript faz?

### `js/app.js` — página inicial

- `criarCartao(noticia)`: monta o cartão que aparece na lista de notícias.
- `mostrarDestaque(noticia)`: apresenta a notícia principal no topo da página.
- `atualizarNoticias()`: aplica os filtros de categoria e busca, atualiza o contador e redesenha a lista.
- `querySelectorAll('[data-cat]')`: identifica a categoria ativa e destaca seu link no menu.
- `addEventListener('input', ...)`: atualiza os resultados enquanto o visitante digita.
- `addEventListener('submit', ...)`: trata o envio da busca sem recarregar a página.

### `js/materia.js` — página da notícia

- `URLSearchParams`: lê o identificador `id` enviado no endereço.
- `NOTICIAS.find(...)`: procura o objeto correspondente no cadastro.
- `map(...)` e `join('')`: transformam os parágrafos do cadastro em conteúdo HTML.
- A condição `if (!noticia)`: mostra uma mensagem caso o ID não exista.

### `js/utilidades.js` — funções compartilhadas

- `formatarData(data)`: transforma a data em formato legível em português.
- `escaparHTML(texto)`: evita que textos cadastrados sejam interpretados como comandos HTML.
- `linkNoticia(noticia)`: cria o endereço da página completa usando o ID.
- `montarImagem(noticia, classe)`: apresenta a foto, um marcador ou uma ilustração padrão.
- `mostrarDataAtual()`: preenche a data no cabeçalho.

## 5. Como o menu funciona?

Cada item do menu aponta para a própria página inicial com um parâmetro de categoria. Exemplo:

```html
<a data-cat="Escola" href="index.html?categoria=Escola">Escola</a>
```

1. O navegador abre `index.html?categoria=Escola`.
2. `app.js` lê o texto `Escola` com `URLSearchParams`.
3. O código compara a categoria com os dados cadastrados em `noticias.js`.
4. A lista mostra apenas as notícias daquela categoria.
5. O menu recebe a classe `active` para indicar a opção selecionada.

Os links agora abrem na mesma aba, facilitando a navegação durante a demonstração.

## 6. Como cadastrar uma notícia?

1. Abra `js/noticias.js`.
2. Copie um objeto de notícia já existente.
3. Cole antes do fechamento do array `];`.
4. Altere os campos e escolha um `id` exclusivo.
5. Use uma categoria que exista no menu: `Escola`, `Tecnologia`, `Projetos`, `Eventos` ou `Games`.
6. Para uma imagem local, coloque o arquivo em `assets/imagens/` e informe o caminho, por exemplo `assets/imagens/foto-escola.jpg`.

**Atenção:** o cadastro atual contém textos de demonstração. Confira as informações e substitua os exemplos antes de publicar como notícia real.

## 7. Roteiro curto para explicar em sala

1. **HTML — estrutura:** mostrar `index.html` e explicar que ele organiza os elementos da página.
2. **CSS — aparência:** mostrar `css/style.css` e alterar uma variável de cor em `:root`.
3. **Dados — notícias:** abrir `js/noticias.js` e mostrar como uma notícia é cadastrada.
4. **JavaScript — interação:** abrir `js/app.js` e explicar como o menu filtra as notícias e como funciona a busca.
5. **Página interna:** abrir `js/materia.js` e mostrar como o ID seleciona a notícia completa.
6. **Funções reutilizáveis:** mostrar `js/utilidades.js` e explicar por que funções comuns ficam em um arquivo separado.

## 8. Tecnologias utilizadas

- **HTML:** estrutura e conteúdo das páginas.
- **CSS:** identidade visual e responsividade.
- **JavaScript:** filtros, pesquisa, montagem dos cartões e carregamento das matérias.

Este projeto é um site estático de demonstração. Não utiliza banco de dados nem backend: as notícias são cadastradas diretamente em `js/noticias.js`.




## Modo de demonstração: HTML sem CSS

A letra **T** do logotipo **ETE NEWS** é o acionador discreto do modo de demonstração.

- Clique na letra **T** para desativar temporariamente `css/style.css` e visualizar a estrutura HTML com a aparência padrão do navegador.
- Clique novamente na mesma letra **T** para reativar o CSS.
- O JavaScript do jornal continua funcionando nos dois modos.
- Ao atualizar a página, o visual completo volta.


---

## 10. Mapa rápido de edição (versão organizada)

| O que deseja alterar | Onde editar |
|---|---|
| Foto de uma notícia ou do destaque | `js/noticias.js` → campo `imagem` do objeto da notícia |
| Título, resumo, data, autor e texto da matéria | `js/noticias.js` |
| Adicionar/remover categorias do menu | `index.html` e lista `categorias` em `js/app.js` |
| Cores do jornal | `css/style.css` → seção `[CSS 01]` / `:root` |
| Cabeçalho, menu e busca | `css/style.css` → `[CSS 02]` |
| Cartões, destaque e aparência das fotos | `css/style.css` → `[CSS 03]` |
| Sobre, equipe, professor e rodapé | `index.html` → áreas `[ÁREA 05]` e `[ÁREA 06]` |
| Funcionamento da busca e filtros | `js/app.js` |
| Página de leitura da notícia | `noticia.html` e `js/materia.js` |

### Abrir páginas em nova aba
Os links de categorias, cartões, destaque e retorno ao jornal foram configurados para abrir em uma nova aba. Isso mantém a página anterior disponível.

### Onde trocar uma foto
1. Abra `js/noticias.js`.
2. Localize a notícia pelo título.
3. Altere somente o valor de `imagem`.
4. Use uma URL completa (`https://...`) ou um caminho local, por exemplo `assets/imagens/foto-escola.jpg`.
5. Se usar imagem local, coloque o arquivo dentro de `assets/imagens/`.

**Importante:** o HTML apenas indica onde as imagens aparecem. Como as notícias são criadas dinamicamente, o endereço da foto fica no cadastro `js/noticias.js`; os comentários no `index.html` apontam para esse local.
