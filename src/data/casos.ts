import type { T } from './i18n';

/**
 * FONTE ÚNICA DOS CASOS E NÚMEROS.
 * Cada número tem `selo` dizendo de onde vem. Não publique número sem fonte.
 * Fontes: CV oficial + briefing ("fatos confirmados") + respostas do Mateus em 31/10/2026
 * + correções do Mateus em 01/12/2026 (agente fiscal, ERP/MCP, Black Friday, licenças, estágios).
 */

export type Selo = 'confirmado' | 'medido' | 'app' | 'relatado' | 'projecao' | 'producao';

export const selos: Record<Selo, T> = {
  confirmado: { pt: 'Reportado pelo diretor', en: 'Reported by the director' },
  medido: { pt: 'Medido por link/UTM', en: 'Measured via link/UTM' },
  app: { pt: 'Contado pelos logins no servidor MCP', en: 'Counted from MCP server logins' },
  relatado: { pt: 'Relatado por quem usa', en: 'Reported by users' },
  projecao: { pt: 'Projeção, não resultado', en: 'Projection, not a result' },
  producao: { pt: 'Em produção', en: 'In production' },
};

export type No = { t: T; sub?: T; tipo?: 'fonte' | 'ia' | 'acao' | 'pessoa' };
export type Trilha = { titulo?: T; nos: No[] };

export type Caso = {
  slug: string;
  slugEn: string;
  nivel: 'destaque' | 'outro';
  org: T;
  titulo: T;
  resumo: T;
  numero: { valor: T; rotulo: T; selo: Selo };
  prazo?: T;
  problema: T;
  construi: T[];
  resultado: T[];
  ferramentas: string[];
  demo: 'docs' | 'erp' | 'paciente' | 'adocao' | 'recuperacao' | 'alerta' | 'blackfriday';
  arquitetura: Trilha[];
  /** Prints reais, sem dados sensíveis. Sem evidência = nota de confidencialidade. */
  evidencias?: { src: string; w: number; h: number; alt: T; legenda: T; estreita?: boolean }[];
};

