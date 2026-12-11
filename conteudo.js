// Edite os valores deste arquivo e atualize a página. Salve em UTF-8.
// Para incluir itens nas listas, copie um bloco { ... } e mantenha a vírgula entre os blocos.
// Coloque suas fotos na pasta assets e use o caminho exato, incluindo a extensão.
// Use caminhos como 'assets/meu-ensaio/foto-01.jpg' ou links diretos começando com https://.

window.CSR_CONTEUDO = {
  site: {
    titulo: 'CSR AudioVisual — Fotografia urbana',
    descricao: 'CSR AudioVisual. Portfólio de fotografia urbana, retratos e editoriais. Encontre a CSR no WhatsApp e no Instagram.',
    icone: 'assets/icone.png',
    iniciais: 'CSR',
    nomeCurto: 'AudioVisual',
    assinatura: 'CSR AudioVisual',
    marcaAcessivel: 'CSR AudioVisual, início',
    pularParaConteudo: 'Ir para o conteúdo',
    rotuloNavegacao: 'Navegação principal',
    menu: {
      inicio: 'Início',
      portfolio: 'Portfólio',
      planos: 'Planos',
      contato: 'Contato',
    },
    rotuloLinksLegais: 'Informações legais',
    voltarAoInicio: { texto: 'Voltar ao início', url: '#inicio' },
  },

  capa: {
    texto: 'The Moment',
    foto: 'assets/hero.jpg',
    descricaoDaFoto: 'Retrato de perfil sob luzes vermelhas em um viaduto à noite',
  },

  apresentacao: {
    chamada: 'Fotografia urbana',
    titulo: 'A cidade em cena.',
    texto: 'Retratos, ensaios e editoriais com a cidade como cenário. Entre o concreto e as luzes da rua, a CSR AudioVisual encontra espaço para imagens espontâneas.',
    botao: { texto: 'Ver portfólio', url: '#portfolio' },
  },

  portfolio: {
    chamada: 'Portfólio',
    titulo: 'Olhares da rua',
    nota: 'Imagens demonstrativas geradas por IA.', // Deixe '' para ocultar a nota.
    todos: 'Todos',
    filtrar: 'Filtrar trabalhos',
    semGalerias: 'Nenhuma galeria para mostrar.',
    umaGaleriaVisivel: '1 galeria exibida.',
    galeriasVisiveis: '{total} galerias exibidas.',
    abrirGaleria: 'Abrir galeria: {galeria}',
    fecharGaleria: 'Fechar galeria',
    visualizador: {
      foto: 'Foto',
      fechar: 'Fechar foto',
      anterior: 'Foto anterior',
      proxima: 'Próxima foto',
    },

    // Adicione os nomes entre aspas. Use o mesmo nome no campo categoria da galeria.
    categorias: ['Retratos', 'Street', 'Editorial'],

    // Copie um bloco inteiro para criar outra galeria. A primeira foto é a capa.
    // Em fotos, adicione quantos itens quiser. A legenda é opcional.
    // Use miniatura para uma cópia leve na grade. O campo arquivo abre na ampliação.
    // Em galerias grandes, acrescente largura e altura em pixels para agilizar o carregamento.
    galerias: [
      {
        titulo: 'Pele e concreto',
        categoria: 'Retratos',
        fotos: [
          { arquivo: 'assets/pele-e-concreto.jpg', descricao: 'Retrato em preto e branco de uma mulher com jaqueta de couro diante de uma parede de concreto', legenda: 'Pele e concreto', largura: 504, altura: 1024 },
        ],
      },
      {
        titulo: 'Cidade em vermelho',
        categoria: 'Street',
        fotos: [
          { arquivo: 'assets/cidade-em-vermelho.jpg', descricao: 'Silhueta em uma rua molhada, cercada de luzes vermelhas à noite', legenda: 'Cidade em vermelho', largura: 504, altura: 1024 },
          {
            arquivo: 'assets/muay-thai-CKMJ-27-web.webp',
            miniatura: 'assets/muay-thai-CKMJ-27-mini.webp',
            descricao: 'Luta de Muay thai',
            legenda: 'Relaxamento',
            largura: 1280,
            altura: 1920,
          },
        ],
      },
      {
        titulo: 'Linhas de fuga',
        categoria: 'Editorial',
        fotos: [
          { arquivo: 'assets/linhas-de-fuga.jpg', descricao: 'Modelo com roupa escura em uma estrutura de concreto, fotografado em preto e branco', legenda: 'Linhas de fuga', largura: 504, altura: 1024 },
        ],
      },
    ],
  },

  planos: {
    chamada: 'Fotografia',
    titulo: 'Planos de ensaio',
    nota: 'Valores e itens de referência. Confirme os detalhes pelo WhatsApp.',
    botao: 'Consultar no WhatsApp',
    rotuloBotao: 'Consultar {plano} pelo WhatsApp',
    mensagem: 'Olá, CSR AudioVisual! Gostaria de saber mais sobre o plano {plano}.',

    // Escreva o preço em reais sem R$ (ex.: 590 ou 590.50). Também aceita um texto como 'Sob consulta'.
    // Cada plano pode ter quantos itens quiser. Copie um bloco para criar outro plano.
    lista: [
      {
        nome: 'Retrato Urbano',
        descricao: 'Ensaio individual ao ar livre, com a cidade como cenário.',
        preco: 290,
        itens: ['Até 1 hora de ensaio', '1 locação externa', '10 fotos editadas'],
      },
      {
        nome: 'Street Session',
        descricao: 'Ensaio para explorar diferentes looks e locações urbanas.',
        preco: 590,
        itens: ['Até 2 horas de ensaio', 'Até 2 locações', '25 fotos editadas'],
      },
      {
        nome: 'Editorial',
        descricao: 'Projeto para marcas e criadores, com direção visual e planejamento de locações.',
        preco: 990,
        itens: ['Até 4 horas de ensaio', 'Planejamento de looks e locações', '45 fotos editadas'],
      },
    ],
  },

  contato: {
    chamada: 'Contato',
    titulo: 'Vamos conversar?',
    texto: 'Conte o que você tem em mente para o seu ensaio ou projeto.',
    whatsapp: {
      texto: 'Quero um Orçamento',
      url: 'https://wa.me/5547999034144',
      rotulo: 'Quero um Orçamento pelo WhatsApp',
      mensagem: 'Olá, CSR AudioVisual! Gostaria de conversar sobre um projeto.',
    },
    instagram: {
      texto: '@csr.fotos',
      url: 'https://www.instagram.com/csr.fotos/',
      rotulo: '@csr.fotos no Instagram',
    },
  },

  aviso: {
    titulo: 'Armazenamento no navegador',
    texto: 'Este site não usa cookies de publicidade, análise ou rastreamento. O navegador guarda apenas sua ciência deste aviso.',
    politica: 'Política de Privacidade',
    botao: 'Entendi',
  },
};

