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
  elidahub: {
    tagline:
      "Aplicação de gestão escolar para registros de alunos, conselhos de classe, intervenções e controle de acesso da equipe.",
    description:
      "Software independente para a Escola Estadual Profª. Maria Élida Dias Carvalho Pereira.",
    context:
      "A equipe escolar tocava registros de alunos, conselhos de classe e acompanhamento em planilhas, relatórios soltos e processos informais. A aplicação junta esses fluxos para a coordenação agir a partir de um único registro de aluno.",
    problem:
      "A equipe escolar tocava registros de alunos, conselhos de classe e acompanhamento em planilhas, relatórios soltos e processos informais.",
    solution:
      "A aplicação reúne registros de alunos, conselhos de classe e intervenções de acompanhamento num fluxo só, com permissões da equipe e auditoria administrativa.",
    ownership:
      "Sistema independente para uma escola pública específica. Eu desenhei e implementei o modelo de domínio, o controle de acesso, os fluxos escolares e o deploy.",
    status:
      "Em uso na escola para rotinas operacionais. A landing institucional pública ainda está em construção e não é um demo inspecionável do produto. Última revisão em setembro de 2026.",
    cardStatus: "Em uso na escola. A landing pública não é um demo do produto.",
    entryPoint: "Como modelei os fluxos escolares",
    heroAlt: "Painel do ÉlidaHub para registros de alunos e rotinas pedagógicas",
    architectureCaption:
      "O Next.js serve a superfície do produto. O PostgreSQL guarda registros de alunos, permissões e auditoria via Supabase.",
    nodeNotes: {
      next: "UI e rotas da aplicação",
      app: "Rotinas escolares e regras de acesso",
      data: "Registros, autenticação e auditoria",
    },
    decisions: {
      "school-workflows": {
        title: "Ligar os registros da escola aos fluxos que a equipe já executa",
        homeSummary:
          "O modelo conecta alunos, conselhos de classe, intervenções e papéis da equipe para o acompanhamento partir de um único registro.",
        context:
          "Frequência, avaliações, intervenções e conselhos de classe parecem ferramentas separadas até a coordenação precisar manter um aluno consistente em todos eles.",
        decision:
          "Modelar alunos, conselhos, intervenções, avaliações e papéis da equipe como registros relacionados, e só então construir telas em torno desses fluxos, não em torno de formulários isolados.",
        alternatives: [
          "Entregar primeiro um diretório de alunos e acrescentar conselho e intervenção depois",
          "Manter cada planilha como importação separada, sem identidade compartilhada de aluno",
        ],
        tradeoffs: [
          "Modelar o domínio demora mais do que entregar formulários isolados",
          "Um modelo guiado pelo fluxo é mais difícil de reaproveitar fora desta escola",
          "A equipe consegue ir de uma decisão de conselho a uma intervenção sem reconciliar arquivos na mão",
        ],
      },
      "access-audit": {
        title: "Fazer a permissão valer na escrita",
        homeSummary:
          "Coordenação, docentes e administração têm permissões diferentes; ações administrativas ficam registradas para revisão.",
        context:
          "O sistema guarda informação de aluno e é usado por pessoas com responsabilidades diferentes. Coordenação, docente e administração não devem ver nem alterar os mesmos registros.",
        decision:
          "Aplicar permissões por papel na camada da aplicação e registrar ações administrativas para revisão posterior. Migrations versionadas mantêm essas regras no código, e o Vitest cobre checagens automatizadas no build.",
        alternatives: [
          "Esconder controles só na interface e deixar o modelo de permissão para depois",
          "Dar a mesma escrita a toda a equipe para avançar mais rápido",
        ],
        tradeoffs: [
          "Cada fluxo novo precisa declarar quem pode ler e escrever",
          "O registro de auditoria complica o caminho de escrita",
          "Dado sensível de aluno não fica só na convenção",
        ],
      },
    },
    challenges: [
      {
        title: "Manter um único registro de aluno entre os fluxos",
        description:
          "Frequência, avaliações, intervenções e conselhos compartilham identidade. O difícil foi fazer esses processos atualizarem o mesmo aluno sem criar cópias paralelas da verdade.",
      },
    ],
    productionConcerns: [
      {
        title: "O que um visitante consegue inspecionar hoje",
        description:
          "A aplicação operacional é de uso interno na escola. O site público não é um demo funcional do produto. O GitHub tem o código, as migrations versionadas e o comando de teste.",
      },
    ],
    lessons: [
      "Sistema escolar falha quando o aluno existe em mais de um lugar ao mesmo tempo.",
      "Permissão só segura se rodar no caminho de escrita, não só na interface.",
    ],
  },
  edunex: {
    tagline: "Um backend em Go para gerir planos de aula e apoiar revisão assistida por IA.",
    description:
      "Backend pessoal em Go para armazenamento de planos de aula e núcleo hexagonal. A análise assíncrona por LLM está desenhada, não entregue.",
    context:
      "Revisão de planos de aula e registros escolares ainda vivem entre planilhas, PDFs e mensagens. O EduNex é um backend pessoal para esse fluxo: guardar documentos, deixar registros consultáveis e, depois, ligar revisão assistida por IA.",
    problem:
      "A revisão de plano de aula é pesada em documento e lenta quando depende de leitura manual e arquivo solto.",
    solution:
      "Uma API em Go com arquitetura hexagonal, PostgreSQL, autenticação e storage no Supabase, e upload de plano de aula. Análise assíncrona por LLM, persistência da análise e a interface Next.js continuam no plano.",
    ownership:
      "Projeto pessoal independente. Eu desenhei e implementei o backend em Go, o schema PostgreSQL, a autenticação e o armazenamento de planos de aula.",
    status:
      "Backend em desenvolvimento ativo. Autenticação e upload/storage de plano de aula funcionam hoje. Análise assíncrona por LLM, persistência da análise e a interface Next.js continuam planejadas. Última revisão em setembro de 2026, contra o README público.",
    cardStatus: "Autenticação e storage de plano de aula funcionam hoje. Análise por LLM ainda é plano.",
    entryPoint: "Por que a análise roda em jobs em background",
    heroAlt: "Arquitetura de backend do EduNex, da API ao PostgreSQL",
    architectureCaption:
      "A API HTTP permanece fina. A lógica de domínio fica no núcleo. PostgreSQL e Supabase Auth/Storage são adaptadores. O pipeline de LLM não entra neste diagrama porque ainda é plano.",
    nodeNotes: {
      api: "Fronteira HTTP",
      core: "Domínio e casos de uso",
      postgres: "Registros escolares e de documento",
      storage: "Arquivos de plano de aula",
    },
    decisions: {
      hexagonal: {
        title: "Manter a lógica de domínio independente da infraestrutura",
        homeSummary:
          "Arquitetura hexagonal mantém HTTP, PostgreSQL e storage atrás de ports, para o núcleo pedagógico não importar tipo de infraestrutura.",
        context:
          "O backend fala com cliente HTTP, PostgreSQL e Supabase. Se esses detalhes vazam para o domínio, cada troca de infraestrutura vira mudança de regra de negócio.",
        decision:
          "Manter os casos de uso no núcleo da aplicação, com HTTP, persistência e storage como adaptadores. As interfaces extras adicionam overhead, mas um provedor pode mudar sem mudar a interface do caso de uso.",
        alternatives: [
          "Organizar o serviço em torno de handlers HTTP e deixar modelos GORM atravessarem a API",
          "Adiar fronteiras até aparecer um segundo provedor",
        ],
        tradeoffs: [
          "Mais tipos do que um serviço centrado em handler",
          "Os primeiros endpoints demoram mais para escrever",
          "O teste de domínio pode rodar sem levantar HTTP nem o banco",
        ],
      },
      "async-ai": {
        title: "Pipeline assíncrono de análise (ainda no plano)",
        homeSummary:
          "O desenho previsto é aceitar o documento, persistir um job e analisar num worker. Esse pipeline ainda não está implementado.",
        context:
          "Analisar plano de aula depende de extração e de uma chamada a LLM. Esses passos são lentos e podem falhar. Colocá-los na requisição HTTP faria a API herdar a latência do modelo.",
        decision:
          "O caminho desenhado é: receber o documento pela API, persistir o trabalho e deixar um worker rodar extração e análise. O PostgreSQL é o store de job previsto porque o projeto já o opera. Claiming, retry e recuperação ainda não estão implementados.",
        alternatives: [
          "Chamar o modelo dentro da requisição HTTP quando a funcionalidade existir",
          "Introduzir um broker separado antes de existir worker",
        ],
        tradeoffs: [
          "O cliente vai precisar de um modelo de status de job, não de uma resposta síncrona única",
          "A semântica de fila terá de ser implementada, não herdada",
          "A API pode continuar responsiva se o modelo estiver lento, quando o worker existir",
        ],
      },
    },
    challenges: [
      {
        title: "Claim e recuperação de job (ainda no plano)",
        description:
          "Quando existirem workers, reivindicar um job precisará ser exclusivo e recuperável para o retry não analisar o mesmo plano duas vezes. Esse mecanismo ainda não está implementado.",
      },
    ],
    productionConcerns: [
      {
        title: "Caminho de retry previsto",
        description:
          "Chamada a LLM e extração de documento falham de jeitos ordinários. Política de retry, estado de falha e recuperação ainda precisam existir no código antes de isso poder ser descrito como feature de confiabilidade.",
      },
    ],
    lessons: [
      "Um README que ainda diz “planned” é a fonte da verdade, mesmo que o documento de arquitetura já descreva o pipeline-alvo.",
      "Fronteiras hexagonais valem assim que o teste precisa acertar um caso de uso sem a camada HTTP.",
    ],
    snippetCaptions: [
      "A porta de análise é a costura prevista para um adaptador de LLM. O adaptador em si não prova que a análise já roda.",
    ],
    flow: [
      {
        title: "Autenticar",
        explanation: "Implementado: a API valida um JWT do Supabase e trata o Supabase Auth como fonte da verdade.",
      },
      {
        title: "Envio do plano de aula",
        explanation: "Implementado: o arquivo vai para um bucket do Supabase e o acesso é por URL assinada.",
      },
      {
        title: "API HTTP",
        explanation: "Implementado: a API em Go valida a requisição e registra o documento.",
      },
      {
        title: "Registro persistido",
        explanation: "Implementado: metadados pedagógicos ficam no PostgreSQL para a requisição voltar sem chamada a modelo.",
      },
      {
        title: "Job de análise",
        explanation: "Planejado: linha de job durável, claiming exclusivo, extração, análise por LLM e resultado persistido.",
      },
    ],
  },
}