export const casos: Caso[] = [
  {
    slug: 'agente-teams-mcp-erp',
    slugEn: 'teams-agent-mcp-erp',
    nivel: 'destaque',
    org: { pt: 'Hy Brazil Energia', en: 'Hy Brazil Energia' },
    titulo: {
      pt: 'O ERP legado direto no Claude, via servidores MCP próprios',
      en: 'The legacy ERP straight inside Claude, through in-house MCP servers',
    },
    resumo: {
      pt: 'Criei servidores MCP que dão à IA consultas e operações do ERP (UAU). Nasceu de um pedido da contabilidade, e hoje ~30 pessoas por semana acessam o ERP direto no Claude.',
      en: 'I built MCP servers that give AI access to ERP (UAU) queries and operations. It started with a request from accounting, and today ~30 people a week use the ERP straight inside Claude.',
    },
    numero: { valor: { pt: '~30', en: '~30' }, rotulo: { pt: 'pessoas por semana acessam o ERP pelo Claude', en: 'people a week use the ERP through Claude' }, selo: 'app' },
    problema: {
      pt: 'O ERP da empresa é um sistema legado. Para consultar uma informação ou fazer uma operação, a pessoa precisava conhecer as telas do ERP ou pedir a quem conhece. O ponto de partida foi um pedido da contabilidade.',
      en: "The company's ERP is a legacy system. To look something up or run an operation, people had to know the ERP screens or ask someone who did. The starting point was a request from accounting.",
    },
    construi: [
      {
        pt: 'Servidores MCP próprios, hospedados na AWS, que expõem consultas e operações do ERP UAU como ferramentas que a IA pode chamar.',
        en: 'In-house MCP servers, hosted on AWS, that expose UAU ERP queries and operations as tools the AI can call.',
      },
      {
        pt: 'Com eles, as pessoas acessam o ERP direto no Claude e consultam e operam em linguagem natural.',
        en: 'With them, people use the ERP straight inside Claude, querying and operating it in plain language.',
      },
      {
        pt: 'Os mesmos servidores MCP também conectam a IA aos dados das usinas solares, com um dashboard de geração.',
        en: 'The same MCP servers also connect the AI to solar plant data, with a generation dashboard.',
      },
      {
        pt: 'Também construí um agente no Microsoft Teams. Testei o GPT na escolha do modelo e o agente foi ao ar com Claude Haiku, mas não teve adesão e foi descontinuado.',
        en: 'I also built an agent in Microsoft Teams. I tested GPT while choosing the model and it went live on Claude Haiku, but it got no adoption and was discontinued.',
      },
    ],
    resultado: [
      { pt: '~30 pessoas por semana acessam o ERP direto no Claude, contadas pelos logins no servidor MCP.', en: '~30 people a week use the ERP straight inside Claude, counted from MCP server logins.' },
      { pt: 'Quem não conhece o ERP consulta e opera em linguagem natural.', en: "People who don't know the ERP can query and operate it in plain language." },
      { pt: 'A lição: o agente no Teams não pegou porque eu construí antes de ter o problema; o que pegou nasceu de um pedido real.', en: "The lesson: the Teams agent didn't stick because I built it before there was a problem; what stuck came from a real request." },
    ],
    ferramentas: ['MCP (servidores próprios)', 'Claude', 'AWS', 'ERP UAU'],
    evidencias: [
      {
        src: '/img/evidencias/teams-james.webp',
        w: 760,
        h: 680,
        estreita: true,
        alt: {
          pt: 'Print real da versão descontinuada do agente no Teams respondendo "Quais minhas aprovações pendentes": nenhuma medição ou cotação aguardando aprovação.',
          en: 'Real screenshot of the discontinued Teams agent answering "What are my pending approvals": no measurements or quotes awaiting approval.',
        },
        legenda: {
          pt: 'Versão descontinuada: o agente no Teams, no celular, consultando pelos mesmos servidores MCP as aprovações pendentes do ERP (medições e cotações). Não teve adesão e saiu do ar; o uso hoje é pelo Claude.',
          en: 'Discontinued version: the Teams agent on mobile, checking pending ERP approvals (measurements and quotes) through the same MCP servers. It got no adoption and was taken down; usage today is through Claude.',
        },
      },
    ],
    demo: 'erp',
    arquitetura: [
      {
        nos: [
          { t: { pt: 'Pessoa no Claude', en: 'Person in Claude' }, sub: { pt: 'pergunta em português', en: 'asks in plain language' }, tipo: 'pessoa' },
          { t: { pt: 'Claude', en: 'Claude' }, sub: { pt: 'chama as ferramentas MCP', en: 'calls the MCP tools' }, tipo: 'ia' },
          { t: { pt: 'Servidores MCP', en: 'MCP servers' }, sub: { pt: 'feitos por mim, na AWS', en: 'built by me, on AWS' }, tipo: 'acao' },
          { t: { pt: 'ERP legado (UAU)', en: 'Legacy ERP (UAU)' }, sub: { pt: 'consultas e operações', en: 'queries and operations' }, tipo: 'fonte' },
        ],
      },
    ],
  },
  {
    slug: 'agente-documentos-fiscais',
    slugEn: 'tax-document-agent',
    nivel: 'destaque',
    org: { pt: 'Hy Brazil Energia', en: 'Hy Brazil Energia' },
    titulo: {
      pt: 'Agente multimodal que analisa documentos fiscais',
      en: 'A multimodal agent that reviews tax documents',
    },
    resumo: {
      pt: 'A análise dos documentos fiscais, feita a cada 15 dias, levava ~15h. Hoje leva ~1h e, como ficou fácil, o diretor passou a aprovar toda semana.',
      en: 'The tax document review, done every 15 days, took ~15h. Now it takes ~1h and, because it got easy, the director started approving every week.',
    },
    numero: { valor: { pt: '15h → 1h', en: '15h → 1h' }, rotulo: { pt: 'por análise dos documentos fiscais', en: 'per tax document review' }, selo: 'confirmado' },
    problema: {
      pt: 'A cada 15 dias, a diretoria precisava analisar os documentos fiscais que vêm do ERP. Era trabalho manual, de leitura documento a documento, e consumia cerca de 15 horas.',
      en: 'Every 15 days, leadership had to review the tax documents coming from the ERP. It was manual, document-by-document reading, and took about 15 hours.',
    },
    construi: [
      {
        pt: 'Um agente que pega os documentos fiscais direto do ERP e lê em cadeia: primeiro um OCR gratuito, depois o OCR do Google e, só quando o OCR não basta, o Gemini (multimodal).',
        en: 'An agent that pulls the tax documents straight from the ERP and reads them in a chain: a free OCR first, then Google OCR and, only when OCR is not enough, Gemini (multimodal).',
      },
      {
        pt: 'Se nenhuma etapa consegue ler o documento, ele vai para revisão humana.',
        en: 'If no step can read a document, it goes to human review.',
      },
      {
        pt: 'A IA propõe a análise; quem decide é o diretor.',
        en: 'The AI proposes the review; the director makes the call.',
      },
      {
        pt: 'Construído com o Claude.',
        en: 'Built with Claude.',
      },
    ],
    resultado: [
      { pt: 'A análise, que era feita a cada 15 dias e levava ~15h, hoje leva ~1h. Número reportado pelo diretor.', en: 'The review, done every 15 days and taking ~15h, now takes ~1h. Figure reported by the director.' },
      { pt: 'Como ficou fácil, o diretor passou a aprovar toda semana, e não mais a cada 15 dias.', en: 'Because it got easy, the director started approving every week instead of every 15 days.' },
    ],
    ferramentas: ['OCR gratuito', 'OCR do Google', 'Gemini (multimodal)', 'Claude'],
    demo: 'docs',
    arquitetura: [
      {
        nos: [
          { t: { pt: 'Documentos fiscais', en: 'Tax documents' }, sub: { pt: 'direto do ERP', en: 'straight from the ERP' }, tipo: 'fonte' },
          { t: { pt: 'Leitura em cadeia', en: 'Chained reading' }, sub: { pt: 'OCR gratuito → OCR do Google → Gemini', en: 'free OCR → Google OCR → Gemini' }, tipo: 'ia' },
          { t: { pt: 'Análise proposta', en: 'Proposed review' }, sub: { pt: 'ou revisão humana, se nada lê', en: 'or human review if nothing reads it' }, tipo: 'acao' },
          { t: { pt: 'Diretor', en: 'Director' }, sub: { pt: 'decide e aprova toda semana', en: 'decides and approves weekly' }, tipo: 'pessoa' },
        ],
      },
    ],
  },
  {
    slug: 'custo-por-paciente',
    slugEn: 'cost-per-patient',
    nivel: 'destaque',
    org: { pt: 'Trackify · clínica (anônima)', en: 'Trackify · clinic (anonymous)' },
    titulo: {
      pt: 'Custo por paciente, não por agendamento',
      en: 'Cost per patient, not per booking',
    },
    resumo: {
      pt: 'Cruzei o CRM com o Meta Ads e ranqueei os anúncios pelo que importa: quem virou paciente. A análise achou ~R$15 mil/mês de verba mal alocada, e a clínica realocou.',
      en: 'I joined the CRM with Meta Ads and ranked ads by what matters: who became a patient. The analysis found ~R$15k/month of misallocated spend, and the clinic reallocated it.',
    },
    numero: { valor: { pt: '~R$15 mil/mês', en: '~R$15k/month' }, rotulo: { pt: 'de verba mal alocada, realocada', en: 'of misallocated spend, reallocated' }, selo: 'producao' },
    problema: {
      pt: 'A clínica avaliava os anúncios por custo por agendamento. Só que agendamento não é paciente: um criativo pode trazer muito agendamento barato e quase nenhum paciente.',
      en: "The clinic judged ads by cost per booking. But a booking isn't a patient: an ad can bring lots of cheap bookings and almost no patients.",
    },
    construi: [
      {
        pt: 'Um workflow no n8n que rastreia cada negócio marcado como paciente no CRM (Kinbox) até o criativo de origem.',
        en: 'An n8n workflow that traces every deal tagged as a patient in the CRM (Kinbox) back to its source ad.',
      },
      {
        pt: 'O cruzamento com o gasto de cada criativo no Meta Ads, em 2 contas de anúncio, e um ranking por custo por paciente.',
        en: 'A join with each ad’s spend in Meta Ads, across 2 ad accounts, and a ranking by cost per patient.',
      },
    ],
    resultado: [
      { pt: 'A análise identificou ~R$15 mil/mês de verba mal alocada.', en: 'The analysis identified ~R$15k/month of misallocated spend.' },
      { pt: 'A clínica realocou essa verba.', en: 'The clinic reallocated that budget.' },
    ],
    ferramentas: ['n8n', 'Kinbox (CRM)', 'Meta Ads API'],
    demo: 'paciente',
    arquitetura: [
      {
        nos: [
          { t: { pt: 'CRM', en: 'CRM' }, sub: { pt: 'negócios com a tag Paciente', en: 'deals tagged Patient' }, tipo: 'fonte' },
          { t: { pt: 'n8n', en: 'n8n' }, sub: { pt: 'rastreia o criativo de origem', en: 'traces the source ad' }, tipo: 'acao' },
          { t: { pt: 'Meta Ads', en: 'Meta Ads' }, sub: { pt: 'gasto por criativo, 2 contas', en: 'spend per ad, 2 accounts' }, tipo: 'fonte' },
          { t: { pt: 'Ranking', en: 'Ranking' }, sub: { pt: 'custo por paciente', en: 'cost per patient' }, tipo: 'pessoa' },
        ],
      },
    ],
  },
  {
    slug: 'programa-adocao-ia',
    slugEn: 'ai-adoption-program',
    nivel: 'outro',
    org: { pt: 'Hy Brazil Energia', en: 'Hy Brazil Energia' },
    titulo: {
      pt: 'Programa de adoção de IA em 11 setores',
      en: 'An AI adoption program across 11 departments',
    },
    resumo: {
      pt: '~60 pessoas treinadas, 32 licenças de Claude ativas e 10 skills internas para que times não técnicos usem IA com segurança, sem expor dados.',
      en: '~60 people trained, 32 active Claude licenses and 10 internal skills so non-technical teams can use AI safely, without exposing data.',
    },
    numero: { valor: { pt: '11 setores', en: '11 departments' }, rotulo: { pt: '~60 pessoas treinadas', en: '~60 people trained' }, selo: 'producao' },
    problema: {
      pt: 'Sendo o único especialista de IA da empresa, eu não escalo construindo tudo sozinho. As áreas precisavam usar IA no dia a dia, sem depender de mim e sem colocar dados da empresa em risco.',
      en: "As the company's only AI specialist, I can't scale by building everything myself. Departments needed to use AI day to day, without depending on me and without putting company data at risk.",
    },
    construi: [
      { pt: 'Treinamento para ~60 pessoas em 11 setores.', en: 'Training for ~60 people across 11 departments.' },
      { pt: '32 licenças de Claude ativas hoje, no plano corporativo.', en: '32 active Claude licenses today, on the corporate plan.' },
      { pt: '10 skills internas, prontas para times não técnicos usarem IA com segurança, sem expor dados.', en: '10 internal skills that let non-technical teams use AI safely, without exposing data.' },
    ],
    resultado: [
      { pt: 'IA no trabalho de 11 setores.', en: 'AI in the daily work of 11 departments.' },
    ],
    ferramentas: ['Claude', 'Skills'],
    demo: 'adocao',
    arquitetura: [
      {
        nos: [
          { t: { pt: 'Treinamento', en: 'Training' }, sub: { pt: '~60 pessoas, 11 setores', en: '~60 people, 11 departments' }, tipo: 'pessoa' },
          { t: { pt: 'Licenças de Claude', en: 'Claude licenses' }, sub: { pt: '32 ativas', en: '32 active' }, tipo: 'acao' },
          { t: { pt: '10 skills seguras', en: '10 safe skills' }, sub: { pt: 'sem expor dados', en: 'no data exposure' }, tipo: 'ia' },
          { t: { pt: 'Uso no dia a dia', en: 'Everyday use' }, sub: { pt: 'em 11 setores', en: 'across 11 departments' }, tipo: 'fonte' },
        ],
      },
    ],
  },
  {
    slug: 'recuperacao-vendas-whatsapp',
    slugEn: 'whatsapp-sales-recovery',
    nivel: 'outro',
    org: { pt: 'Trackify · Filgueiras Academy', en: 'Trackify · Filgueiras Academy' },
    titulo: {
      pt: 'Recuperação de vendas automática via WhatsApp',
      en: 'Automated sales recovery over WhatsApp',
    },
    resumo: {
      pt: 'Quem abandonava o checkout recebia templates oficiais em 1h, 24h e 48h. Só essa automação trouxe ~R$20 mil num lançamento de ~R$100 mil.',
      en: 'People who abandoned checkout got official templates at 1h, 24h and 48h. That automation alone brought ~R$20k in a ~R$100k launch.',
    },
    numero: { valor: { pt: '~R$20 mil', en: '~R$20k' }, rotulo: { pt: 'recuperados em vendas', en: 'in recovered sales' }, selo: 'medido' },
    problema: {
      pt: 'Assumi o lançamento da Filgueiras Academy no meio do caminho. Quem chegava ao checkout e não comprava não recebia nenhum contato automático.',
      en: 'I took over the Filgueiras Academy launch midway. People who reached checkout and did not buy got no automatic follow-up.',
    },
    construi: [
      {
        pt: 'Um workflow no n8n: o webhook da Ticto põe cada abandono numa fila e a compra aprovada tira a pessoa da fila.',
        en: 'An n8n workflow: the Ticto webhook queues every abandoned checkout, and an approved purchase removes the person from the queue.',
      },
      {
        pt: 'A cada 10 minutos, o fluxo envia os templates oficiais de 1h, 24h e 48h pela WhatsApp Cloud API.',
        en: 'Every 10 minutes, the flow sends the official 1h, 24h and 48h templates through the WhatsApp Cloud API.',
      },
      {
        pt: 'No mesmo lançamento, também construí a oferta, as páginas de venda, a liberação de acesso e o rastreamento da jornada do lead.',
        en: 'In the same launch I also built the offer, the sales pages, access provisioning and lead-journey tracking.',
      },
    ],
    resultado: [
      { pt: '~R$20 mil em vendas vindas dos links dos templates (medido por link/UTM).', en: '~R$20k in sales from the template links (measured via link/UTM).' },
      { pt: 'O lançamento completo faturou ~R$100 mil (bruto) em 30 dias.', en: 'The full launch grossed ~R$100k in 30 days.' },
    ],
    ferramentas: ['n8n', 'WhatsApp Cloud API', 'Ticto (webhooks)'],
    demo: 'recuperacao',
    arquitetura: [
      {
        titulo: { pt: 'Entrada', en: 'In' },
        nos: [
          { t: { pt: 'Ticto', en: 'Ticto' }, sub: { pt: 'checkout abandonado', en: 'abandoned checkout' }, tipo: 'fonte' },
          { t: { pt: 'Fila no n8n', en: 'n8n queue' }, sub: { pt: 'um lead por vez', en: 'one lead at a time' }, tipo: 'acao' },
          { t: { pt: 'A cada 10 min', en: 'Every 10 min' }, sub: { pt: 'templates 1h · 24h · 48h', en: '1h · 24h · 48h templates' }, tipo: 'ia' },
          { t: { pt: 'WhatsApp', en: 'WhatsApp' }, sub: { pt: 'Cloud API oficial', en: 'official Cloud API' }, tipo: 'pessoa' },
        ],
      },
      {
        titulo: { pt: 'Saída', en: 'Out' },
        nos: [
          { t: { pt: 'Ticto', en: 'Ticto' }, sub: { pt: 'compra aprovada', en: 'approved purchase' }, tipo: 'fonte' },
          { t: { pt: 'Sai da fila', en: 'Leaves the queue' }, sub: { pt: 'para de receber mensagens', en: 'stops getting messages' }, tipo: 'acao' },
        ],
      },
    ],
  },
  {
    slug: 'alerta-vencimento-tributos',
    slugEn: 'tax-due-date-alerts',
    nivel: 'outro',
    org: { pt: 'Hy Brazil Energia', en: 'Hy Brazil Energia' },
    titulo: {
      pt: 'Alerta proativo de vencimento de guias de tributos',
      en: 'Proactive alerts for tax payment due dates',
    },
    resumo: {
      pt: 'Guias federais, estaduais e municipais de centenas de CNPJs, com aviso antes de vencer. Da reunião de requisitos à produção em 5 dias.',
      en: 'Federal, state and municipal tax slips for hundreds of company IDs (CNPJs), flagged before they are due. From the requirements meeting to production in 5 days.',
    },
    numero: { valor: { pt: '5 dias', en: '5 days' }, rotulo: { pt: 'da reunião à produção', en: 'from meeting to production' }, selo: 'producao' },
    prazo: { pt: '5 dias, da reunião de requisitos à produção', en: '5 days, from the requirements meeting to production' },
    problema: {
      pt: 'São centenas de CNPJs com guias de tributos federais, estaduais e municipais. Uma guia esquecida vira multa e juros, e acompanhar tudo à mão não escala.',
      en: 'There are hundreds of company IDs with federal, state and municipal tax slips. A forgotten slip turns into fines and interest, and tracking it all by hand does not scale.',
    },
    construi: [
      {
        pt: 'Um serviço em Python que acompanha os vencimentos das guias de todos os CNPJs e avisa os times fiscal e financeiro pelo Teams e por e-mail antes que vençam.',
        en: 'A Python service that tracks the due dates of every slip across all company IDs and alerts the tax and finance teams on Teams and by email before they are due.',
      },
      {
        pt: 'Saiu em 5 dias, da reunião de requisitos à produção.',
        en: 'It shipped in 5 days, from the requirements meeting to production.',
      },
    ],
    resultado: [
      { pt: 'Em produção, usado pelos times fiscal e financeiro para evitar multas e juros.', en: 'In production, used by the tax and finance teams to avoid fines and interest.' },
    ],
    ferramentas: ['Python', 'Microsoft Teams', 'E-mail'],
    demo: 'alerta',
    arquitetura: [
      {
        nos: [
          { t: { pt: 'Guias de tributos', en: 'Tax slips' }, sub: { pt: 'federais, estaduais, municipais', en: 'federal, state, municipal' }, tipo: 'fonte' },
          { t: { pt: 'Centenas de CNPJs', en: 'Hundreds of CNPJs' }, sub: { pt: 'acompanhamento contínuo', en: 'continuous tracking' }, tipo: 'acao' },
          { t: { pt: 'Alerta proativo', en: 'Proactive alert' }, sub: { pt: 'antes de vencer', en: 'before the due date' }, tipo: 'ia' },
          { t: { pt: 'Teams e e-mail', en: 'Teams and email' }, sub: { pt: '→ fiscal e financeiro', en: '→ tax and finance' }, tipo: 'pessoa' },
        ],
      },
    ],
  },
  {
    slug: 'black-friday-amar-saber',
    slugEn: 'amar-saber-black-friday',
    nivel: 'outro',
    org: { pt: 'Trackify · Amar Saber', en: 'Trackify · Amar Saber' },
    titulo: {
      pt: 'Toda a automação de uma Black Friday em 4 dias, com Claude + n8n via MCP',
      en: "A Black Friday's entire automation in 4 days, with Claude + n8n over MCP",
    },
    resumo: {
      pt: 'Em 4 dias, com o Claude ligado ao n8n, montamos oferta, copy, pesquisa de público, estratégia de grupo e disparos, recuperação no WhatsApp e liberação de acesso automática. Os 700 guias físicos esgotaram em 20 dias, com ~R$400 mil de faturamento.',
      en: 'In 4 days, with Claude hooked up to n8n, we built the offer, copy, audience research, group and broadcast strategy, WhatsApp recovery and automatic access provisioning. The 700 printed guides sold out in 20 days, with ~R$400k in revenue.',
    },
    numero: { valor: { pt: '4 dias', en: '4 days' }, rotulo: { pt: 'para montar toda a automação', en: 'to build the whole automation' }, selo: 'producao' },
    prazo: { pt: '4 dias', en: '4 days' },
    problema: {
      pt: 'A Amar Saber (educação veterinária) ia fazer sua Black Friday, de 10 a 30/11/2026, e precisava de toda a operação de captura, rastreamento, recuperação e acesso funcionando, num prazo curto.',
      en: 'Amar Saber (veterinary education) was about to run its Black Friday, from Nov 10 to 30, 2026, and needed the whole capture, tracking, recovery and access operation working on a tight deadline.',
    },
    construi: [
      {
        pt: 'Em 4 dias, com o Claude ligado ao n8n: oferta, copy, pesquisa de público, estratégia de grupo e disparos, recuperação no WhatsApp e liberação de acesso automática.',
        en: 'In 4 days, with Claude hooked up to n8n: offer, copy, audience research, group and broadcast strategy, WhatsApp recovery and automatic access provisioning.',
      },
      {
        pt: 'Captura de leads com envio para a API de Conversões da Meta em 2 pixels, deduplicada com o evento do navegador.',
        en: 'Lead capture that sends to the Meta Conversions API on 2 pixels, deduplicated against the browser event.',
      },
      {
        pt: 'Recuperação via WhatsApp: eventos do checkout e do CRM entram numa fila por telefone e disparam a cadência pelo Kommo.',
        en: 'WhatsApp recovery: checkout and CRM events enter a per-phone queue and trigger the cadence through Kommo.',
      },
      {
        pt: 'Gestão dos grupos VIP (SendFlow) com relatório diário de entradas, saídas e de quem se cadastrou e não entrou.',
        en: 'VIP group management (SendFlow) with a daily report of joins, leaves and sign-ups who never joined.',
      },
      {
        pt: 'Compra paga libera o acesso à comunidade no WhatsApp por 3 meses e remove a pessoa no vencimento.',
        en: 'A paid purchase grants access to the WhatsApp community for 3 months and removes the person when it expires.',
      },
      {
        pt: 'Divisão do trabalho: o tráfego pago ficou com o meu sócio; o atendimento, o suporte e os produtos eram do cliente.',
        en: 'Who did what: paid traffic was handled by my business partner; customer service, support and the products were the client’s.',
      },
    ],
    resultado: [
      { pt: 'Toda a automação montada em 4 dias.', en: 'The entire automation built in 4 days.' },
      { pt: 'A campanha foi de 10 a 30/11/2026. Os 700 guias físicos esgotaram em 20 dias; no ano anterior, foram 600 guias em 30 dias.', en: 'The campaign ran from Nov 10 to 30, 2026. The 700 printed guides sold out in 20 days; the year before, it was 600 guides in 30 days.' },
      { pt: '~R$400 mil de faturamento.', en: '~R$400k in revenue.' },
      { pt: '30% de quem comprou o guia levou também a formação (upsell).', en: '30% of guide buyers also took the full course (upsell).' },
    ],
    ferramentas: ['Claude', 'n8n (via MCP)', 'Meta API de Conversões', 'Kommo', 'WhatsApp', 'SendFlow', 'Google Sheets'],
    evidencias: [
      {
        src: '/img/evidencias/n8n-recuperacao-bf.webp',
        w: 961,
        h: 754,
        alt: {
          pt: 'Print real do fluxo de recuperação da Black Friday no n8n: entradas por webhook, fila, disparador a cada 5 minutos e envio da compra paga para a Meta.',
          en: 'Real screenshot of the Black Friday recovery flow in n8n: webhook inputs, queue, a 5-minute dispatcher and paid purchases sent to Meta.',
        },
        legenda: {
          pt: 'O fluxo real de recuperação no n8n. O texto das notas foi borrado; o desenho e os nomes dos passos são os originais.',
          en: 'The real recovery flow in n8n. Note text is blurred; the layout and step names are the originals.',
        },
      },
    ],
    demo: 'blackfriday',
    arquitetura: [
      {
        titulo: { pt: 'Captura', en: 'Capture' },
        nos: [
          { t: { pt: 'Formulário', en: 'Form' }, sub: { pt: 'página da campanha', en: 'campaign page' }, tipo: 'fonte' },
          { t: { pt: 'n8n', en: 'n8n' }, sub: { pt: 'grava o lead', en: 'stores the lead' }, tipo: 'acao' },
          { t: { pt: 'Meta CAPI', en: 'Meta CAPI' }, sub: { pt: '2 pixels, deduplicado', en: '2 pixels, deduplicated' }, tipo: 'ia' },
        ],
      },
      {
        titulo: { pt: 'Recuperação', en: 'Recovery' },
        nos: [
          { t: { pt: 'Checkout + CRM', en: 'Checkout + CRM' }, sub: { pt: 'eventos', en: 'events' }, tipo: 'fonte' },
          { t: { pt: 'Fila por telefone', en: 'Per-phone queue' }, sub: { pt: 'n8n', en: 'n8n' }, tipo: 'acao' },
          { t: { pt: 'Kommo → WhatsApp', en: 'Kommo → WhatsApp' }, sub: { pt: 'cadência', en: 'cadence' }, tipo: 'pessoa' },
        ],
      },
      {
        titulo: { pt: 'Acesso', en: 'Access' },
        nos: [
          { t: { pt: 'Compra paga', en: 'Paid purchase' }, sub: { pt: 'checkout', en: 'checkout' }, tipo: 'fonte' },
          { t: { pt: 'Comunidade', en: 'Community' }, sub: { pt: 'SendFlow, 3 meses', en: 'SendFlow, 3 months' }, tipo: 'acao' },
          { t: { pt: 'Remoção', en: 'Removal' }, sub: { pt: 'no vencimento', en: 'on expiry' }, tipo: 'pessoa' },
        ],
      },
    ],
  },
];

