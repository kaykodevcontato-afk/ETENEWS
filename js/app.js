/* ==========================================================================
   ETE NEWS — PÁGINA INICIAL (js/app.js)
   Responsabilidade: ler a categoria da URL, pesquisar e exibir notícias.
   Para cadastrar/editar matérias, use somente o arquivo js/noticias.js.
   ========================================================================== */

// 1. CATEGORIAS DISPONÍVEIS
// Os nomes precisam corresponder aos valores usados no menu e em noticias.js.
const categorias = [
    'Todas',
    'Escola',
    'Tecnologia',
    'Projetos',
    'Eventos',
    'Games'
];

// 2. LEITURA DO MENU PELA URL
// Exemplo: index.html?categoria=Escola
const parametros = new URLSearchParams(window.location.search);
const categoriaDaUrl = parametros.get('categoria');
const categoriaAtual = categorias.includes(categoriaDaUrl)
    ? categoriaDaUrl
    : 'Todas';

// 3. CONEXÃO COM OS ELEMENTOS HTML
// O JavaScript localiza os campos e as áreas que serão atualizadas na tela.
const campoBusca = document.getElementById('termo');
const formularioBusca = document.getElementById('busca');
const areaNoticias = document.getElementById('noticias');
const areaDestaque = document.getElementById('destaque');
const contador = document.getElementById('contador');

// 4. CRIAÇÃO DE UM CARTÃO DE NOTÍCIA
// Recebe um objeto de notícia e devolve o HTML do cartão.
function criarCartao(noticia) {
    return `
        <article class="story">
            <a href="${linkNoticia(noticia)}" target="_blank" rel="noopener noreferrer">
                ${montarImagem(noticia, 'thumb')}
                <span class="kicker">${escaparHTML(noticia.categoria)}</span>
                <h3>${escaparHTML(noticia.titulo)}</h3>
            </a>
            <p>${escaparHTML(noticia.resumo)}</p>
            <span class="meta">
                ${formatarData(noticia.data)} · ${escaparHTML(noticia.autor)}
            </span>
        </article>
    `;
}

// 5. EXIBIÇÃO DA NOTÍCIA EM DESTAQUE
// Mostra a primeira notícia marcada como destaque ou a primeira da categoria.
function mostrarDestaque(noticia) {
    if (!noticia) {
        areaDestaque.innerHTML = '';
        return;
    }

    areaDestaque.innerHTML = `
        <div>
            <div class="kicker">
                DESTAQUE · ${escaparHTML(noticia.categoria)}
            </div>
            <a href="${linkNoticia(noticia)}" target="_blank" rel="noopener noreferrer">
                <h2>${escaparHTML(noticia.titulo)}</h2>
            </a>
            <p>${escaparHTML(noticia.resumo)}</p>
            <span class="meta">
                Por ${escaparHTML(noticia.autor)} · ${formatarData(noticia.data)}
            </span>
        </div>
        <a href="${linkNoticia(noticia)}" target="_blank" rel="noopener noreferrer"
           aria-label="Ler ${escaparHTML(noticia.titulo)}">
            ${montarImagem(noticia, 'lead-art')}
        </a>
    `;
}

// 6. FILTRO E ATUALIZAÇÃO DA LISTA
// Combina a categoria escolhida com o texto digitado no campo de busca.
function atualizarNoticias() {
    const termo = campoBusca.value.trim().toLocaleLowerCase('pt-BR');

    // Copia e ordena as notícias da mais recente para a mais antiga.
    const noticiasOrdenadas = [...NOTICIAS].sort((a, b) =>
        b.data.localeCompare(a.data)
    );

    // Primeiro aplica o filtro da categoria.
    const noticiasDaCategoria = noticiasOrdenadas.filter(noticia =>
        categoriaAtual === 'Todas' || noticia.categoria === categoriaAtual
    );

    // Depois procura o termo no título, resumo ou categoria.
    const noticiasEncontradas = noticiasDaCategoria.filter(noticia => {
        const texto = `${noticia.titulo} ${noticia.resumo} ${noticia.categoria}`;
        return texto.toLocaleLowerCase('pt-BR').includes(termo);
    });

    // Atualiza o destaque, o título da seção e o contador de resultados.
    const destaque = noticiasDaCategoria.find(noticia => noticia.destaque)
        || noticiasDaCategoria[0];

    mostrarDestaque(destaque);

    document.getElementById('titulo-noticias').textContent =
        categoriaAtual === 'Todas'
            ? 'Últimas notícias'
            : 'Notícias de ' + categoriaAtual;

    contador.textContent = noticiasEncontradas.length + ' matéria(s)';

    // Exibe os cartões ou uma mensagem quando nada corresponde à pesquisa.
    areaNoticias.innerHTML = noticiasEncontradas.length > 0
        ? noticiasEncontradas.map(criarCartao).join('')
        : '<div class="empty">Nenhuma notícia encontrada. Experimente outro termo.</div>';
}

// 7. INDICAÇÃO VISUAL DO MENU ATIVO
// Destaca a categoria correspondente à página que está aberta.
document.querySelectorAll('[data-cat]').forEach(link => {
    link.classList.toggle('active', link.dataset.cat === categoriaAtual);
});

// 8. EVENTOS DA BUSCA
// A lista é atualizada enquanto o visitante digita.
campoBusca.addEventListener('input', atualizarNoticias);

// Evita que o formulário recarregue a página ao pressionar Enter.
formularioBusca.addEventListener('submit', evento => {
    evento.preventDefault();
    atualizarNoticias();
    areaNoticias.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// 9. INICIALIZAÇÃO
// Mostra a data atual e carrega as notícias assim que o script é executado.
mostrarDataAtual();
atualizarNoticias();
