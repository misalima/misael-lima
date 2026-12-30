import type { Project } from "@/content/types"

type ProjectText = Pick<
  Project,
  | "tagline"
  | "description"
  | "context"
  | "problem"
  | "solution"
  | "ownership"
  | "status"
  | "cardStatus"
  | "entryPoint"
  | "lessons"
> & {
  heroAlt?: string
  galleryAlts?: string[]
  architectureCaption?: string
  nodeNotes?: Record<string, string>
  decisions?: Record<
    string,
    {
      title: string
      homeSummary: string
      context: string
      decision: string
      alternatives: string[]
      tradeoffs: string[]
    }
  >
  challenges?: Array<{ title: string; description: string }>
  productionConcerns?: Array<{ title: string; description: string }>
  snippetCaptions?: string[]
  flow?: Array<{ title: string; explanation: string }>
}

export const PROJECTS_PT: Record<string, ProjectText> = {
  felixhub: {
    tagline:
      "Criei o FélixHub na escola onde trabalho para preparar os conselhos de classe e acompanhar os alunos depois das reuniões.",
    description:
      "Desenvolvi o FélixHub para a Escola Estadual Professor José Félix de Carvalho Alves, onde trabalho como coordenador pedagógico.",
    context:
      "Na escola onde trabalho, são mais de 600 alunos e mais de 30 professores. Para preparar os conselhos de classe, a equipe consultava as planilhas de desempenho que saíam do SIGEduc, o sistema da rede. Eu queria usar esses relatórios para consultar o desempenho de cada aluno junto com as intervenções que a escola já vinha acompanhando. Foi daí que saiu o FélixHub.",
    problem:
      "A equipe preparava os conselhos de classe com planilhas do SIGEduc e consultava os registros de acompanhamento separadamente.",
    solution:
      "O FélixHub importa os relatórios em Excel do SIGEduc para o PostgreSQL, mantém o desempenho e as intervenções no mesmo registro do aluno e apoia os fluxos de simulado e conselho de classe que eu uso no meu trabalho de coordenação.",
    ownership:
      "Eu fiquei com o projeto inteiro, desde a modelagem do banco e a leitura dos relatórios até as telas, as permissões e a publicação do sistema.",
    status:
      "Eu uso o FélixHub no meu dia a dia como coordenador pedagógico — em especial para simulados e conselhos de classe. Pelos prints dá para ver como o sistema funciona, e no GitHub deixei o código, as migrações do banco e o comando para rodar os testes.",
    cardStatus: "Eu uso no meu trabalho de coordenação na escola.",
    entryPoint: "Como trato os relatórios do SIGEduc no conselho de classe",
    heroAlt: "Painel de módulos do FélixHub com atalhos para estudantes, dashboard pedagógico, simulados, conselho de classe e ocorrências",
    galleryAlts: [
      "Visão da escola por bimestre, com dados de frequência, projeções de aprovação e intervenções em aberto.",
      "Tela de importação do conselho de classe, onde a coordenação carrega o relatório em Excel e gera a prévia.",
      "Editor de simulados com o formulário da prova ao lado do banco de questões e acesso à versão para impressão.",
      "Tela de acesso para gestão, coordenação e equipe docente.",
    ],
    decisions: {
      "school-workflows": {
        title: "A matrícula como chave do cadastro",
        homeSummary:
          "Avaliações, registros do conselho de classe e intervenções ficam vinculados ao mesmo registro de aluno.",
        context:
          "Quando vou olhar o desempenho de um aluno para o conselho, também preciso ver se já há uma intervenção em andamento. Para isso, os dados do relatório têm que cair no cadastro que a equipe já usa para acompanhar aquele aluno.",
        decision:
          "Na importação, uso a matrícula do SIGEduc para atualizar o cadastro ou criar um registro quando aquele número ainda não existe no sistema. Se a mesma matrícula vier com dois nomes no arquivo, o erro aparece na prévia e impede a confirmação. Nos testes com Vitest, também cubro arquivos com matrícula ausente e relatórios de outro ano letivo.",
        alternatives: [],
        tradeoffs: [],
      },
      "report-versions": {
        title: "Atualizar o relatório sem perder registros do conselho",
        homeSummary: "Um relatório corrigido do SIGEduc gera uma nova versão e preserva os registros do conselho.",
        context:
          "Às vezes a escola precisa exportar de novo um relatório do SIGEduc enquanto o conselho já está em andamento. Nesse ponto, a equipe pode já ter vinculado professores, definido participantes e lançado registros pedagógicos.",
        decision:
          "Separei as versões do relatório dos registros do conselho. Na prévia, a coordenação vê o que mudou em relação à versão ativa, como alunos que entraram, saíram ou mudaram de turma. Quando confirma o novo arquivo, os professores, participantes e registros pedagógicos continuam vinculados ao conselho.",
        alternatives: [],
        tradeoffs: [
          "Se outra versão for confirmada entre a abertura da prévia e a confirmação, peço uma nova prévia para que a coordenação confira as mudanças em relação ao relatório que está ativo naquele momento.",
        ],
      },
      "access-audit": {
        title: "Onde verifico as permissões da equipe",
        homeSummary:
          "A aplicação verifica o papel da pessoa, e o PostgreSQL aplica as regras de acesso na leitura e na escrita.",
        context:
          "Como a chave anon do Supabase é pública no navegador, uma pessoa pode tentar consultar ou alterar dados por fora da interface. O próprio banco precisa barrar o acesso sem permissão, inclusive se uma falha na aplicação deixar a requisição passar.",
        decision:
          "Faço a checagem por papel na aplicação e uso RLS e privilégios de tabela no PostgreSQL para restringir leituras e escritas diretas. Na gestão de contas, por exemplo, tenho um teste em Vitest que exige um administrador ativo. Quando alguém cria uma conta, muda seu papel, ativa ou desativa o acesso, a auditoria guarda quem fez a mudança, qual conta foi afetada e em que momento, além dos valores anteriores e novos quando se aplicam.",
        alternatives: [],
        tradeoffs: [
          "Quando mudo o que um papel pode consultar ou alterar, tenho que conferir a regra em TypeScript e a política em SQL para que as duas continuem dizendo a mesma coisa.",
          "As políticas em SQL são mais difíceis de testar do que as regras em TypeScript.",
        ],
      },
    },
  },
  edunex: {
    tagline:
      "Produto full stack de revisão de planos de aula: backend em Go, interface Next.js e análise pedagógica assíncrona por IA.",
    description:
      "Produto pessoal full stack para revisão de planos de aula em múltiplas escolas. A coordenação envia PDF/DOCX, um worker com fila em PostgreSQL roda análise via Groq, e a interface mostra status ao vivo e a devolutiva.",
    context:
      "Como coordenador pedagógico, a revisão de planos de aula ainda vive entre PDFs, mensagens e planilhas. O EduNex é o produto ponta a ponta que construí para reunir esse fluxo: enviar, analisar, revisar e devolver feedback em workspaces por escola.",
    problem:
      "A revisão de plano de aula fica lenta quando cada arquivo exige leitura manual, o status mora em conversas e não há um lugar compartilhado para apoio de IA e parecer da coordenação.",
    solution:
      "O EduNex combina um backend hexagonal em Go (fila de jobs em PostgreSQL, extração PDF/DOCX, análise Groq, status por WebSocket) com um frontend Next.js 15 (troca de escolas, fila de revisão, upload por arrastar e soltar, detalhe com análise de IA e devolutiva).",
    ownership:
      "Projeto pessoal independente. Eu desenhei e implementei o backend em Go, o schema e o worker PostgreSQL, o fluxo de tickets WebSocket e o frontend Next.js de ponta a ponta. O repositório do frontend é privado; o backend é público no GitHub.",
    status:
      "Autenticação, workspaces multi-escola, upload de plano, análise assíncrona por IA, status ao vivo, revisão da coordenação e preferências de perfil estão implementados. O link público aponta para o backend em Go na branch develop.",
    cardStatus: "Produto full stack com análise por IA e revisão da coordenação.",
    entryPoint: "Por que a análise roda numa fila de jobs em PostgreSQL",
    heroAlt: "Fila de revisão de planos de aula do EduNex com resumo de status, filtros e próximos passos",
    galleryAlts: [
      "Detalhe do plano de aula com análise pedagógica por IA e parecer da coordenação.",
      "Upload de plano de aula por arrastar e soltar para arquivos PDF e DOCX.",
      "Configurações da escola com disciplinas do workspace ativo.",
      "Tela de perfil e preferências do usuário.",
      "Tela de acesso do EduNex.",
    ],
    architectureCaption:
      "A API HTTP permanece fina. A lógica de domínio fica no núcleo. O PostgreSQL guarda os dados escolares e a fila de jobs. Storage, Groq e tickets WebSocket são adaptadores. O cliente Next.js fala com a API e assina as atualizações de status.",
    nodeNotes: {
      web: "Fila de revisão e upload",
      api: "HTTP + WebSocket",
      core: "Domínio e casos de uso",
      postgres: "Registros + fila de jobs",
      worker: "Extração + Groq",
      storage: "Arquivos de plano de aula",
    },
    decisions: {
      hexagonal: {
        title: "Manter a lógica de domínio independente da infraestrutura",
        homeSummary:
          "Arquitetura hexagonal mantém HTTP, PostgreSQL, storage e Groq atrás de ports, para o núcleo pedagógico não importar tipo de infraestrutura.",
        context:
          "O backend fala com cliente HTTP, PostgreSQL, storage de objetos, Groq e clientes WebSocket. Se esses detalhes vazam para o domínio, cada troca de infraestrutura vira mudança de regra de negócio.",
        decision:
          "Manter os casos de uso no núcleo da aplicação, com HTTP, persistência, storage e o LLM como adaptadores. As interfaces extras adicionam overhead, mas um provedor pode mudar sem mudar a interface do caso de uso.",
        alternatives: [
          "Organizar o serviço em torno de handlers HTTP e deixar modelos de persistência atravessarem a API",
          "Adiar fronteiras até aparecer um segundo provedor",
        ],
        tradeoffs: [
          "Mais tipos do que um serviço centrado em handler",
          "Os primeiros endpoints demoram mais para escrever",
          "O teste de domínio pode rodar sem levantar HTTP nem o banco",
        ],
      },
      "async-ai": {
        title: "Fila de jobs caseira em PostgreSQL para a análise",
        homeSummary:
          "A análise do plano roda num worker com fila em PostgreSQL: claiming com SKIP LOCKED, LISTEN/NOTIFY, retries, recuperação de panic e reaper de jobs travados.",
        context:
          "Extração e chamadas à Groq são lentas e podem falhar. Colocá-las na requisição HTTP faria a API herdar a latência do modelo e deixaria o retry sem caminho limpo.",
        decision:
          "Receber o documento pela API, persistir o plano e enfileirar o job na mesma transação, e deixar um worker reivindicar linhas com FOR UPDATE SKIP LOCKED. LISTEN/NOTIFY acorda os workers, a contagem de tentativas conduz o retry, a recuperação de panic marca falhas, e um reaper periódico recupera jobs travados. O cliente recebe status ao vivo por WebSocket (tickets de uso único), com polling como fallback.",
        alternatives: [
          "Chamar o modelo dentro da requisição HTTP",
          "Introduzir um broker separado antes de existir o primeiro worker",
        ],
        tradeoffs: [
          "O cliente precisa de um modelo de status de job, não de uma resposta síncrona única",
          "A semântica de fila é implementada em SQL, não herdada de um broker",
          "A API continua responsiva quando o modelo está lento",
        ],
      },
    },
    challenges: [
      {
        title: "Claim exclusivo sem análise duplicada",
        description:
          "Os workers precisam reivindicar um job de forma exclusiva e se recuperar de quedas para o retry não analisar o mesmo plano duas vezes. SKIP LOCKED, contagem de tentativas e o reaper de jobs travados formam esse caminho.",
      },
    ],
    productionConcerns: [
      {
        title: "Falhas de extração e do modelo",
        description:
          "Extração de PDF/DOCX e chamadas à Groq falham de jeitos ordinários. Jobs com falha aparecem com status legível na fila para a coordenação retentar ou intervir, em vez de esperar uma requisição silenciosa.",
      },
    ],
    lessons: [
      "Enfileirar na mesma transação do insert do plano evita que “aceito” e “na fila para análise” se separem.",
      "Fronteiras hexagonais continuam úteis quando o teste precisa acertar um caso de uso sem a camada HTTP nem o processo do worker.",
    ],
    snippetCaptions: [
      "Os workers reivindicam o próximo job pendente com FOR UPDATE SKIP LOCKED e, na mesma transação, marcam status processing, started_at e incrementam attempts.",
    ],
    flow: [
      {
        title: "Autenticar",
        explanation: "O Supabase Auth emite a sessão; a API em Go valida o JWT e limita o trabalho ao workspace da escola ativa.",
      },
      {
        title: "Envio do plano de aula",
        explanation: "A interface Next.js aceita PDF/DOCX por arrastar e soltar. A API armazena o arquivo, valida metadados e registra o plano.",
      },
      {
        title: "Enfileirar análise",
        explanation: "Na mesma transação do insert do plano, uma linha de job é gravada para aceitação e fila não divergirem.",
      },
      {
        title: "Extrair e analisar",
        explanation: "Um worker reivindica o job, extrai texto de PDF/DOCX, chama a Groq para análise pedagógica e persiste o resultado estruturado.",
      },
      {
        title: "Revisão da coordenação",
        explanation: "Atualizações ao vivo por WebSocket (com polling de fallback) movem o plano na fila. A coordenação lê a análise de IA, escreve o parecer e marca a devolutiva como enviada.",
      },
    ],
  },
  memora: {
    tagline:
      "Chat com IA full stack, pipeline de memória de longo prazo em quatro camadas e painel de transparência ao vivo.",
    description:
      "Produto pessoal de chat em NestJS + React que combina janela recente de mensagens, resumo da conversa, recuperação semântica com pgvector e fatos duráveis de UserMemory extraídos em background.",
    context:
      "A maior parte das interfaces de chat esquece tudo fora da janela atual do prompt. O Memora é o produto que construí para estudar memória em camadas num loop real de chat: o que manter recente, o que resumir, o que recuperar e o que lembrar do usuário entre conversas.",
    problem:
      "Uma janela só de mensagens recentes perde contexto antigo, e jogar o histórico inteiro no prompt gasta tokens e ainda falha entre conversas.",
    solution:
      "O Memora transmite respostas por SSE enquanto monta o contexto a partir de quatro camadas em paralelo e mostra exatamente o que foi usado no painel “O que o Memora lembrou”. Fatos duráveis são extraídos de forma assíncrona em UserMemory e gerenciados nas configurações.",
    ownership:
      "Projeto pessoal independente. Eu desenhei e implementei o backend NestJS, o schema Prisma/pgvector, os serviços de memória, a API de chat por SSE e o frontend React + Vite.",
    status:
      "Autenticação, chat com streaming, memória em quatro camadas, ditado por voz, histórico com paginação por cursor, menu de perfil e o modal de configurações em três abas estão implementados.",
    cardStatus: "Chat com streaming, memória em camadas e painel de recall ao vivo.",
    entryPoint: "Como quatro camadas de memória dividem o orçamento do prompt",
    heroAlt: "Chat do Memora com o chip Memória usada e o painel O que o Memora lembrou aberto",
    galleryAlts: [
      "Configurações de personalização com interruptor de memória, instruções personalizadas e memórias salvas.",
      "Barra lateral do chat com o menu de perfil aberto para configurações e conta.",
      "Aba Geral das configurações com seletor de tema e idioma do ditado por voz.",
      "Tela de acesso do Memora.",
    ],
    architectureCaption:
      "O cliente React transmite o chat por SSE. O NestJS orquestra quatro camadas de memória no PostgreSQL + pgvector e monta o prompt antes de chamar o LLM. Embedding, resumo e extração de UserMemory rodam em background.",
    nodeNotes: {
      web: "Interface de chat e configurações",
      api: "Auth, chat, SSE",
      memory: "Contexto em quatro camadas",
      postgres: "Mensagens + UserMemory",
      vector: "Recuperação semântica",
      llm: "Chat e vetores",
    },
    decisions: {
      "four-layer-memory": {
        title: "Dividir a memória em quatro camadas",
        homeSummary:
          "Cada resposta usa uma janela recente, um resumo contínuo, recuperação semântica com pgvector na mesma conversa e fatos duráveis de UserMemory que atravessam conversas.",
        context:
          "Uma janela recente fixa esquece turnos antigos na mesma conversa. Mandar o histórico inteiro desperdiça o orçamento de contexto. Fatos que precisam sobreviver numa conversa nova pedem um store que não esteja preso a um único fio.",
        decision:
          "Montar o contexto a partir de quatro fontes em paralelo: as últimas N mensagens, o resumo mais recente da conversa, as top-K mensagens semelhantes via pgvector HNSW filtradas por conversationId, e fatos de UserMemory extraídos depois que o turno termina. Embedding, resumo e extração ficam fora do caminho quente para uma chamada lenta ao modelo não quebrar a resposta.",
        alternatives: [
          "Manter só uma janela de mensagens recentes",
          "Persistir o transcript completo em todo prompt",
          "Usar um único store vetorial sem resumos nem fatos duráveis",
        ],
        tradeoffs: [
          "Mais peças móveis do que um proxy simples de chat",
          "Limiares de similaridade e tetos precisam de ajuste",
          "Conversas longas cabem no orçamento enquanto o UserMemory guarda fatos duráveis entre chats",
        ],
      },
      "memory-transparency": {
        title: "Mostrar o que o modelo lembrou",
        homeSummary:
          "O SSE emite metadados de memória antes dos tokens para a interface abrir o painel “O que o Memora lembrou” na resposta atual.",
        context:
          "Memória em camadas é difícil de confiar se o produto nunca mostra quais trechos, resumo ou fatos do usuário entraram no prompt.",
        decision:
          "O stream emite um evento de memória logo após conversationReady e antes do primeiro token. O frontend guarda esses metadados na sessão ao vivo e abre um painel lateral com contagem de curto prazo, prévia do resumo, trechos de RAG e memórias do usuário. As configurações expõem interruptor de memória, instruções personalizadas e CRUD dos fatos salvos.",
        alternatives: [
          "Esconder a recuperação por completo atrás da resposta",
          "Persistir metadados de memória por mensagem numa tabela nova desde o primeiro dia",
        ],
        tradeoffs: [
          "Os chips de recall só sobrevivem para respostas da sessão atual, a menos que os metadados sejam persistidos depois",
          "A pessoa consegue inspecionar e editar o que o sistema sabe sobre ela",
        ],
      },
    },
    challenges: [
      {
        title: "Manter a recuperação relevante",
        description:
          "A busca vetorial top-K sempre devolve alguma coisa. Um limiar mínimo de similaridade cosseno é necessário para mensagens antigas irrelevantes ficarem fora do prompt.",
      },
    ],
    productionConcerns: [
      {
        title: "Falhas de memória não fatais",
        description:
          "Erros de embedding, resumo e extração são registrados e ignorados para a resposta do chat ainda completar. Sem chaves de API reais, o app roda em modo mock para trabalho ponta a ponta local.",
      },
    ],
    lessons: [
      "Contexto é orçamento: turnos recentes, trechos recuperados, um resumo comprimido e fatos duráveis ganham lugar por razões diferentes.",
      "Transparência na interface torna um sistema de memória em camadas inspecionável, em vez de mágico.",
    ],
    snippetCaptions: [
      "As quatro recuperações rodam em paralelo depois de um único embedding da consulta — a busca pgvector fica filtrada por conversationId; em seguida o prompt é montado numa ordem fixa.",
    ],
    flow: [
      {
        title: "Autenticar",
        explanation: "Cadastro/login com senhas em bcrypt e JWT. As preferências de perfil incluem memoryEnabled e customInstructions.",
      },
      {
        title: "Enviar mensagem",
        explanation: "O cliente posta no endpoint de chat por SSE. Uma conversa é criada na primeira mensagem.",
      },
      {
        title: "Montar contexto de memória",
        explanation: "Quatro camadas resolvem em paralelo: janela recente, resumo contínuo, recuperação com pgvector na mesma conversa e fatos de UserMemory entre conversas.",
      },
      {
        title: "Transmitir a resposta",
        explanation: "O SSE emite metadados de memória e depois os tokens. A interface pode abrir o painel de recall enquanto a resposta ainda está em streaming.",
      },
      {
        title: "Persistência em background",
        explanation: "Embeddings, resumo opcional e extração de UserMemory rodam de forma assíncrona depois do turno.",
      },
    ],
  },
}
