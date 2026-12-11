(() => {
  'use strict';

  const notice = document.getElementById('aviso-armazenamento');
  const acknowledgment = document.getElementById('entendi-armazenamento');
  if (!notice || !acknowledgment) return;

  const storageKey = 'csr.aviso-armazenamento.v1';
  const acknowledgmentValue = 'entendido';

  try {
    if (window.localStorage.getItem(storageKey) === acknowledgmentValue) return;
  } catch {
    // O aviso pode ser exibido mesmo quando o navegador bloqueia o armazenamento.
  }

  notice.hidden = false;
  acknowledgment.addEventListener('click', () => {
    try {
      window.localStorage.setItem(storageKey, acknowledgmentValue);
    } catch {
      // Nesta visita, o usuário ainda pode fechar o aviso.
    }
    notice.hidden = true;
  });
})();