export const destaques = casos.filter((c) => c.nivel === 'destaque');
export const outros = casos.filter((c) => c.nivel === 'outro');

export const numerosHome: { valor: T; rotulo: T; selo: Selo }[] = [
  { valor: { pt: '15h → 1h', en: '15h → 1h' }, rotulo: { pt: 'por análise fiscal', en: 'per tax review' }, selo: 'confirmado' },
  { valor: { pt: '~30/semana', en: '~30/week' }, rotulo: { pt: 'pessoas acessando o ERP pelo Claude', en: 'people using the ERP through Claude' }, selo: 'app' },
  { valor: { pt: '~R$20 mil', en: '~R$20k' }, rotulo: { pt: 'recuperados via WhatsApp', en: 'recovered over WhatsApp' }, selo: 'medido' },
  { valor: { pt: '~R$15 mil/mês', en: '~R$15k/mo' }, rotulo: { pt: 'de verba de anúncio realocada', en: 'of ad spend reallocated' }, selo: 'producao' },
  { valor: { pt: '~60', en: '~60' }, rotulo: { pt: 'pessoas treinadas em 11 setores', en: 'people trained in 11 departments' }, selo: 'producao' },
  { valor: { pt: '5 dias', en: '5 days' }, rotulo: { pt: 'da reunião à produção', en: 'from meeting to production' }, selo: 'producao' },
];

