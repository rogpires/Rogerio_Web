/**
 * TODOS OS DADOS DO SITE FICAM AQUI.
 * Fonte: perfil do LinkedIn (PDF exportado) e repositórios públicos do GitHub.
 */

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary?: string;
  bullets: string[];
  stack: string[];
};

export type Project = {
  title: string;
  description: string;
  stack: string[];
  category: "software" | "iot";
  repo?: string;
  demo?: string;
};

export const profile = {
  name: "Rogerio Pires",
  fullName: "Rogerio Cesar Gomes Pires",
  headline: "Desenvolvedor iOS Sênior",
  tagline: "Engenheiro de software · iOS, macOS e IoT",
  location: "Araraquara, SP · Brasil",
  intro:
    "Construo software que vai do app ao hardware: mais de 5 anos criando apps nativos para iOS e macOS com Swift e SwiftUI, e firmware para dispositivos IoT com ESP32. Minha base em infraestrutura me dá visão do ciclo completo, da arquitetura ao deploy.",
  photoCaption: "Atualmente na Be Greater Company",
  // Coloque sua foto em /public/foto.jpg e troque para "/foto.jpg"
  photo: "/foto.jpg" as string | null,
  // Coloque seu currículo em /public/curriculo.pdf e troque para "/curriculo.pdf"
  resume: null as string | null,

  links: {
    linkedin: "https://www.linkedin.com/in/rogeriocpires/",
    github: "https://github.com/rogpires",
    email: "rogeriocpires@gmail.com",
    // Só números com DDI, ex.: "5516900000000". Vazio = não aparece no site.
    whatsapp: "",
  },

  stats: [
    { value: "5+", label: "anos com iOS e macOS" },
    { value: "4", label: "apps próprios na App Store" },
    { value: "6", label: "projetos de IoT open source" },
  ],
};

export const skillHighlights = [
  {
    title: "Apps nativos iOS e macOS",
    text: "Swift, SwiftUI e UIKit, com APIs nativas no lugar de dependências externas e foco em performance e experiência do usuário.",
  },
  {
    title: "Arquitetura mobile",
    text: "MVVM, Clean Architecture e SOLID, com camadas definidas por protocolo, injeção de dependências e refatoração de código legado.",
  },
  {
    title: "Qualidade e entrega",
    text: "Testes com XCTest e Swift Testing, CI/CD, code review, Conventional Commits e publicação na App Store.",
  },
  {
    title: "IoT e sistemas embarcados",
    text: "Firmware em C/C++ para ESP32 e Raspberry Pi Pico, com telas touch, sensores, rádio, Wi-Fi e Bluetooth, integrados a apps no Mac.",
  },
];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Linguagem e UI", items: ["Swift", "SwiftUI", "UIKit", "Combine", "SwiftData", "Xcode"] },
  { label: "Arquitetura", items: ["MVVM", "Clean Architecture", "SOLID", "Design Patterns", "Injeção de Dependências"] },
  { label: "Integração e dados", items: ["REST APIs", "JSON", "BFF", "URLSession", "async/await", "Keychain"] },
  { label: "Qualidade", items: ["XCTest", "Swift Testing", "Code review", "Conventional Commits"] },
  { label: "Entrega", items: ["Git", "CI/CD", "App Store Connect", "Azure DevOps", "Scrum"] },
  { label: "Além do iOS", items: ["Go", "C/C++", "Python", "DevOps", "Infraestrutura"] },
];

