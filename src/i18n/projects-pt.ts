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
    solution: "",
    ownership:
      "Eu fiquei com o projeto inteiro, desde a modelagem do banco e a leitura dos relatórios até as telas que a equipe usa, as permissões e a publicação do sistema.",
    status:
      "A equipe usa o FélixHub no dia a dia da escola, com acesso restrito. Pelos prints dá para ver como o sistema funciona, e no GitHub deixei o código, as migrações do banco e o comando para rodar os testes.",
    cardStatus: "A equipe da escola usa o sistema internamente.",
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