export const maisEmProducao: { titulo: T; texto: T; org: T }[] = [
  {
    org: { pt: 'Hy', en: 'Hy' },
    titulo: { pt: 'Sistema fiscal SEFAZ × ERP', en: 'SEFAZ × ERP tax system' },
    texto: { pt: 'Cruza a SEFAZ com o ERP e aponta falhas de lançamento e notas não pagas.', en: 'Cross-checks the state tax authority (SEFAZ) against the ERP and flags booking errors and unpaid invoices.' },
  },
  {
    org: { pt: 'Hy', en: 'Hy' },
    titulo: { pt: 'Gestão de prazos ambientais', en: 'Environmental deadline tracking' },
    texto: { pt: 'Acompanha os prazos ambientais da empresa no lugar de um software pago.', en: "Tracks the company's environmental deadlines, replacing a paid tool." },
  },
  {
    org: { pt: 'Hy', en: 'Hy' },
    titulo: { pt: 'Assinatura de documentos via WhatsApp', en: 'Document signing over WhatsApp' },
    texto: { pt: 'Documentos internos assinados pelo WhatsApp.', en: 'Internal documents signed over WhatsApp.' },
  },
  {
    org: { pt: 'Hy', en: 'Hy' },
    titulo: { pt: 'Conferência de ponto automatizada', en: 'Automated timesheet checks' },
    texto: { pt: 'A conferência do ponto, que era manual, agora é automática.', en: 'Timesheet checks that used to be manual now run automatically.' },
  },
  {
    org: { pt: 'Hy', en: 'Hy' },
    titulo: { pt: 'Dados das usinas solares', en: 'Solar plant data' },
    texto: { pt: 'Servidor MCP e dashboard com os dados de geração das usinas.', en: 'MCP server and dashboard with plant generation data.' },
  },
  {
    org: { pt: 'Trackify', en: 'Trackify' },
    titulo: { pt: '10 agentes de atendimento e vendas', en: '10 support and sales agents' },
    texto: { pt: 'Construídos em código, com Gemini Flash-Lite e DeepSeek e modelo configurável. Ativos para 3 clientes.', en: 'Built in code on Gemini Flash-Lite and DeepSeek, with a configurable model. Live for 3 clients.' },
  },
];

export const licencasNota: T = {
  pt: 'Parte das ferramentas internas substituiu softwares pagos (ambiental, jurídico, dois sistemas de notas fiscais, renderização 3D para aprovação de projetos, entre outros) cujas licenças somavam ~R$100 mil/ano.',
  en: 'Some of these internal tools replaced paid software (environmental, legal, two invoicing systems, 3D rendering for project approval, among others) whose licenses added up to ~R$100k/year.',
};
