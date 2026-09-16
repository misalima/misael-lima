import type { Project } from "@/content/types"

type ProjectText = Pick<
  Project,
  "tagline" | "description" | "context" | "problem" | "solution" | "lessons"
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
    tagline: "Plataforma de gestão educacional para rotinas reais de escola.",
    description:
      "Uma plataforma de gestão educacional usada no dia a dia da escola, de matrícula ao acompanhamento pedagógico.",
    context:
      "As equipes escolares tocavam a operação em planilhas, relatórios soltos e processos informais. Informação de alunos, turmas e acompanhamento existia, mas estava fragmentada e difícil de usar.",
    problem:
      "Informação escolar e fluxos pedagógicos estavam espalhados entre planilhas, relatórios e processos desconectados.",
    solution:
      "Uma plataforma web cobrindo gestão de alunos, painéis pedagógicos, conselhos de classe, intervenções, avaliações, rotinas de frequência, controle de acesso e auditoria.",
    heroAlt: "Painel do ÉlidaHub para registros de alunos e rotinas pedagógicas",
    galleryAlts: [
      "Registros de alunos e visão de turmas no ÉlidaHub",
      "Interface de acompanhamento pedagógico no ÉlidaHub",
    ],
    architectureCaption:
      "Aplicação e dados ficam próximos: o produto é uma aplicação Next.js sobre PostgreSQL.",
    nodeNotes: {
      next: "UI e rotas da aplicação",
      app: "Rotinas escolares e regras de acesso",
      data: "Registros, autenticação e auditoria",
    },
    decisions: {
      "school-workflows": {
        title: "Modelar no software o jeito como a escola já trabalha",
        homeSummary:
          "O domínio foi modelado em torno de como a escola opera de fato, não em torno de telas genéricas de CRUD.",
        context:
          "A primeira versão do problema não era a falta de um banco. Era operacional: conselho de classe, intervenção, frequência e acompanhamento já existiam como processo, só não como sistema coerente.",
        decision:
          "Modelar o produto a partir das rotinas da escola e só então mapear isso para registros, permissões e painéis. A tela existe para sustentar um processo, não o contrário.",
        alternatives: [
          "Começar por um CRUD genérico de aluno e adicionar relatórios depois",
          "Digitalizar cada planilha como um módulo isolado",
        ],
        tradeoffs: [
          "Modelar o domínio demora mais do que entregar formulários isolados",
          "Um desenho guiado pelo fluxo é mais difícil de reaproveitar fora da educação",
          "O produto fica mais perto de como as pessoas realmente trabalham",
        ],
      },
      "access-audit": {
        title: "Tratar controle de acesso e auditoria como requisito de produto",
        homeSummary:
          "Acesso por papel e rastreabilidade entraram no desenho do sistema, não como camada posterior.",
        context:
          "Sistema de escola guarda dado sensível de aluno e é usado por pessoas com responsabilidades diferentes. Coordenação, docente e administração não devem ver nem alterar as mesmas coisas.",
        decision:
          "Fazer controle de acesso e auditoria parte de primeira classe da aplicação: papéis limitam o que pode ser feito, e ações importantes podem ser rastreadas.",
        alternatives: [
          "Um login compartilhado para a equipe da escola",
          "Deixar auditoria para depois das rotinas operacionais",
        ],
        tradeoffs: [
          "Modelo de permissão adiciona complexidade em cada funcionalidade",
          "Auditoria precisa entrar na escrita, não ser remendada na interface",
          "O risco operacional de um sistema escolar diminui",
        ],
      },
      "supabase-delivery": {
        title: "Levar um sistema escolar a produção com Next.js e Supabase",
        homeSummary:
          "A stack privilegiou uma superfície de produto coerente e um PostgreSQL gerenciado, em vez de fatiar serviços cedo demais.",
        context:
          "O sistema precisava ser usado, não só demonstrado. Isso pedia autenticação, modelo relacional e uma interface que a equipe da escola conseguisse operar.",
        decision:
          "Usar Next.js na superfície do produto e Supabase/PostgreSQL para dados, autenticação e persistência, para o sistema chegar a produção como uma aplicação só.",
        alternatives: [
          "Um serviço de API separado desde o primeiro dia",
          "Uma ferramenta escolar mais leve, no-code",
        ],
        tradeoffs: [
          "A lógica da aplicação fica mais perto da camada de produto do que num backend dedicado",
          "Trocar a camada de dados depois exigiria uma extração explícita",
          "A superfície operacional permanece menor num sistema de um produto só",
        ],
      },
    },
    challenges: [
      {
        title: "Transformar processos escolares fragmentados num modelo só",
        description:
          "Frequência, avaliações, intervenções e conselhos de classe parecem ferramentas separadas até você precisar manter o registro de um aluno consistente entre elas.",
      },
    ],
    productionConcerns: [
      {
        title: "Quem pode ver e alterar dado de aluno",
        description:
          "Produto de escola não termina quando as telas funcionam. Regra de acesso e rastreabilidade têm que aguentar uso real da equipe.",
      },
    ],
    lessons: [
      "Software para escola falha quando ignora o fluxo que já existe na instituição.",
      "Permissão e trilha de auditoria são parte do produto, não extra de infraestrutura.",
    ],
  },
  edunex: {
    tagline:
      "Uma plataforma para rotinas de coordenação pedagógica, com backend em Go e análise assistida por IA.",
    description:
      "Uma plataforma para melhorar o fluxo de coordenação pedagógica, explorando arquitetura de backend e análise de documentos com IA.",
    context:
      "Coordenação pedagógica revisa plano de aula, acompanha aluno e tenta manter processo institucional alinhado. Isso fica lento quando depende de leitura manual e arquivo solto. O EduNex é onde esse problema operacional encontra arquitetura de backend e IA aplicada.",
    problem:
      "O trabalho de revisão pedagógica é pesado em documento, difícil de padronizar e lento demais para o calendário escolar quando é feito só no braço.",
    solution:
      "Um backend em Go com arquitetura hexagonal, PostgreSQL, processamento assíncrono em background e análise de planos de aula assistida por LLM, com interface Next.js para o fluxo de coordenação.",
    heroAlt: "Arquitetura do EduNex: API, núcleo da aplicação, PostgreSQL e processamento de IA",
    galleryAlts: [
      "Arquitetura de backend do EduNex, da API aos workers",
      "Fluxo de análise de plano de aula no EduNex",
    ],
    architectureCaption:
      "A API HTTP permanece fina. A lógica de domínio fica no núcleo, com PostgreSQL e o provedor de IA atrás de fronteiras explícitas.",
    nodeNotes: {
      next: "Interface de coordenação",
      api: "Fronteira HTTP",
      core: "Domínio e casos de uso",
      postgres: "Estado e registros de job",
      ai: "Análise por LLM",
      jobs: "Pipeline assíncrono de documento",
    },
    decisions: {
      hexagonal: {
        title: "Manter a lógica de domínio independente da infraestrutura",
        homeSummary:
          "Arquitetura hexagonal isola o domínio para que HTTP, PostgreSQL e o provedor de IA continuem adaptadores substituíveis.",
        context:
          "O sistema fala com cliente HTTP, PostgreSQL e um provedor de LLM. Se esses detalhes vazam para o domínio, cada troca de infraestrutura vira mudança de regra de negócio.",
        decision:
          "Usar arquitetura hexagonal: o núcleo da aplicação dono dos casos de uso, enquanto HTTP, persistência e o provedor de IA ficam atrás de ports and adapters.",
        alternatives: [
          "Um serviço em camadas com tipos de SQL e HTTP nos mesmos arquivos",
          "Uma estrutura guiada pelo framework, organizada em torno de handlers",
        ],
        tradeoffs: [
          "Mais tipos e fronteiras do que um CRUD simples",
          "Mais lento nos primeiros endpoints, mais rápido quando o provedor muda",
          "O teste pode mirar o domínio sem levantar infraestrutura",
        ],
      },
      "async-ai": {
        title: "Desenhar o processamento de IA de forma assíncrona",
        homeSummary:
          "A análise por LLM roda em job de background para a requisição HTTP não ficar aberta à latência, ao retry ou à recuperação do modelo.",
        context:
          "Analisar plano de aula depende de extração de documento e de uma chamada a LLM. Esses passos são lentos, podem falhar e não deveriam ditar a vida de uma requisição HTTP.",
        decision:
          "Receber o documento pela API, criar um job e deixar um worker rodar extração e análise de forma assíncrona. O cliente lê o resultado quando estiver pronto.",
        alternatives: [
          "Rodar a chamada ao LLM dentro da requisição HTTP",
          "Empurrar o trabalho para um produto de fila dedicado logo de cara",
        ],
        tradeoffs: [
          "O cliente precisa de um modelo de status de job, não de uma resposta síncrona única",
          "Workers precisam de idempotência e comportamento de retry",
          "A API continua responsiva quando o modelo está lento ou indisponível",
        ],
      },
      "pg-jobs": {
        title: "Por que jobs no PostgreSQL",
        homeSummary:
          "Os jobs moram no PostgreSQL primeiro: duráveis, inspecionáveis e alinhados com a stack que o projeto já opera.",
        context:
          "O sistema já dependia de PostgreSQL. Introduzir um broker separado adicionaria peça móvel antes de o volume justificar.",
        decision:
          "Persistir jobs no PostgreSQL e ter workers reivindicando e processando. Durabilidade e simplicidade operacional importavam mais do que throughput máximo nessa fase.",
        alternatives: ["Listas ou streams no Redis", "Uma fila hospedada, como SQS"],
        tradeoffs: [
          "O throughput fica limitado ao que o PostgreSQL consegue travar e atualizar com folga",
          "A semântica de fila precisa ser implementada, não herdada",
          "A operação permanece na infraestrutura que o projeto já roda",
        ],
      },
    },
    challenges: [
      {
        title: "Evitar processamento duplicado em background",
        description:
          "Workers podem se sobrepor, retries podem repetir, e um plano de aula não pode ser analisado duas vezes como se fossem dois jobs. Reivindicar o job precisa ser exclusivo e recuperável.",
      },
    ],
    productionConcerns: [
      {
        title: "Estratégia de retry e recuperação",
        description:
          "Chamada a LLM e extração de documento falham de jeitos ordinários. O job precisa de retry definido, estado de falha visível e um jeito de retomar sem corromper resultado.",
      },
    ],
    lessons: [
      "Se o modelo está no caminho da requisição, a API herda a latência e os modos de falha do modelo.",
      "Fronteiras hexagonais mais valem no momento em que você precisa trocar um provedor ou testar um caso de uso isolado.",
    ],
    snippetCaptions: ["O domínio depende de uma porta de análise, não de um fornecedor específico de LLM."],
    flow: [
      {
        title: "Envio do plano de aula",
        explanation: "A coordenação envia um documento pela interface do produto.",
      },
      {
        title: "API HTTP",
        explanation: "A API em Go valida a requisição e registra o trabalho a ser feito.",
      },
      {
        title: "Job criado",
        explanation: "Uma linha de job durável é gravada para a requisição voltar sem esperar o modelo.",
      },
      {
        title: "Worker em background",
        explanation: "Um worker reivindica o job. A reivindicação precisa ser exclusiva para não duplicar processamento.",
      },
      {
        title: "Extração do documento",
        explanation: "O arquivo vira texto que o restante do pipeline consegue usar.",
      },
      {
        title: "Análise por LLM",
        explanation: "O adaptador de análise chama o modelo. Falha aqui deve retentar no nível do job.",
      },
      {
        title: "Resultado persistido",
        explanation: "O resultado estruturado é gravado e o job marcado como completo para a UI ler.",
      },
    ],
  },
  next: {
    tagline: "Um estudo de caso futuro, reservado para trabalho que já dá para escrever.",
    description:
      "Este espaço fica vazio até existir outro sistema com problema real, arquitetura clara e preocupações de produção que valham a pena explicar.",
    context: "",
    problem: "",
    solution: "",
    heroAlt: "Espaço reservado para um projeto futuro",
  },
}
