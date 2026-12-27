import type { L, Lang } from "../i18n/context"

export const profile = {
  name: "Rafael Limongi",
  email: "limongifael@gmail.com",
  github: "https://github.com/Limongi-lab",
  linkedin: "https://linkedin.com/in/rafael-limongi",
}

export function gmailCompose(subject = "", body = "") {
  const q = new URLSearchParams({ view: "cm", fs: "1", to: profile.email })
  if (subject) q.set("su", subject)
  if (body) q.set("body", body)
  return `https://mail.google.com/mail/?${q.toString()}`
}

export type SkillGroup = "ai" | "backend" | "frontend" | "data" | "networks" | "practices" | "tools"

export type Skill = {
  name: string
  icon: string
  color: string
  kind: L
  group: SkillGroup
  label?: L
}

export const skillName = (skill: Skill, lang: Lang) => (skill.label ? skill.label[lang] : skill.name)

export const skillGroups: { id: SkillGroup; label: L }[] = [
  { id: "ai", label: { pt: "Inteligência artificial", en: "Artificial intelligence" } },
  { id: "backend", label: { pt: "Backend", en: "Backend" } },
  { id: "frontend", label: { pt: "Frontend", en: "Frontend" } },
  { id: "data", label: { pt: "Dados", en: "Data" } },
  { id: "networks", label: { pt: "Redes", en: "Networking" } },
  { id: "practices", label: { pt: "Práticas", en: "Practices" } },
  { id: "tools", label: { pt: "Ferramentas", en: "Tools" } },
]

const language: L = { pt: "Linguagem", en: "Language" }
const database: L = { pt: "Banco de dados", en: "Database" }

