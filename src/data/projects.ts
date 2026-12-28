import type { L } from "../i18n/context"
import { ui } from "../i18n/ui"
import { projects } from "./content"

export type ProjectCategory = "ai" | "web" | "networks" | "java" | "python"

export type MoreProject = {
  id: string
  name: string
  description: L
  stack: string[]
  repo: string
  live?: string
  category: ProjectCategory
  image?: string
  imageFit?: "cover" | "contain"
  featured?: boolean
  badge?: L
}

export const projectCategories: { id: ProjectCategory; label: L }[] = [
  { id: "ai", label: ui.catAi },
  { id: "web", label: ui.catWeb },
  { id: "networks", label: ui.catNetworks },
  { id: "java", label: ui.catJava },
  { id: "python", label: ui.catPython },
]

export const githubProfile = "https://github.com/Limongi-lab"

const owner = "https://github.com/Limongi-lab"

export const allProjects: MoreProject[] = [
  {
    id: "guia-academico-ia",
    name: projects[0].name,
    description: projects[0].description,
    stack: projects[0].stack,
    repo: `${owner}/guia-academico-ia`,
    category: "ai",
    image: projects[0].image,
    featured: true,
  },
  {
    id: "ufu-mia",
    name: projects[1].name,
    description: projects[1].description,
    stack: projects[1].stack,
    repo: `${owner}/ufu.mia`,
    live: "https://ufumia.vercel.app/",
    category: "web",
    image: projects[1].image,
    featured: true,
  },
  {
    id: "laboratorio-cisco-bgp",
    name: "Laboratório Dual-ISP",
    description: {
      pt: "Laboratório de redes no Cisco Packet Tracer que simula uma empresa ligada a duas operadoras, com alta disponibilidade. Usa eBGP entre a empresa e as operadoras, rota estática flutuante de backup, OSPF, NAT Overload, VLANs com router-on-a-stick e ACL estendida entre departamentos.",
      en: "Network lab in Cisco Packet Tracer that simulates a company connected to two ISPs, with high availability. It uses eBGP between the company and the ISPs, a floating static backup route, OSPF, NAT Overload, VLANs with router-on-a-stick and an extended ACL between departments.",
    },
    stack: ["Cisco Packet Tracer", "eBGP", "OSPF", "NAT", "VLANs", "ACL"],
    repo: `${owner}/laboratorio-cisco-bgp`,
    category: "networks",
    image: "/projects/laboratorio-cisco-bgp.png",
    imageFit: "contain",
  },
  {
    id: "radar-vagas-jrdev",
    name: projects[2].name,
    description: projects[2].description,
    stack: projects[2].stack,
    repo: `${owner}/radar-vagas-jrdev`,
    category: "web",
    image: projects[2].image,
  },
  {
    id: "arcano-saber",
    name: projects[3].name,
    description: projects[3].description,
    stack: projects[3].stack,
    repo: projects[3].href,
    category: "web",
    image: projects[3].image,
  },
  {
    id: "portfolio",
    name: "Portfólio",
    description: {
      pt: "Este site. Feito em React e TypeScript com Vite e Tailwind CSS, com versão em português e inglês, modo simples e um modo rede no estilo Cisco Packet Tracer, com topologia clicável, terminal e calculadora de sub-redes.",
      en: "This website. Built with React and TypeScript using Vite and Tailwind CSS, in Portuguese and English, with a simple mode and a Cisco Packet Tracer style network mode, featuring a clickable topology, a terminal and a subnet calculator.",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    repo: `${owner}/portfolio`,
    live: "https://rafaellimongi.vercel.app/",
    category: "web",
  },
  {
    id: "dio-spring-boot-learning-track",
    name: "Trilha Spring Boot",
    description: {
      pt: "Trilha de estudos da DIO em Spring Boot, organizada em módulos: fundamentos de DDD, APIs REST com Spring Web, acesso a dados com MySQL, MongoDB, Redis e PostgreSQL, segurança com Spring Security, integração com Spring Cloud OpenFeign e um projeto final com Spring AI.",
      en: "DIO study track on Spring Boot, organized in modules: DDD fundamentals, REST APIs with Spring Web, data access with MySQL, MongoDB, Redis and PostgreSQL, security with Spring Security, integration with Spring Cloud OpenFeign and a final project with Spring AI.",
    },
    stack: ["Java", "Spring Boot", "Spring Data", "Spring Security", "Spring AI"],
    repo: `${owner}/dio-spring-boot-learning-track`,
    category: "java",
    badge: { pt: "Trilha de estudos (fork)", en: "Study track (fork)" },
  },
  {
    id: "bytebank-design-patterns-java",
    name: "ByteBank",
    description: {
      pt: "Projeto em Java puro, sem frameworks, que simula operações bancárias de uma conta digital (depósito, saque e PIX) aplicando três padrões de projeto do GoF: Singleton, Strategy e Facade.",
      en: "Pure Java project, with no frameworks, that simulates digital bank account operations (deposit, withdrawal and PIX) applying three GoF design patterns: Singleton, Strategy and Facade.",
    },
    stack: ["Java", "Design patterns", "Singleton", "Strategy", "Facade"],
    repo: `${owner}/bytebank-design-patterns-java`,
    category: "java",
  },
  {
    id: "caso-zero",
    name: "Caso Zero",
    description: {
      pt: "Protótipo que fiz para o Desafio de Inovação do estágio da YouShop. Parte de um relato vago e chega a um passo a passo que o QA consiga reproduzir: cria 5.000 jornadas aleatórias, compara com o motor de comissão e reduz o caso até o menor que ainda mostra o erro. Hoje funcionam a simulação e a redução, a leitura do ticket por IA ainda é uma etapa planejada.",
      en: "Prototype I built for the YouShop internship Innovation Challenge. It starts from a vague report and arrives at step-by-step instructions that QA can reproduce: it creates 5,000 random journeys, compares them with the commission engine and shrinks the case to the smallest one that still shows the bug. Simulation and shrinking work today, and reading the ticket with AI is a planned step.",
    },
    stack: ["Python"],
    repo: `${owner}/caso_zero`,
    category: "python",
    badge: { pt: "Protótipo", en: "Prototype" },
  },
  {
    id: "price-tracker",
    name: "Price Tracker",
    description: {
      pt: "Monitor de preços em Python. Coleta o preço de uma página por web scraping, salva no SQLite, mostra o histórico em gráfico e permite definir alertas de preço no terminal, com suporte a vários produtos.",
      en: "Price monitor in Python. It collects a page's price through web scraping, saves it to SQLite, shows the history in a chart and lets you set price alerts in the terminal, with support for multiple products.",
    },
    stack: ["Python", "SQLite", "BeautifulSoup", "Matplotlib", "Web scraping"],
    repo: `${owner}/price-tracker`,
    category: "python",
  },
  {
    id: "testes-com-manim",
    name: "Testes com Manim",
    description: {
      pt: "Materiais didáticos com a biblioteca Manim em Python: animações de Séries de Fourier, Somas de Riemann virando integrais, física e pêndulo duplo (teoria do caos). Notebook que roda no Google Colab.",
      en: "Teaching materials with the Manim library in Python: animations of Fourier series, Riemann sums turning into integrals, physics and the double pendulum (chaos theory). Notebook that runs on Google Colab.",
    },
    stack: ["Python", "Manim", "Jupyter", "Google Colab"],
    repo: `${owner}/Testes_com_Manim`,
    category: "python",
  },
  {
    id: "noite-estrelada",
    name: "Noite Estrelada ASCII",
    description: {
      pt: "Recria A Noite Estrelada, de Van Gogh, animada em ASCII colorido, com cara de terminal hacker. Feita em Python com pygame.",
      en: "Recreates Van Gogh's The Starry Night animated in colored ASCII, with a hacker terminal look. Made in Python with pygame.",
    },
    stack: ["Python", "pygame-ce", "NumPy"],
    repo: `${owner}/noite-estrelada`,
    category: "python",
  },
  {
    id: "trabalho-poo-etapa2",
    name: "Trabalho de POO, etapa 2",
    description: {
      pt: "Trabalho da disciplina de Programação Orientada a Objetos, feito em Java (etapa 2).",
      en: "Object-Oriented Programming coursework, written in Java (stage 2).",
    },
    stack: ["Java", "POO"],
    repo: `${owner}/Trabalho_poo_Etapa2`,
    category: "java",
    badge: { pt: "Trabalho da faculdade", en: "Coursework" },
  },
]
