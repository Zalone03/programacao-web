window.PPI = window.PPI || {};

window.PPI.escapar = function (texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
};

window.PPI.limparRecuo = function (texto) {
  const linhas = texto.replace(/\t/g, '  ').split('\n');

  while (linhas.length && !linhas[0].trim()) {
    linhas.shift();
  }

  while (linhas.length && !linhas[linhas.length - 1].trim()) {
    linhas.pop();
  }

  const recuos = linhas
    .filter((linha) => linha.trim())
    .map((linha) => linha.match(/^ */)[0].length);

  const menor = Math.min(...recuos);

  return linhas.map((linha) => linha.slice(menor)).join('\n');
};

window.PPI.realcar = (function () {
  const escapar = window.PPI.escapar;

  const regras = {
    js: [
      ['com', /\/\/[^\n]*/],
      ['str', /`[^`]*`|"[^"\n]*"|'[^'\n]*'/],
      ['pal', /\b(?:const|let|var|function|return|if|else|for|while|switch|case|break|default|new|async|await|try|catch|typeof|of|in|null|undefined|true|false)\b/],
      ['num', /\b\d+(?:\.\d+)?\b/],
      ['fun', /[A-Za-z_$][\w$]*(?=\()/]
    ],

    css: [
      ['str', /"[^"\n]*"|'[^'\n]*'/],
      ['pal', /@[\w-]+/],
      ['prop', /[\w-]+(?=\s*:[^{;\n]*(?:;|\}|$))/],
      ['sel', /[^{};\s][^{};]*?(?=\s*\{)/],
      ['num', /-?\b\d*\.?\d+(?:px|rem|em|vh|vw|%|fr|s|ms|deg)?\b/]
    ],

    http: [
      ['pal', /^(?:GET|POST|PUT|PATCH|DELETE)\b/m],
      ['prop', /^[A-Za-z-]+(?=:)/m],
      ['num', /\b[1-5]\d\d\b/]
    ]
  };

  regras.json = regras.js;

  function pintar(texto, lista) {
    const juntas = lista.map(([, regra]) => `(${regra.source})`).join('|');
    const busca = new RegExp(juntas, 'gm');

    let saida = '';
    let ultimo = 0;
    let achado;

    while ((achado = busca.exec(texto))) {
      const grupo = achado.slice(1).findIndex((parte) => parte !== undefined);
      const classe = lista[grupo][0];

      saida += escapar(texto.slice(ultimo, achado.index));
      saida += `<span class="c-${classe}">${escapar(achado[0])}</span>`;

      ultimo = busca.lastIndex;
    }

    return saida + escapar(texto.slice(ultimo));
  }

  function pintarTag(tag) {
    if (tag.startsWith('<!')) {
      return `<span class="c-com">${escapar(tag)}</span>`;
    }

    return escapar(tag)
      .replace(/^(&lt;\/?)([\w-]+)/, '$1<span class="c-tag">$2</span>')
      .replace(/ ([\w-]+)=(&quot;.*?&quot;)/g, ' <span class="c-prop">$1</span>=<span class="c-str">$2</span>');
  }

  function pintarHtml(texto) {
    const tags = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/?[a-z][\w-]*(?:"[^"]*"|[^">])*>/gi;

    let saida = '';
    let ultimo = 0;
    let achado;

    while ((achado = tags.exec(texto))) {
      saida += escapar(texto.slice(ultimo, achado.index));
      saida += pintarTag(achado[0]);
      ultimo = tags.lastIndex;

      const bloco = achado[0].match(/^<(style|script)>/i);

      if (bloco) {
        const nome = bloco[1].toLowerCase();
        const fim = texto.indexOf(`</${nome}`, ultimo);

        saida += pintar(texto.slice(ultimo, fim), nome === 'style' ? regras.css : regras.js);
        ultimo = fim;
        tags.lastIndex = fim;
      }
    }

    return saida + escapar(texto.slice(ultimo));
  }

  return function (texto, linguagem) {
    if (linguagem === 'html') {
      return pintarHtml(texto);
    }

    if (regras[linguagem]) {
      return pintar(texto, regras[linguagem]);
    }

    return escapar(texto);
  };
})();