export const skills: Skill[] = [
  {
    name: "Inteligência Artificial (IA)",
    label: { pt: "Inteligência Artificial (IA)", en: "Artificial Intelligence (AI)" },
    icon: "FaMicrochip",
    color: "#EE6A3C",
    group: "ai",
    kind: { pt: "Fundamentos e aplicações", en: "Fundamentals and applications" },
  },
  {
    name: "Machine learning",
    icon: "FaGears",
    color: "#14B8A6",
    group: "ai",
    kind: { pt: "Aprendizado de máquina", en: "Learning from data" },
  },
  {
    name: "IA generativa",
    label: { pt: "IA generativa", en: "Generative AI" },
    icon: "FaWandMagicSparkles",
    color: "#EC4899",
    group: "ai",
    kind: { pt: "Geração de texto e conteúdo", en: "Text and content generation" },
  },
  { name: "LLMs", icon: "FaBrain", color: "#EE6A3C", group: "ai", kind: { pt: "Modelos de linguagem", en: "Language models" } },
  { name: "RAG", icon: "FaBookOpen", color: "#8B5CF6", group: "ai", kind: { pt: "Respostas com fontes", en: "Grounded answers" } },
  { name: "Embeddings", icon: "FaVectorSquare", color: "#3B82F6", group: "ai", kind: { pt: "Representação de texto", en: "Text representation" } },
  {
    name: "Busca vetorial",
    label: { pt: "Busca vetorial", en: "Vector search" },
    icon: "FaMagnifyingGlass",
    color: "#06B6D4",
    group: "ai",
    kind: { pt: "Recuperação de trechos", en: "Passage retrieval" },
  },
  { name: "Reranking", icon: "FaArrowDownWideShort", color: "#10B981", group: "ai", kind: { pt: "Reordenação de resultados", en: "Result reordering" } },
  {
    name: "Avaliação de IA",
    label: { pt: "Avaliação de IA", en: "AI evaluation" },
    icon: "FaClipboardCheck",
    color: "#F59E0B",
    group: "ai",
    kind: { pt: "Medição de qualidade", en: "Quality measurement" },
  },
  { name: "Gemini API", icon: "SiGooglegemini", color: "#8E75B2", group: "ai", kind: { pt: "API de LLM", en: "LLM API" } },
  {
    name: "AI Agents",
    icon: "FaRobot",
    color: "#6366F1",
    group: "ai",
    kind: { pt: "Agentes de IA", en: "Autonomous AI agents" },
  },

  { name: "Python", icon: "SiPython", color: "#3776AB", group: "backend", kind: language },
  { name: "FastAPI", icon: "SiFastapi", color: "#009688", group: "backend", kind: { pt: "Framework de APIs", en: "API framework" } },
  { name: "Django", icon: "SiDjango", color: "#44B78B", group: "backend", kind: { pt: "Framework web", en: "Web framework" } },
  { name: "Django REST Framework", icon: "SiDjango", color: "#A30000", group: "backend", kind: { pt: "APIs REST", en: "REST APIs" } },
  {
    name: "APIs REST",
    label: { pt: "APIs REST", en: "REST APIs" },
    icon: "FaPlug",
    color: "#EE6A3C",
    group: "backend",
    kind: { pt: "Arquitetura de APIs", en: "API architecture" },
  },
  { name: "Node.js", icon: "SiNodedotjs", color: "#83CD29", group: "backend", kind: { pt: "Ambiente de execução", en: "Runtime environment" } },
  { name: "Java", icon: "FaJava", color: "#F89820", group: "backend", kind: language },
  { name: "Spring", icon: "SiSpringboot", color: "#6DB33F", group: "backend", kind: { pt: "Framework Java (Spring Boot)", en: "Java framework (Spring Boot)" } },

  { name: "React", icon: "SiReact", color: "#61DAFB", group: "frontend", kind: { pt: "Biblioteca de interface", en: "UI library" } },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6", group: "frontend", kind: language },
  { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E", group: "frontend", kind: language },
  { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38BDF8", group: "frontend", kind: { pt: "Estilização", en: "Styling" } },
  { name: "Framer Motion", icon: "SiFramer", color: "#0055FF", group: "frontend", kind: { pt: "Animações", en: "Animations" } },

  { name: "SQL", icon: "FaDatabase", color: "#4479A1", group: "data", kind: language },
  { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1", group: "data", kind: database },
  { name: "pgvector", icon: "SiPostgresql", color: "#2F4F9E", group: "data", kind: { pt: "Extensão de busca vetorial", en: "Vector search extension" } },
  { name: "MongoDB", icon: "SiMongodb", color: "#47A248", group: "data", kind: { pt: "Banco NoSQL", en: "NoSQL database" } },
  { name: "SQLite", icon: "SiSqlite", color: "#3FA6E8", group: "data", kind: database },

  {
    name: "Redes de computadores",
    label: { pt: "Redes de computadores", en: "Computer networking" },
    icon: "FaNetworkWired",
    color: "#EE6A3C",
    group: "networks",
    kind: { pt: "Área de estudo", en: "Area of study" },
  },
  {
    name: "IPv4 e sub-redes",
    label: { pt: "IPv4 e sub-redes", en: "IPv4 and subnetting" },
    icon: "FaEthernet",
    color: "#3FA6E8",
    group: "networks",
    kind: { pt: "Endereçamento", en: "Addressing" },
  },
  {
    name: "VLANs e roteamento",
    label: { pt: "VLANs e roteamento", en: "VLANs and routing" },
    icon: "FaRoute",
    color: "#44B78B",
    group: "networks",
    kind: { pt: "Switching e roteamento", en: "Switching and routing" },
  },
  { name: "Cisco Packet Tracer", icon: "FaSitemap", color: "#049FD9", group: "networks", kind: { pt: "Simulação de redes", en: "Network simulation" } },

  {
    name: "Programação orientada a objetos",
    label: { pt: "Programação orientada a objetos", en: "Object-oriented programming" },
    icon: "FaCubes",
    color: "#F89820",
    group: "practices",
    kind: { pt: "Paradigma de programação", en: "Programming paradigm" },
  },
  { name: "TDD", icon: "FaFlaskVial", color: "#EE6A3C", group: "practices", kind: { pt: "Desenvolvimento guiado por testes", en: "Test-driven development" } },
  {
    name: "Testes automatizados",
    label: { pt: "Testes automatizados", en: "Automated testing" },
    icon: "FaCircleCheck",
    color: "#44B78B",
    group: "practices",
    kind: { pt: "Qualidade de código", en: "Code quality" },
  },
  {
    name: "Integração contínua",
    label: { pt: "Integração contínua", en: "Continuous integration" },
    icon: "FaArrowsRotate",
    color: "#3178C6",
    group: "practices",
    kind: { pt: "Automação de verificações", en: "Automated checks" },
  },

  { name: "Git", icon: "SiGit", color: "#F05033", group: "tools", kind: { pt: "Versionamento", en: "Version control" } },
  { name: "GitHub", icon: "SiGithub", color: "#181717", group: "tools", kind: { pt: "Hospedagem de código", en: "Code hosting" } },
  { name: "GitHub Actions", icon: "SiGithubactions", color: "#2088FF", group: "tools", kind: { pt: "CI/CD", en: "CI/CD" } },
  { name: "Docker", icon: "SiDocker", color: "#2496ED", group: "tools", kind: { pt: "Containers", en: "Containers" } },
  { name: "pytest", icon: "SiPytest", color: "#0A9EDC", group: "tools", kind: { pt: "Testes em Python", en: "Python testing" } },
  { name: "Vitest", icon: "SiVitest", color: "#6E9F18", group: "tools", kind: { pt: "Testes no frontend", en: "Frontend testing" } },
  { name: "uv", icon: "SiUv", color: "#DE5FE9", group: "tools", kind: { pt: "Gerenciador de pacotes Python", en: "Python package manager" } },
  { name: "Swagger", icon: "SiSwagger", color: "#6BA81E", group: "tools", kind: { pt: "Documentação de API", en: "API documentation" } },
  { name: "Cloudinary", icon: "SiCloudinary", color: "#3448C5", group: "tools", kind: { pt: "Armazenamento de imagens", en: "Image storage" } },
  { name: "Render", icon: "SiRender", color: "#1E9E7F", group: "tools", kind: { pt: "Hospedagem de backend", en: "Backend hosting" } },
  { name: "Vercel", icon: "SiVercel", color: "#000000", group: "tools", kind: { pt: "Hospedagem de frontend", en: "Frontend hosting" } },
  {
    name: "Pacote Office",
    label: { pt: "Pacote Office", en: "Microsoft Office" },
    icon: "FaFileLines",
    color: "#D83B01",
    group: "tools",
    kind: { pt: "Documentos e planilhas", en: "Documents and spreadsheets" },
  },
]

export type Project = {
  name: string
  description: L
  stack: string[]
  href: string
  image: string
  featured?: boolean
  wide?: boolean
}

export const projects: Project[] = [
  {
    name: "Guia Acadêmico IA",
    description: {
      pt: "Assistente RAG sobre as normas da graduação da UFU e da UNIUBE. Responde dúvidas sobre trancamento, estágio e aproveitamento de estudos citando artigo e página, e recusa quando a norma não cobre a pergunta. Pipeline completo, com busca vetorial, reranker e validação das citações, avaliado em conjuntos separados de desenvolvimento e teste: 19 de 30 perguntas com a fonte certa e 5 de 5 recusas corretas. Projeto de portfólio, não é canal oficial.",
      en: "RAG assistant about the undergraduate rules of UFU and UNIUBE. It answers questions about course suspension, internships and credit transfer citing article and page, and refuses when the rules do not cover the question. Full pipeline with vector search, reranker and citation validation, evaluated on separate development and test sets: 19 of 30 questions with the right source and 5 of 5 correct refusals. Portfolio project, not an official channel.",
    },
    stack: ["RAG", "FastAPI", "PostgreSQL + pgvector", "Gemini API", "React", "Docker"],
    href: "https://github.com/Limongi-lab/guia-academico-ia",
    image: "/projects/guia-academico-ia.png",
    featured: true,
    wide: true,
  },
  {
    name: "UFU Mia",
    description: {
      pt: "Site e painel de gestão do Projeto Mia, extensão da UFU de resgate e adoção de gatos, no ar e usado pela equipe. A equipe cadastra os gatos e edita textos e contatos sozinha, sem depender de suporte técnico. API somente leitura com limite de requisições, painel com bloqueio por tentativas de login e varredura automática de vazamentos de segredos.",
      en: "Website and management panel of Projeto Mia, a UFU outreach program for cat rescue and adoption, live and used by the team. The team registers the cats and edits texts and contacts on its own, without technical support. Read-only API with rate limiting, an admin panel with login lockout and automatic scanning for leaked secrets.",
    },
    stack: [
      "Django REST Framework",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Cloudinary",
      "Tailwind CSS",
      "Framer Motion",
      "GitHub Actions",
      "Vercel",
      "Render",
    ],
    href: "https://ufumia.vercel.app/",
    image: "/projects/ufu-mia.png",
    featured: true,
  },
  {
    name: "Radar de Vagas Jr Dev",
    description: {
      pt: "API que coleta vagas reais de dev júnior (Remotive e Adzuna), extrai as tecnologias mais pedidas e calcula o gap entre o mercado e um perfil técnico, com dashboard para acompanhar a demanda ao longo do tempo.",
      en: "API that collects real junior dev job postings (Remotive and Adzuna), extracts the most requested technologies and calculates the gap between the market and a technical profile, with a dashboard to track demand over time.",
    },
    stack: ["Django REST Framework", "PostgreSQL", "Docker", "pytest", "GitHub Actions", "Swagger", "Chart.js"],
    href: "https://github.com/Limongi-lab/radar-vagas-jrdev",
    image: "/projects/radar-vagas.png",
  },
  {
    name: "Arcano Saber",
    description: {
      pt: "Plataforma educacional com narrativa em RPG, sistema de XP e avaliação de respostas por IA. Apresentada na Mostratec da UNIUBE.",
      en: "Educational platform with an RPG narrative, XP system and AI-graded answers. Presented at UNIUBE's Mostratec.",
    },
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Groq / LLaMA", "Resend"],
    href: "https://github.com/Gustacraft45/Plataforma_ebook",
    image: "/projects/arcano-saber.png",
  },
]

export type Certificate = {
  title: L
  issuer: L
  image?: string
}

const bradesco: L = {
  pt: "Fundação Bradesco (Escola Virtual)",
  en: "Fundação Bradesco (Virtual School)",
}

export const certificates: Certificate[] = [
  {
    title: { pt: "Itaú - Java com Inteligência Artificial", en: "Itaú - Java with Artificial Intelligence" },
    issuer: { pt: "Itaú e DIO (45 horas)", en: "Itaú and DIO (45 hours)" },
    image: "/certs/itau-dio-java-ia.png",
  },
  {
    title: { pt: "Capacita+: Construa com o Gemini", en: "Capacita+: Build with Gemini" },
    issuer: { pt: "Google Cloud", en: "Google Cloud" },
    image: "/certs/google-capacita.png",
  },
  {
    title: {
      pt: "Simplifica Inteligência Artificial Express",
      en: "Simplifica Artificial Intelligence Express",
    },
    issuer: { pt: "Simplifica Treinamentos", en: "Simplifica Treinamentos" },
    image: "/certs/simplifica-ia.png",
  },
  {
    title: { pt: "SiSconec.TA 2026", en: "SiSconec.TA 2026" },
    issuer: { pt: "Extensão UFU (FEMEC)", en: "UFU Extension Program (FEMEC)" },
    image: "/certs/ufu-sisconecta.png",
  },
  {
    title: {
      pt: "Animação Matemática com a Biblioteca Manim em Python",
      en: "Mathematical Animation with the Manim Library in Python",
    },
    issuer: { pt: "Extensão UFU (IME)", en: "UFU Extension Program (IME)" },
    image: "/certs/ufu-manim.png",
  },
  {
    title: { pt: "Introdução à Administração", en: "Introduction to Business Administration" },
    issuer: bradesco,
    image: "/certs/bradesco-administracao.png",
  },
  {
    title: {
      pt: "Introdução à Programação Orientada a Objetos (POO)",
      en: "Introduction to Object-Oriented Programming (OOP)",
    },
    issuer: bradesco,
    image: "/certs/bradesco-poo-intro.png",
  },
  {
    title: {
      pt: "Crie um site simples usando HTML, CSS e JavaScript",
      en: "Build a Simple Website with HTML, CSS and JavaScript",
    },
    issuer: bradesco,
    image: "/certs/bradesco-html-css-js.png",
  },
  {
    title: {
      pt: "Desenvolvimento Orientado a Objetos utilizando Python",
      en: "Object-Oriented Development with Python",
    },
    issuer: bradesco,
    image: "/certs/bradesco-poo-python.png",
  },
  {
    title: {
      pt: "Projeto completo Python com estruturas de dados",
      en: "Complete Python Project with Data Structures",
    },
    issuer: bradesco,
    image: "/certs/bradesco-projeto-estruturas.png",
  },
]

export type JourneyItem = {
  kind: "education" | "experience"
  period: L
  title: L
  place: string
  description?: L
}

export const journey: JourneyItem[] = [
  {
    kind: "experience",
    period: { pt: "12/2025 – 06/2026", en: "Dec 2025 – Jun 2026" },
    title: { pt: "Estágio comercial (SDR)", en: "Commercial internship (SDR)" },
    place: "Septem Capulus",
    description: {
      pt: "Prospecção ativa e qualificação de leads para o mercado jurídico, com segmentação de perfil e abordagem personalizada por canais digitais. Bati as metas mensais de prospecção de forma consistente.",
      en: "Active prospecting and lead qualification for the legal market, with profile segmentation and personalized outreach through digital channels. I consistently hit the monthly prospecting goals.",
    },
  },
  {
    kind: "education",
    period: { pt: "2024 – 2028", en: "2024 – 2028" },
    title: { pt: "Engenharia de Computação", en: "Computer Engineering" },
    place: "UNIUBE",
  },
  {
    kind: "education",
    period: { pt: "2023 – 2028", en: "2023 – 2028" },
    title: { pt: "Gestão da Informação", en: "Information Management" },
    place: "UFU",
  },
]

export const typedWords: Record<Lang, string[]> = {
  pt: ["Fullstack", "IA", "RAG", "Backend", "Redes", "Django+React", "Automação", "Dados"],
  en: ["Fullstack", "AI", "RAG", "Backend", "Networking", "Django+React", "Automation", "Data"],
}