export const experiences: Experience[] = [
  {
    company: "Be Greater Company",
    role: "Desenvolvedor iOS Sênior",
    period: "jul 2026 — atual",
    bullets: [
      "Desenvolvimento iOS com Swift e SwiftUI, priorizando APIs nativas em vez de dependências externas.",
      "Arquitetura por feature com MVVM, @Observable e camadas de serviço definidas por protocolo, que permitem trocar implementações e usar dublês em teste.",
      "Concorrência com async/await, estado explícito por etapa (carregando, erro, nova tentativa) e cancelamento de tarefas.",
      "Consumo de API REST com URLSession, mapeamento explícito entre o contrato da API e o domínio, e leitura tolerante enquanto o contrato ainda muda.",
      "Persistência local com FileManager e Keychain, com proteção de arquivo em repouso e cuidado com dados sensíveis.",
      "Testes unitários com Swift Testing, incluindo a criação do alvo de testes e de um scheme compartilhado para rodar em CI.",
      "Acessibilidade: tipografia dinâmica, modo escuro e validação em vários tamanhos de tela.",
      "Revisão de código, Conventional Commits e documentação dos padrões do projeto para preservar decisões técnicas.",
    ],
    stack: ["Swift", "SwiftUI", "@Observable", "async/await", "URLSession", "Keychain", "Swift Testing"],
  },
  {
    company: "Autônomo",
    role: "Desenvolvedor iOS e macOS · Apps indie",
    period: "fev 2023 — jul 2026",
    summary:
      "Desenvolvimento completo de aplicativos nativos para iOS e macOS, com 4 aplicações publicadas na App Store.",
    bullets: [
      "Definição de arquitetura, modelagem de dados e implementação em Swift e SwiftUI.",
      "Ciclo completo do produto: ideação, desenvolvimento, testes e publicação.",
      "Monitoramento pós-publicação e evolução contínua de funcionalidades.",
      "Boas práticas de código e organização modular.",
    ],
    stack: ["Swift", "SwiftUI", "iOS", "macOS", "App Store Connect"],
  },
  {
    company: "CroSoften",
    role: "Desenvolvedor iOS Pleno",
    period: "mar 2025 — mar 2026",
    summary:
      "Desenvolvimento e evolução de aplicações iOS, com foco em escalabilidade, performance e padronização arquitetural.",
    bullets: [
      "Features complexas com Swift, SwiftUI e UIKit, aplicando Clean Architecture e SOLID.",
      "Implementação e consolidação de MVVM em módulos estratégicos.",
      "Refatoração e desacoplamento de componentes legados, aumentando testabilidade e manutenibilidade.",
      "Testes unitários com XCTest e integração com APIs REST com tratamento estruturado de erros.",
      "Melhorias em pipelines de CI/CD (build, versionamento e deploy) e publicação na App Store.",
      "Otimizações de performance: tempo de carregamento, renderização de telas e gerenciamento de memória.",
    ],
    stack: ["Swift", "SwiftUI", "UIKit", "MVVM", "Clean Architecture", "XCTest", "CI/CD"],
  },
  {
    company: "OneFan",
    role: "Desenvolvedor iOS · SwiftUI e modernização de interface",
    period: "mar 2024 — fev 2025",
    summary:
      "Evolução de aplicativos de grandes clubes esportivos, modernizando a stack e a experiência do usuário.",
    bullets: [
      "Migração gradual de componentes UIKit para SwiftUI.",
      "Novas funcionalidades com arquitetura MVVM.",
      "Integração com APIs REST e manutenção de fluxos de autenticação e consumo de dados.",
      "Melhorias de usabilidade e performance em apps já publicados.",
    ],
    stack: ["SwiftUI", "UIKit", "MVVM", "REST"],
  },
  {
    company: "Irmandade Swift",
    role: "Desenvolvedor iOS · Educador técnico",
    period: "fev 2023 — mar 2024",
    bullets: [
      "Criação de conteúdos técnicos e aulas de desenvolvimento iOS.",
      "Mentoria e suporte técnico para alunos.",
      "Explicação prática de MVVM, SwiftUI e boas práticas de arquitetura mobile.",
    ],
    stack: ["Swift", "SwiftUI", "MVVM", "Mentoria"],
  },
];

export const education: { title: string; place: string; period?: string }[] = [
  { title: "Análise e Desenvolvimento de Sistemas", place: "Estácio · Ensino superior", period: "2025" },
  { title: "Aceleração Global Dev #19", place: "TQI · Certificação" },
  { title: "Microsoft MCP", place: "Microsoft · Certificação" },
  { title: "VTSP", place: "Certificação" },
];

