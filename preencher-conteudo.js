(() => {
  const conteudo = window.CSR_CONTEUDO;
  if (!conteudo) return;

  const documento = document.querySelector('[data-documento]');
  if (documento) {
    const pagina = conteudo.documentos[documento.dataset.documento];
    document.title = `${pagina.titulo} — ${conteudo.documentos.assinatura}`;
    documento.querySelector('h1').textContent = pagina.titulo;
    // O corpo usa o HTML editável da seção Documentos, no próprio arquivo do site.
    documento.querySelector('[data-corpo-documento]').innerHTML = pagina.html;
  }

  const atributos = {
    'data-texto': 'textContent',
    'data-url': 'href',
    'data-rotulo': 'aria-label',
    'data-descricao': 'content',
    'data-foto': 'src',
    'data-alt': 'alt',
  };

  for (const [campo, atributo] of Object.entries(atributos)) {
    for (const elemento of document.querySelectorAll(`[${campo}]`)) {
      const caminho = elemento.getAttribute(campo);
      const valor = caminho.split('.').reduce((atual, chave) => atual?.[chave], conteudo);
      if (typeof valor !== 'string') continue;
      if (atributo === 'textContent') elemento.textContent = valor;
      else elemento.setAttribute(atributo, valor);
      if (elemento.hasAttribute('data-opcional')) elemento.hidden = !valor.trim();
    }
  }

  const botaoWhatsApp = document.getElementById('whatsapp-contact');
  if (botaoWhatsApp) {
    const { mensagem } = conteudo.contato.whatsapp;
    const url = new URL(botaoWhatsApp.href);
    if (mensagem) url.searchParams.set('text', mensagem);
    botaoWhatsApp.href = url.href;
  }
})();
