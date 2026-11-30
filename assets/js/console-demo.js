(function () {
  const id = Number(window.name);

  function formatar(valor, dentro) {
    if (typeof valor === 'string') {
      return dentro ? `"${valor}"` : valor;
    }

    if (valor === undefined || valor === null) {
      return String(valor);
    }

    if (typeof valor === 'function') {
      return `function ${valor.name}()`;
    }

    if (valor instanceof Error) {
      return `${valor.name}: ${valor.message}`;
    }

    if (Array.isArray(valor)) {
      return `[${valor.map((item) => formatar(item, true)).join(', ')}]`;
    }

    if (typeof valor === 'object') {
      const pares = Object.keys(valor).map((chave) => `${chave}: ${formatar(valor[chave], true)}`);
      return `{ ${pares.join(', ')} }`;
    }

    return String(valor);
  }

  function enviar(tipo, valores) {
    const texto = Array.from(valores).map((valor) => formatar(valor)).join(' ');
    parent.postMessage({ demo: id, tipo, texto }, '*');
  }

  ['log', 'info', 'warn', 'error'].forEach((tipo) => {
    const original = console[tipo];

    console[tipo] = function (...valores) {
      enviar(tipo, valores);
      original.apply(console, valores);
    };
  });

  window.addEventListener('error', (evento) => {
    enviar('error', [evento.message]);
  });

  window.addEventListener('unhandledrejection', (evento) => {
    enviar('error', [evento.reason]);
  });
})();
