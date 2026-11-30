# Programação para Internet I · caderno de aulas

Resumos e documentação das aulas de Programação para Internet I (ADS · IFSC · 2026-1, prof. Romulo Beninca).

Cada aula tem explicação em português simples, exemplos que rodam na própria página e um resumo no final.

**Site:** https://zalone03.github.io/programacao-web/

## Aulas

| Nº | Aula | Arquivo |
| -- | ---- | ------- |
| 1 | Fundamentos da Web | `aulas/1-fundamentos-web.html` |
| 2 | HTML | `aulas/2-html.html` |
| 3 | Formulários | `aulas/3-formularios.html` |
| 4 | CSS: seletores e box model | `aulas/4-css-basico.html` |
| 5 | Display e Positions | `aulas/5-display-positions.html` |
| 6 | Flexbox | `aulas/6-flexbox.html` |
| 7 | Grid | `aulas/7-grid.html` |
| 8 | Transitions e animações | `aulas/8-animacoes.html` |
| 9 | JavaScript: fundamentos | `aulas/9-js-fundamentos.html` |
| 10 | JavaScript: funções, DOM e eventos | `aulas/10-js-dom-eventos.html` |
| 11 | LocalStorage e IndexedDB | `aulas/11-armazenamento.html` |
| 12 | Fetch, Async e Await | `aulas/12-fetch-async.html` |

## Pastas

```
programacao-web/
├── index.html              painel com todas as aulas
├── index.css
├── assets/
│   ├── css/
│   │   ├── base.css        estilo comum das páginas
│   │   └── demo.css        estilo base dos exemplos ao vivo
│   └── js/
│       ├── aulas.js        lista de aulas (título, resumo, cor)
│       ├── realce.js       cores do código
│       ├── componentes.js  componentes das páginas
│       └── console-demo.js mostra o console.log dos exemplos
├── aulas/
│   ├── 1-fundamentos-web.html
│   ├── 1-fundamentos-web.css
│   └── ...                 uma página e um css por aula
└── praticas/               arquivos antigos das primeiras aulas
```

## Componentes

As páginas usam alguns componentes feitos com JavaScript puro (`customElements`):

| Componente | O que faz |
| ---------- | --------- |
| `<site-header>` | topo do site |
| `<site-footer>` | rodapé |
| `<aula-titulo numero="1">` | título, número e resumo da aula |
| `<aula-indice>` | lista das seções da página |
| `<aula-nav numero="1">` | links para a aula anterior e a próxima |
| `<code-block lang="css">` | bloco de código com botão de copiar |
| `<code-demo>` | exemplo ao vivo com abas HTML, CSS e JS |
| `<doc-card numero="1">` | card de uma aula no painel |
| `<lista-aulas>` | todos os cards do painel |

## Branches

Cada aula tem a sua branch, e a `main` junta tudo:

```
main
├── aula-01-fundamentos-web
├── aula-02-html
├── aula-03-formularios
├── aula-04-css-basico
├── aula-05-display-positions
├── aula-06-flexbox
├── aula-07-grid
├── aula-08-animacoes
├── aula-09-js-fundamentos
├── aula-10-js-dom-eventos
├── aula-11-armazenamento
└── aula-12-fetch-async
```

## Como abrir

Basta abrir o `index.html` no navegador. Não precisa instalar nada.

Os exemplos de `fetch` e `IndexedDB` funcionam melhor com um servidor local (Live Server do VS Code ou `python -m http.server`) ou direto pelo GitHub Pages.
