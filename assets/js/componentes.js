(function () {
  const raiz = new URL('../../', document.currentScript.src);
  const { aulas, escapar, limparRecuo, realcar } = window.PPI;

  const nomes = {
    html: 'HTML',
    css: 'CSS',
    js: 'JS',
    json: 'JSON',
    http: 'HTTP',
    txt: 'texto'
  };

  function link(caminho) {
    return new URL(caminho, raiz).href;
  }

  function buscarAula(numero) {
    return aulas.find((aula) => aula.numero === Number(numero));
  }

  function copiar(texto, botao) {
    navigator.clipboard.writeText(texto).then(() => {
      botao.textContent = 'copiado!';
      setTimeout(() => (botao.textContent = 'copiar'), 1200);
    });
  }

  function lerCodigo(elemento) {
    const fonte = elemento.querySelector('script[type="text/plain"]');
    return limparRecuo(fonte ? fonte.textContent : elemento.textContent);
  }

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <header class="topo">
          <div class="caixa topo__dentro">
            <a class="topo__marca" href="${link('index.html')}">
              PPI<span>caderno de aulas</span>
            </a>
            <a class="topo__link" href="${link('index.html')}">todas as aulas</a>
          </div>
        </header>
      `;
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `
        <footer class="rodape">
          <div class="caixa">
            Programação para Internet I · ADS · IFSC · prof. Romulo Beninca ·
            <a href="https://github.com/Zalone03/programacao-web">código no GitHub</a>
          </div>
        </footer>
      `;
    }
  }

  class AulaTitulo extends HTMLElement {
    connectedCallback() {
      const aula = buscarAula(this.getAttribute('numero'));

      document.title = `Aula ${aula.numero} · ${aula.titulo}`;

      this.innerHTML = `
        <div class="caixa titulo-aula">
          <p class="titulo-aula__num">aula ${aula.numero}</p>
          <h1><mark>${escapar(aula.titulo)}</mark></h1>
          <p class="titulo-aula__resumo">${escapar(aula.resumo)}</p>
        </div>
      `;
    }
  }

  class AulaIndice extends HTMLElement {
    connectedCallback() {
      const titulos = document.querySelectorAll('.conteudo section[id] > h2');

      const itens = Array.from(titulos)
        .map((h2) => `<li><a href="#${h2.parentElement.id}">${escapar(h2.textContent)}</a></li>`)
        .join('');

      this.innerHTML = `
        <nav class="indice">
          <p>nesta aula</p>
          <ol>${itens}</ol>
        </nav>
      `;
    }
  }

  class AulaNav extends HTMLElement {
    connectedCallback() {
      const numero = Number(this.getAttribute('numero'));
      const anterior = buscarAula(numero - 1);
      const proxima = buscarAula(numero + 1);

      const esquerda = anterior
        ? `<a href="${link('aulas/' + anterior.arquivo)}">← ${escapar(anterior.titulo)}</a>`
        : '<span></span>';

      const direita = proxima
        ? `<a href="${link('aulas/' + proxima.arquivo)}">${escapar(proxima.titulo)} →</a>`
        : `<a href="${link('index.html')}">voltar ao início →</a>`;

      this.innerHTML = `<nav class="caixa nav-aulas">${esquerda}${direita}</nav>`;
    }
  }

  class CodeBlock extends HTMLElement {
    connectedCallback() {
      const linguagem = this.getAttribute('lang') || 'txt';
      const codigo = lerCodigo(this);

      this.innerHTML = `
        <div class="codigo">
          <div class="codigo__barra">
            <span class="codigo__lang">${nomes[linguagem] || linguagem}</span>
            <button type="button" class="codigo__botao">copiar</button>
          </div>
          <pre><code>${realcar(codigo, linguagem)}</code></pre>
        </div>
      `;

      const botao = this.querySelector('button');
      botao.addEventListener('click', () => copiar(codigo, botao));
    }
  }

  let totalDemos = 0;

  window.addEventListener('message', (evento) => {
    const dados = evento.data;

    if (!dados || typeof dados.demo !== 'number') {
      return;
    }

    const demo = document.querySelector(`code-demo[data-id="${dados.demo}"]`);

    if (demo) {
      demo.escrever(dados.tipo, dados.texto);
    }
  });

  class CodeDemo extends HTMLElement {
    connectedCallback() {
      totalDemos++;
      this.dataset.id = totalDemos;
      this.codigos = {};

      this.querySelectorAll('script[data-lang]').forEach((fonte) => {
        this.codigos[fonte.dataset.lang] = limparRecuo(fonte.textContent);
      });

      const linguagens = Object.keys(this.codigos);
      const altura = this.getAttribute('altura') || 160;

      const abas = linguagens
        .map((lang, i) => `<button type="button" class="aba${i === 0 ? ' ativa' : ''}" data-lang="${lang}">${nomes[lang]}</button>`)
        .join('');

      const paineis = linguagens
        .map((lang, i) => `<pre data-lang="${lang}"${i === 0 ? '' : ' hidden'}><code>${realcar(this.codigos[lang], lang)}</code></pre>`)
        .join('');

      const temConsole = this.hasAttribute('console');
      const temTela = 'html' in this.codigos || !temConsole;
      const botaoRodar = '<button type="button" class="demo__rodar" data-acao="rodar">rodar de novo</button>';

      const tela = temTela
        ? `<p class="demo__rotulo">resultado ${botaoRodar}</p>`
        : '';

      const console = temConsole
        ? `<p class="demo__rotulo">console ${temTela ? '' : botaoRodar}</p><ol class="demo__console"></ol>`
        : '';

      this.innerHTML = `
        <div class="demo">
          <div class="codigo">
            <div class="codigo__barra">
              ${abas}
              <button type="button" class="codigo__botao" data-acao="copiar">copiar</button>
            </div>
            ${paineis}
          </div>
          ${tela}
          <iframe name="${this.dataset.id}" title="Resultado do exemplo" style="height: ${altura}px"${temTela ? '' : ' hidden'}></iframe>
          ${console}
        </div>
      `;

      this.querySelectorAll('.aba').forEach((aba) => {
        aba.addEventListener('click', () => this.mostrar(aba.dataset.lang));
      });

      const botaoCopiar = this.querySelector('[data-acao="copiar"]');

      botaoCopiar.addEventListener('click', () => {
        const ativa = this.querySelector('.aba.ativa').dataset.lang;
        copiar(this.codigos[ativa], botaoCopiar);
      });

      this.querySelector('[data-acao="rodar"]').addEventListener('click', () => this.rodar());

      this.rodar();
    }

    mostrar(linguagem) {
      this.querySelectorAll('.aba').forEach((aba) => {
        aba.classList.toggle('ativa', aba.dataset.lang === linguagem);
      });

      this.querySelectorAll('pre').forEach((painel) => {
        painel.hidden = painel.dataset.lang !== linguagem;
      });
    }

    escrever(tipo, texto) {
      const lista = this.querySelector('.demo__console');

      if (!lista) {
        return;
      }

      const linha = document.createElement('li');
      linha.className = tipo;
      linha.textContent = texto;
      lista.appendChild(linha);
    }

    rodar() {
      const lista = this.querySelector('.demo__console');

      if (lista) {
        lista.innerHTML = '';
      }

      const css = this.codigos.css || '';
      const html = this.codigos.html || '';
      const js = (this.codigos.js || '').replace(/<\/script/gi, '<\\/script');

      this.querySelector('iframe').srcdoc = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <link rel="stylesheet" href="${link('assets/css/demo.css')}">
          <style>${css}</style>
          <script src="${link('assets/js/console-demo.js')}"><\/script>
        </head>
        <body>
          ${html}
          <script>${js}\n<\/script>
        </body>
        </html>
      `;
    }
  }

  class DocCard extends HTMLElement {
    connectedCallback() {
      const aula = buscarAula(this.getAttribute('numero'));
      const pagina = link('aulas/' + aula.arquivo);

      this.style.setProperty('--cor', aula.cor);

      this.innerHTML = `
        <article class="card">
          <p class="card__num">${aula.numero}</p>
          <h3 class="card__titulo">
            <a href="${pagina}">${escapar(aula.titulo)}</a>
          </h3>
          <p class="card__resumo">${escapar(aula.resumo)}</p>
          <p class="card__links">
            <a href="${pagina}">ler a aula</a>
            <a href="${pagina}#resumo">resumo</a>
          </p>
        </article>
      `;
    }
  }

  class ListaAulas extends HTMLElement {
    connectedCallback() {
      const cards = aulas
        .map((aula) => `<doc-card numero="${aula.numero}"></doc-card>`)
        .join('');

      this.innerHTML = `<div class="cards">${cards}</div>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
  customElements.define('aula-titulo', AulaTitulo);
  customElements.define('aula-indice', AulaIndice);
  customElements.define('aula-nav', AulaNav);
  customElements.define('code-block', CodeBlock);
  customElements.define('code-demo', CodeDemo);
  customElements.define('doc-card', DocCard);
  customElements.define('lista-aulas', ListaAulas);
})();