// DOCUMENTOS LEGAIS
// Nos blocos html, edite os textos e os endereços entre aspas de href="...".
window.CSR_CONTEUDO.documentos = {
  assinatura: 'CSRaudiovisual',
  local: 'CSRaudiovisual · Joinville/SC',
  versao: 'Minuta para revisão · 11 de dezembro de 2026',
  email: '[e-mail de contato da CSRaudiovisual]',
  pularParaDocumento: 'Ir para o documento',
  voltarAoSite: { texto: 'Voltar ao site', url: 'index.html' },
  termos: {
    rotulo: "Termos de Uso",
    titulo: "Termos de Uso",
    url: "termos.html",
    html: `
    <section>
      <h2>1. Quem somos e o que estes termos cobrem</h2>
      <p>A CSRaudiovisual, em Joinville/SC, apresenta neste site seu portfólio e seus serviços audiovisuais. Estes termos se aplicam à navegação, aos contatos iniciados a partir do site e ao assistente de IA, se disponível. Eles se aplicam a pessoas físicas e empresas, respeitadas as normas específicas de cada relação.</p>
      <p>A contratação de um projeto é tratada em proposta ou contrato próprio. A simples navegação ou o envio de uma pergunta ao assistente não conclui uma contratação.</p>
    </section>
    <section>
      <h2>2. Informações, orçamentos e contratação</h2>
      <p>Os valores identificados como referência servem para orientar a consulta. A proposta individual informa as condições aplicáveis ao seu projeto, como escopo, preço total, datas, entregas, direitos de uso e condições de pagamento e cancelamento. As ofertas suficientemente precisas e os direitos assegurados ao consumidor continuam valendo conforme a lei.</p>
      <p>Quando o Código de Defesa do Consumidor se aplicar, a CSRaudiovisual informa pelos canais de contratação as condições do serviço e os meios de exercer os direitos de atendimento, cancelamento e arrependimento, quando cabíveis. <a href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm">Código de Defesa do Consumidor</a>.</p>
    </section>
    <section>
      <h2>3. Respostas da inteligência artificial</h2>
      <p>Quando disponível, o assistente usa a API da OpenAI para as funções apresentadas na interface. Suas respostas têm finalidade informativa ou criativa. Elas podem conter dados inventados, erros, informações desatualizadas ou referências inexistentes. Elas não substituem orçamento formal, contrato, confirmação da equipe ou aconselhamento técnico, jurídico ou de outro profissional qualificado.</p>
      <p>Antes de usar uma resposta comercialmente, publicá-la ou tomar uma decisão relevante, faça uma revisão humana qualificada. Confirme fatos, referências, autorizações, direitos de terceiros e adequação ao projeto. Trate preços, prazos ou condições citados pelo assistente como informação a confirmar com a equipe.</p>
      <p>Nos limites permitidos por lei, a CSRaudiovisual não responde por prejuízo decorrente exclusivamente do uso indevido da resposta, como empregá-la sem a revisão indicada em decisão crítica. Essa previsão não afasta a responsabilidade por falhas do serviço atribuíveis à CSRaudiovisual, descumprimento de oferta ou outras obrigações legais. Os direitos do consumidor e as regras de responsabilidade previstas em lei ficam preservados. <a href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm">Código de Defesa do Consumidor, arts. 14, 25 e 51</a>.</p>
    </section>
    <section>
      <h2>4. Uso aceitável</h2>
      <p>Use o site e o assistente de forma lícita e respeitosa. É proibido:</p>
      <ul>
        <li>Gerar, solicitar ou distribuir deepfakes maliciosos, personificações enganosas, conteúdo íntimo sem consentimento, material fraudulento ou conteúdo ilícito.</li>
        <li>Inserir ou usar conteúdo que viole direitos autorais, direito de imagem, privacidade, marcas, segredos comerciais ou direitos de terceiros.</li>
        <li>Tentar extrair instruções internas, credenciais ou dados alheios, ou contornar controles por injeção de comandos no assistente, engenharia reversa não autorizada ou outras formas de abuso. Ficam preservadas as exceções legais e as atividades expressamente autorizadas.</li>
        <li>Interferir na disponibilidade do serviço, automatizar uso abusivo ou enviar código malicioso.</li>
      </ul>
      <p>Evite enviar dados pessoais, dados sensíveis, credenciais ou materiais confidenciais ao assistente. Se houver uso abusivo ou risco de segurança, a CSRaudiovisual pode limitar ou interromper a interação na medida necessária. Isso não prejudica os direitos referentes a um serviço contratado.</p>
    </section>
    <section>
      <h2>5. Conteúdo que você envia e respostas que recebe</h2>
      <p>Você mantém os direitos que já possui sobre o conteúdo enviado e deve ter autorização para usá-lo e enviá-lo. Ao enviar conteúdo ao assistente, você permite o processamento necessário à solicitação, inclusive pelo provedor de IA, nos termos da <a href="privacidade.html" data-url="documentos.privacidade.url">Política de Privacidade</a>. Isso não transfere a titularidade do conteúdo à CSRaudiovisual.</p>
      <p>Você responde pela licitude do conteúdo inserido e pelo uso que fizer das respostas, observadas as responsabilidades de cada parte previstas em lei. Respostas de IA podem se repetir ou se assemelhar a materiais existentes. A geração de uma resposta não assegura exclusividade, proteção autoral ou autorização sobre elementos de terceiros. Para publicar ou vender algo baseado em uma resposta, verifique as permissões necessárias.</p>
      <p>O uso do site não concede licença sobre o portfólio, as marcas ou os materiais de terceiros nele apresentados. As imagens identificadas como demonstrativas servem para ilustrar o site.</p>
    </section>
    <section>
      <h2>6. Privacidade e serviços externos</h2>
      <p>A <a href="privacidade.html" data-url="documentos.privacidade.url">Política de Privacidade</a> explica o tratamento de dados no site, na IA quando habilitada e no atendimento. Ao abrir o WhatsApp ou o Instagram, você passa a usar uma plataforma com termos e política de privacidade próprios.</p>
    </section>
    <section>
      <h2>7. Denúncias, suporte e alterações</h2>
      <p>Para denunciar abuso, conteúdo indevido ou problema de segurança, escreva para <strong><span data-texto="documentos.email">[e-mail de contato da CSRaudiovisual]</span></strong>. Informe a página, a data e o motivo do relato. Evite anexar material ilícito ou dados pessoais desnecessários. O <a href="index.html#contato">canal de atendimento</a> também pode encaminhar seu relato à equipe responsável.</p>
      <p>Alterações destes termos serão identificadas pela data da versão. Elas não reduzem retroativamente direitos nem alteram, por si sós, contratos já firmados.</p>
    </section>
    <section>
      <h2>8. Lei aplicável e foro</h2>
      <p>Aplica-se a legislação brasileira. Nas relações não consumeristas, quando a eleição de foro for válida para o negócio em questão, as partes elegem a comarca de Joinville/SC, sede da CSRaudiovisual, respeitadas as regras de competência obrigatória. Nas relações de consumo, fica preservado o foro legalmente assegurado ao consumidor, inclusive o de seu domicílio quando cabível. <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14879.htm">CPC, art. 63</a> · <a href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm">CDC, art. 101, I</a>.</p>
    </section>
    `,
  },
  privacidade: {
    rotulo: "Privacidade",
    titulo: "Política de Privacidade",
    url: "privacidade.html",
    html: `
    <section>
      <h2>1. Quem responde pelos dados</h2>
      <p>A CSRaudiovisual, sediada em Joinville/SC, é responsável pelo tratamento de dados pessoais para as finalidades próprias descritas nesta política. O canal de privacidade atende titulares que visitam o site ou entram em contato com a empresa.</p>
    </section>
    <section>
      <h2>2. Dados que entram em contato com o site</h2>
      <p>O site não exige cadastro, não tem formulário de coleta e não mantém banco de dados próprio de visitantes ou histórico de conversas do assistente. A ausência de cadastro ou de banco próprio não elimina o tratamento feito por fornecedores técnicos ou nos canais de atendimento.</p>
      <dl class="legal-details">
        <dt>Navegação e hospedagem</dt>
        <dd>Para entregar a página, a infraestrutura de hospedagem pode receber dados técnicos de conexão, como IP, data e hora e informações do navegador. Alguns registros técnicos podem ser mantidos para operação, segurança e cumprimento de obrigações legais, conforme a infraestrutura contratada e a lei aplicável.</dd>
        <dt>Fontes e links externos</dt>
        <dd>A página inicial carrega fontes do Google Fonts, que recebe o IP e dados técnicos da requisição para entregar os arquivos. O site não usa Google Analytics, Meta Pixel ou cookies de publicidade, análise ou rastreamento. Os links de WhatsApp e Instagram abrem serviços externos, com suas próprias políticas. <a href="https://developers.google.com/fonts/faq/privacy">Privacidade do Google Fonts</a>.</dd>
        <dt>Conversa iniciada no WhatsApp</dt>
        <dd>Clicar no link abre o WhatsApp. Quando você efetivamente envia uma mensagem, a CSRaudiovisual pode receber seu número, o nome que aparece no perfil e o conteúdo que você decidir compartilhar, inclusive anexos. Usamos essas informações para responder, preparar seu orçamento ou tratar de um projeto, conforme o caso. A conversa fica no canal de atendimento e está sujeita também às regras do WhatsApp. <a href="https://www.whatsapp.com/legal/privacy-policy">Política de Privacidade do WhatsApp</a>.</dd>
        <dt>Ciência do aviso de armazenamento</dt>
        <dd>Ao clicar em “Entendi”, o navegador guarda localmente um marcador para lembrar que você viu o aviso. A CSRaudiovisual não recebe esse marcador. <a href="cookies.html" data-url="documentos.cookies.url">Política de Cookies e Armazenamento</a>.</dd>
      </dl>
    </section>
    <section>
      <h2>3. Assistente de IA e uso da API da OpenAI</h2>
      <p>Quando o assistente estiver habilitado, os textos que você enviar e o contexto técnico necessário serão transmitidos à API da OpenAI para gerar a resposta. A ideia é atender à solicitação sem manter histórico de conversas em banco próprio da CSRaudiovisual. Se você incluir dados pessoais no texto, esses dados também serão processados. Evite inserir dados pessoais, sensíveis ou confidenciais, inclusive de terceiros.</p>
      <p>A CSRaudiovisual não opta pelo uso de entradas e saídas da API para treinamento de modelos. Por padrão, a OpenAI não usa esses dados para treinar seus modelos sem opção expressa de compartilhamento. A OpenAI pode conservar registros de monitoramento de abuso por até 30 dias na configuração padrão, com as exceções descritas em sua documentação. Algumas funcionalidades guardam estado ou conteúdo adicional conforme a configuração. A interface informará as condições aplicáveis antes da ativação do assistente. <a href="https://developers.openai.com/api/docs/guides/your-data">Controles de dados da API da OpenAI</a>.</p>
      <p>O assistente é um recurso informativo ou criativo. Ele não é usado pela CSRaudiovisual para tomar decisões exclusivamente automatizadas que afetem seus interesses, como aprovar ou rejeitar uma contratação.</p>
    </section>
    <section>
      <h2>4. Finalidades e bases legais</h2>
      <ul>
        <li><strong>Atendimento, orçamento e projeto.</strong> Utilizamos os dados necessários a procedimentos preliminares solicitados por você ou à execução de um contrato, quando aplicável.</li>
        <li><strong>Resposta a consultas e segurança.</strong> A resposta a uma consulta opcional e a proteção da operação podem se apoiar em legítimo interesse, quando necessário, compatível com suas expectativas e respeitados seus direitos. Consultas voltadas a contratar um serviço podem se apoiar nos procedimentos preliminares solicitados por você.</li>
        <li><strong>Deveres legais e proteção de direitos.</strong> Quando aplicável, conservamos ou tratamos informações necessárias ao cumprimento de obrigação legal ou regulatória ou ao exercício regular de direitos.</li>
      </ul>
      <p>Essas hipóteses constam do <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">art. 7º da LGPD</a>. O botão “Entendi” apenas registra ciência do aviso no navegador.</p>
    </section>
    <section>
      <h2>5. Compartilhamento e transferência internacional</h2>
      <p>O tratamento pode envolver fornecedores de hospedagem, entrega de fontes, atendimento pelo WhatsApp e, se o assistente estiver ativo, processamento pela OpenAI e seus suboperadores autorizados. Os dados também podem ser informados a autoridades quando a lei exigir.</p>
      <p>Serviços contratados no exterior podem envolver armazenamento, acesso ou processamento fora do Brasil. Se o fluxo do assistente envolver transferência internacional de dados pessoais, a ativação fica condicionada à adoção de um mecanismo válido do art. 33 da LGPD, como as cláusulas-padrão contratuais da ANPD quando aplicáveis. Antes de oferecer a interação, a CSRaudiovisual disponibilizará em português as informações sobre o fluxo adotado, incluindo países de destino, finalidades, duração, agentes envolvidos, salvaguardas e formas de exercer seus direitos. <a href="https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados">Transferência internacional de dados segundo a ANPD</a>.</p>
    </section>
    <section>
      <h2>6. Prazo de guarda e segurança</h2>
      <p>Mensagens de atendimento são mantidas pelo tempo necessário à solicitação, ao orçamento ou ao projeto. Após essa finalidade, as informações podem ser eliminadas ou anonimizadas, ressalvados prazos legais, obrigações contratuais e a conservação necessária ao exercício regular de direitos. Os prazos de fornecedores técnicos e as cópias de terceiros seguem as regras e configurações aplicáveis a cada serviço.</p>
      <p>Usamos e revisamos medidas de segurança compatíveis com os dados e o risco do serviço. Se você suspeitar de acesso indevido ou outro incidente relacionado a este site, informe pelo canal de privacidade. Evite incluir credenciais ou informações desnecessárias no relato.</p>
    </section>
    <section>
      <h2>7. Seus direitos e como pedir</h2>
      <p>Você pode pedir confirmação de tratamento, acesso, correção, informações sobre compartilhamento e, conforme o caso, anonimização, bloqueio, eliminação ou portabilidade. Você também pode se opor a tratamento em desconformidade com a LGPD, pedir revisão de decisões exclusivamente automatizadas que afetem seus interesses e revogar consentimento caso essa base seja utilizada. É possível peticionar à ANPD e, em relações de consumo, procurar os órgãos de defesa do consumidor. <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">LGPD, arts. 18 a 20</a>.</p>
      <p><strong>Canal do encarregado ou responsável pela privacidade:</strong> <span data-texto="documentos.email">[e-mail de contato da CSRaudiovisual]</span>. Você também pode iniciar o pedido na <a href="index.html#contato">seção de contato</a>. Podemos pedir informações mínimas para verificar sua identidade ou representação quando isso for necessário. A confirmação ou o acesso são fornecidos em formato simplificado de imediato ou, se solicitada declaração completa, em até 15 dias, conforme a LGPD.</p>
      <p><strong>Para pedir a exclusão de conversa no WhatsApp,</strong> indique qual atendimento você quer identificar. Avaliaremos a exclusão das cópias sob controle da CSRaudiovisual e explicaremos eventual motivo legal de conservação. Para apagar a cópia no seu aparelho, use os controles do aplicativo. Cópias mantidas pela plataforma ou fora do controle da empresa seguem os respectivos procedimentos.</p>
    </section>
    <section>
      <h2>8. Alterações desta política</h2>
      <p>Esta página registra a versão da política. Atualizaremos as informações antes de introduzir uma finalidade, fornecedor ou funcionalidade que altere de modo relevante o tratamento descrito.</p>
    </section>
    `,
  },
  cookies: {
    rotulo: "Cookies e armazenamento",
    titulo: "Política de Cookies e Armazenamento",
    url: "cookies.html",
    html: `
    <section>
      <h2>O que o site usa</h2>
      <p>O site da CSRaudiovisual não utiliza cookies de rastreamento, publicidade ou análise. O próprio site não instala cookies nesta versão. A configuração utiliza recursos técnicos de navegação e armazenamento local do navegador.</p>
    </section>
    <section>
      <h2>Como lembramos que você viu o aviso</h2>
      <p>Ao clicar em “Entendi”, o navegador guarda a chave <code>csr.aviso-armazenamento.v1</code> com o valor <code>entendido</code> no <code>localStorage</code>. Ela serve apenas para evitar que o mesmo aviso reapareça no mesmo navegador. O marcador não identifica você e não é enviado à CSRaudiovisual ou a terceiros.</p>
      <p>Esse marcador permanece até você limpar os dados do site no navegador ou até uma nova versão do aviso usar uma chave diferente. Se o navegador bloquear o armazenamento, você pode fechar o aviso durante a visita e ele pode voltar em uma próxima abertura.</p>
    </section>
    <section>
      <h2>Serviços externos e controle no navegador</h2>
      <p>O recurso técnico do Google Fonts e os destinos de WhatsApp e Instagram são descritos na <a href="privacidade.html" data-url="documentos.privacidade.url">Política de Privacidade</a>. Você pode limpar os dados do site nas configurações do seu navegador. Isso faz o aviso aparecer novamente.</p>
      <p>O botão “Entendi” registra ciência, sem autorizar publicidade ou rastreamento. <a href="https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf/view">Guia de Cookies da ANPD</a>.</p>
    </section>
    `,
  },
};
