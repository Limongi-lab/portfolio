import type { L } from "../i18n/context"
import { ui } from "../i18n/ui"
import { projects } from "./content"

export type ProjectCategory = "ai" | "web" | "networks" | "java" | "python"

export type MoreProject = {
  id: string
  name: L
  description: L
  stack: string[]
  repo: string
  live?: string
  categories: ProjectCategory[]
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

const same = (name: string): L => ({ pt: name, en: name, es: name })

export const allProjects: MoreProject[] = [
  {
    id: "guia-academico-ia",
    name: same(projects[0].name),
    description: projects[0].description,
    stack: projects[0].stack,
    repo: `${owner}/guia-academico-ia`,
    categories: ["ai"],
    image: projects[0].image,
    featured: true,
  },
  {
    id: "ufu-mia",
    name: same(projects[1].name),
    description: projects[1].description,
    stack: projects[1].stack,
    repo: `${owner}/ufu.mia`,
    live: "https://ufumia.vercel.app/",
    categories: ["web"],
    image: projects[1].image,
    featured: true,
  },
  {
    id: "laboratorio-cisco-bgp",
    name: { pt: "Laboratório Dual-ISP", en: "Dual-ISP Lab", es: "Laboratorio Dual-ISP" },
    description: {
      pt: "Laboratório de redes no Cisco Packet Tracer que simula uma empresa ligada a duas operadoras, com alta disponibilidade. Usa eBGP entre a empresa e as operadoras, rota estática flutuante de backup, OSPF, NAT Overload, VLANs com router-on-a-stick e ACL estendida entre departamentos.",
      en: "Network lab in Cisco Packet Tracer that simulates a company connected to two ISPs, with high availability. It uses eBGP between the company and the ISPs, a floating static backup route, OSPF, NAT Overload, VLANs with router-on-a-stick and an extended ACL between departments.",
      es: "Laboratorio de redes en Cisco Packet Tracer que simula una empresa conectada a dos proveedores de internet, con alta disponibilidad. Usa eBGP entre la empresa y los proveedores, una ruta estática flotante de respaldo, OSPF, NAT Overload, VLANs con router-on-a-stick y una ACL extendida entre departamentos.",
    },
    stack: ["Cisco Packet Tracer", "eBGP", "OSPF", "NAT", "VLANs", "ACL"],
    repo: `${owner}/laboratorio-cisco-bgp`,
    categories: ["networks"],
    image: "/projects/laboratorio-cisco-bgp.png",
    imageFit: "contain",
  },
  {
    id: "radar-vagas-jrdev",
    name: same(projects[2].name),
    description: projects[2].description,
    stack: projects[2].stack,
    repo: `${owner}/radar-vagas-jrdev`,
    categories: ["web"],
    image: projects[2].image,
  },
  {
    id: "arcano-saber",
    name: same(projects[3].name),
    description: projects[3].description,
    stack: projects[3].stack,
    repo: projects[3].href,
    categories: ["web", "ai"],
    image: projects[3].image,
  },
  {
    id: "portfolio",
    name: { pt: "Portfólio", en: "Portfolio", es: "Portafolio" },
    description: {
      pt: "Este site. Feito em React e TypeScript com Vite e Tailwind CSS, em português, inglês e espanhol, modo simples e um modo rede no estilo Cisco Packet Tracer, com topologia clicável, terminal e calculadora de sub-redes.",
      en: "This website. Built with React and TypeScript using Vite and Tailwind CSS, in Portuguese, English and Spanish, with a simple mode and a Cisco Packet Tracer style network mode, featuring a clickable topology, a terminal and a subnet calculator.",
      es: "Este sitio web. Hecho con React y TypeScript usando Vite y Tailwind CSS, en portugués, inglés y español, con un modo simple y un modo red al estilo Cisco Packet Tracer, con topología clicable, terminal y calculadora de subredes.",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    repo: `${owner}/portfolio`,
    live: "https://rafaellimongi.vercel.app/",
    categories: ["web"],
    image: "/projects/portfolio.webp",
  },
  {
    id: "dio-spring-boot-learning-track",
    name: { pt: "Trilha Spring Boot", en: "Spring Boot Track", es: "Ruta Spring Boot" },
    description: {
      pt: "Trilha de estudos da DIO em Spring Boot, organizada em módulos: fundamentos de DDD, APIs REST com Spring Web, acesso a dados com MySQL, MongoDB, Redis e PostgreSQL, segurança com Spring Security, integração com Spring Cloud OpenFeign e um projeto final com Spring AI.",
      en: "DIO study track on Spring Boot, organized in modules: DDD fundamentals, REST APIs with Spring Web, data access with MySQL, MongoDB, Redis and PostgreSQL, security with Spring Security, integration with Spring Cloud OpenFeign and a final project with Spring AI.",
      es: "Ruta de estudio de la DIO sobre Spring Boot, organizada en módulos: fundamentos de DDD, APIs REST con Spring Web, acceso a datos con MySQL, MongoDB, Redis y PostgreSQL, seguridad con Spring Security, integración con Spring Cloud OpenFeign y un proyecto final con Spring AI.",
    },
    stack: ["Java", "Spring Boot", "Spring Data", "Spring Security", "Spring AI"],
    repo: `${owner}/dio-spring-boot-learning-track`,
    categories: ["java"],
    image: "/projects/spring-track.webp",
    badge: { pt: "Trilha de estudos (fork)", en: "Study track (fork)", es: "Ruta de estudio (fork)" },
  },
  {
    id: "bytebank-design-patterns-java",
    name: same("ByteBank"),
    description: {
      pt: "Projeto em Java puro, sem frameworks, que simula operações bancárias de uma conta digital (depósito, saque e PIX) aplicando três padrões de projeto do GoF: Singleton, Strategy e Facade.",
      en: "Pure Java project, with no frameworks, that simulates digital bank account operations (deposit, withdrawal and PIX) applying three GoF design patterns: Singleton, Strategy and Facade.",
      es: "Proyecto en Java puro, sin frameworks, que simula operaciones bancarias de una cuenta digital (depósito, retiro y PIX) aplicando tres patrones de diseño del GoF: Singleton, Strategy y Facade.",
    },
    stack: ["Java", "Design patterns", "Singleton", "Strategy", "Facade"],
    repo: `${owner}/bytebank-design-patterns-java`,
    categories: ["java"],
    image: "/projects/bytebank.webp",
  },
  {
    id: "caso-zero",
    name: same("Caso Zero"),
    description: {
      pt: "Protótipo que fiz para o Desafio de Inovação do estágio da YouShop. Parte de um relato vago e chega a um passo a passo que o QA consiga reproduzir: cria 5.000 jornadas aleatórias, compara com o motor de comissão e reduz o caso até o menor que ainda mostra o erro. Hoje funcionam a simulação e a redução, a leitura do ticket por IA ainda é uma etapa planejada.",
      en: "Prototype I built for the YouShop internship Innovation Challenge. It starts from a vague report and arrives at step-by-step instructions that QA can reproduce: it creates 5,000 random journeys, compares them with the commission engine and shrinks the case to the smallest one that still shows the bug. Simulation and shrinking work today, and reading the ticket with AI is a planned step.",
      es: "Prototipo que hice para el Desafío de Innovación de las prácticas de YouShop. Parte de un reporte vago y llega a un paso a paso que el QA pueda reproducir: crea 5.000 recorridos aleatorios, los compara con el motor de comisiones y reduce el caso hasta el más pequeño que aún muestra el error. Hoy funcionan la simulación y la reducción, y la lectura del ticket con IA es una etapa planificada.",
    },
    stack: ["Python"],
    repo: `${owner}/caso_zero`,
    categories: ["python"],
    image: "/projects/caso-zero.webp",
    badge: { pt: "Protótipo", en: "Prototype", es: "Prototipo" },
  },
  {
    id: "price-tracker",
    name: same("Price Tracker"),
    description: {
      pt: "Monitor de preços em Python. Coleta o preço de uma página por web scraping, salva no SQLite, mostra o histórico em gráfico e permite definir alertas de preço no terminal, com suporte a vários produtos.",
      en: "Price monitor in Python. It collects a page's price through web scraping, saves it to SQLite, shows the history in a chart and lets you set price alerts in the terminal, with support for multiple products.",
      es: "Monitor de precios en Python. Recopila el precio de una página mediante web scraping, lo guarda en SQLite, muestra el historial en un gráfico y permite definir alertas de precio en la terminal, con soporte para varios productos.",
    },
    stack: ["Python", "SQLite", "BeautifulSoup", "Matplotlib", "Web scraping"],
    repo: `${owner}/price-tracker`,
    categories: ["python"],
    image: "/projects/price-tracker.webp",
  },
  {
    id: "testes-com-manim",
    name: { pt: "Testes com Manim", en: "Manim Experiments", es: "Pruebas con Manim" },
    description: {
      pt: "Materiais didáticos com a biblioteca Manim em Python: animações de Séries de Fourier, Somas de Riemann virando integrais, física e pêndulo duplo (teoria do caos). Notebook que roda no Google Colab.",
      en: "Teaching materials with the Manim library in Python: animations of Fourier series, Riemann sums turning into integrals, physics and the double pendulum (chaos theory). Notebook that runs on Google Colab.",
      es: "Material didáctico con la biblioteca Manim en Python: animaciones de series de Fourier, sumas de Riemann convirtiéndose en integrales, física y péndulo doble (teoría del caos). Notebook que funciona en Google Colab.",
    },
    stack: ["Python", "Manim", "Jupyter", "Google Colab"],
    repo: `${owner}/Testes_com_Manim`,
    categories: ["python"],
    image: "/projects/manim.webp",
  },
  {
    id: "noite-estrelada",
    name: { pt: "Noite Estrelada ASCII", en: "Starry Night ASCII", es: "Noche Estrellada ASCII" },
    description: {
      pt: "Recria A Noite Estrelada, de Van Gogh, animada em ASCII colorido, com cara de terminal hacker. Feita em Python com pygame.",
      en: "Recreates Van Gogh's The Starry Night animated in colored ASCII, with a hacker terminal look. Made in Python with pygame.",
      es: "Recrea La noche estrellada, de Van Gogh, animada en ASCII de colores, con aspecto de terminal hacker. Hecha en Python con pygame.",
    },
    stack: ["Python", "pygame-ce", "NumPy"],
    repo: `${owner}/noite-estrelada`,
    categories: ["python"],
    image: "/projects/noite-estrelada.webp",
  },
  {
    id: "trabalho-poo-etapa2",
    name: { pt: "Trabalho de POO, etapa 2", en: "OOP Coursework, stage 2", es: "Trabajo de POO, etapa 2" },
    description: {
      pt: "Trabalho da disciplina de Programação Orientada a Objetos, feito em Java (etapa 2).",
      en: "Object-Oriented Programming coursework, written in Java (stage 2).",
      es: "Trabajo de la asignatura de Programación Orientada a Objetos, hecho en Java (etapa 2).",
    },
    stack: ["Java", "POO"],
    repo: `${owner}/Trabalho_poo_Etapa2`,
    categories: ["java"],
    image: "/projects/poo.webp",
    badge: { pt: "Trabalho da faculdade", en: "Coursework", es: "Trabajo universitario" },
  },
]