export const projects: Project[] = [
  {
    title: "MenuMeterPro",
    category: "software",
    description:
      "App nativo para macOS que monitora CPU, memória, disco e bateria em tempo real na barra de menu, usando APIs de sistema (Mach, IOKit).",
    stack: ["Swift", "SwiftUI", "macOS", "IOKit"],
    repo: "https://github.com/rogpires/MenuMeterPro",
  },
  {
    title: "ProjectFlow",
    category: "software",
    description:
      "Hub pessoal no macOS para controlar tempo, produtividade, custos e evolução de projetos.",
    stack: ["Swift 6", "SwiftUI", "SwiftData", "macOS"],
    repo: "https://github.com/rogpires/ProjectFlow",
  },
  {
    title: "GoClipper / Clip87",
    category: "software",
    description:
      "Transpilador moderno inspirado no Clipper Summer '87: código .prg vira binário nativo para macOS, Linux e Windows, sem DOS nem emulador.",
    stack: ["Go", "Compiladores", "AST"],
    repo: "https://github.com/rogpires/GoClipper",
  },
  {
    title: "CyberDeck",
    category: "iot",
    description:
      "Firmware próprio para um cyberdeck de bolso com ESP32-S3, tela touch de 2.8\", microSD e teclado Bluetooth (BLE). Tem shell própria e cerca de 30 ferramentas de rede, rádio e arquivos.",
    stack: ["C", "ESP-IDF", "ESP32-S3", "SPI/I2C", "BLE"],
    repo: "https://github.com/rogpires/CyberDeck",
  },
  {
    title: "Bit · RobotEyes",
    category: "iot",
    description:
      "Robô anti-stress para programadores no M5StickS3: olhos animados que reagem ao movimento e lembram de levantar, beber água e descansar.",
    stack: ["C++", "M5StickS3", "IoT"],
    repo: "https://github.com/rogpires/RobotEyes",
  },
  {
    title: "StickCWLearn",
    category: "iot",
    description:
      "Firmware que transforma o M5StickS3 em um treinador portátil de código Morse (CW) para radioamadores.",
    stack: ["C++", "ESP32", "Arduino"],
    repo: "https://github.com/rogpires/StickCWLearn",
  },
  {
    title: "InstallerGenerator",
    category: "software",
    description:
      "Gera instaladores .dmg e .pkg para apps macOS a partir de um .app e um logo.",
    stack: ["Shell", "macOS"],
    repo: "https://github.com/rogpires/InstallerGenerator",
  },
  {
    title: "ATS Mini Control",
    category: "iot",
    description:
      "App para Mac que controla o receptor de rádio ATS Mini (SI4732 + ESP32-S3) por USB ou Wi-Fi: espectro, waterfall, varredura de banda, decodificador FT8 e controle pelo navegador.",
    stack: ["Python", "PySide6", "Serial/USB", "Wi-Fi", "DSP"],
    repo: "https://github.com/rogpires/ReceptorATS",
  },
  {
    title: "Claude Usage Stick",
    category: "iot",
    description:
      "Gadget de mesa com ESP32-S3 e tela touch que mostra em tempo real o uso de limites do Claude Code, consultando a API direto do dispositivo. Adaptado de um projeto original para tela touch de 2.8\".",
    stack: ["C", "ESP32-S3", "LVGL", "HTTPS"],
    repo: "https://github.com/rogpires/claude-usage-stick-SVGL-2.8inch",
  },
  {
    title: "ST7789 + Encoder no Pico",
    category: "iot",
    description:
      "Display ST7789 por SPI de hardware a 32 MHz com navegação por encoder rotativo no Raspberry Pi Pico (RP2040).",
    stack: ["C++", "RP2040", "SPI", "Arduino"],
    repo: "https://github.com/rogpires/ST7789",
  },
];

export const iot = {
  kicker: "Do firmware ao app: software que conversa com hardware.",
  text: "Além dos apps, desenvolvo projetos de IoT e sistemas embarcados de ponta a ponta: escolha da placa, ligação dos componentes, firmware em C/C++ e o app ou a interface que conversa com o dispositivo. Essa base vem da minha experiência com hardware, infraestrutura e DevOps.",
  capabilities: [
    { label: "Microcontroladores", items: ["ESP32", "ESP32-S3", "M5StickS3", "Raspberry Pi Pico (RP2040)"] },
    { label: "Firmware", items: ["C", "C++", "ESP-IDF", "Arduino", "LVGL"] },
    { label: "Periféricos", items: ["Displays TFT (ILI9341, ST7789)", "Touch capacitivo", "Encoder", "microSD", "IMU"] },
    { label: "Comunicação", items: ["Wi-Fi", "Bluetooth LE", "SPI", "I2C", "Serial/USB", "HTTP/REST"] },
    { label: "Rádio", items: ["SI4732", "FT8", "Código Morse (CW)", "Espectro e waterfall"] },
    { label: "Integração", items: ["Apps macOS controlando dispositivos", "Controle pelo navegador", "CLI e automação"] },
  ],
};
