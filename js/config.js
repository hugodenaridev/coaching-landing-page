/* ==========================================================================
   Configuração central do site — contatos, mensagens de WhatsApp, preços e
   integração do quiz. Edite SÓ aqui.

   PENDÊNCIAS:
   - whatsappNumber: número que já constava no projeto; confirmar que é o oficial.
   ========================================================================== */
window.SITE_CONFIG = {
  whatsappNumber: '5512997304566',
  instagramUrl: 'https://www.instagram.com/euagathavidal',

  // Mensagens pré-preenchidas (o número é sempre o mesmo):
  //  geral  = botão flutuante e ícone do rodapé (contato geral/administrativo)
  //  duvida = botão "Conversar pelo WhatsApp" da página Contato
  // A mensagem do botão final do quiz (modalidade e áreas) é montada em js/quiz.js.
  whatsappMessages: {
    geral: 'Olá, Ágatha! Estou no seu site e gostaria de tirar uma dúvida.',
    duvida: 'Olá, Ágatha! Vim pela página de contato do seu site e tenho uma dúvida geral.'
  },

  // Quiz "A mentoria é para mim?" (js/quiz.js)
  quiz: {
    // --- Avisos por e-mail (cursos digitais / informações futuras) ---------
    // false = aparecem como "em breve" e NADA é coletado. Só mude para true depois
    // que existir armazenamento funcional E a função submitLead abaixo.
    leadsEnabled: false,

    // Função que grava o cadastro de avisos quando o banco de dados existir. Recebe
    // { firstName, email, consent, interest, decision } e deve devolver uma
    // Promise. As respostas do quiz (vida emocional, espiritual, relacionamentos
    // etc.) NÃO fazem parte desse pacote e não devem ir para ferramentas de marketing.
    submitLead: null
  },

  // Valores do acompanhamento individual (12 sessões). São mostrados só no quiz,
  // na etapa comercial; não há mais seção de preços nas páginas públicas.
  pricing: {
    enabled: true,
    sessions: 12,
    plans: [
      { id: 'online', name: 'Online', perSession: 'R$ 347', total: 'R$ 4.164' },
      { id: 'presencial', name: 'Presencial', perSession: 'R$ 447', total: 'R$ 5.364' }
    ]
  }
};
