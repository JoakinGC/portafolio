import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  threejs,
  nextJs,
  java,
  mysql,
  bootstrap,
  spring,
  php,
  hibernate,
  tensorFlow,
  python,
  cypress,
  jest,
  wordPress,
  kotlin,
  powerBI,
  imc1,
  pawCare,
  library,
  intecWeb,
  intecCompanian,
  idrica,
  scadaIdrica,
  hfIcon,
  multiModal,
  robot,
  pageReloj,
  mqttPlatform,
  industrialLab,
  podcast,
  hiddenWords,
  petRecognition,
  todoApp,
  calculadora
} from "../assets";
import {
  SiPostgresql, SiGrafana, SiMqtt, SiEclipsemosquitto, SiNginx,
  SiCloudflare, SiFastapi, SiPytest, SiJunit5, SiGitea, SiDelphi,
} from "react-icons/si";
import { FaIndustry } from "react-icons/fa";



export const navLinks = [
  {
    id: "about",
    title: "navBar1",
  },
  {
    id: "work",
    title: "navWork",
  },
  {
    id: "contact",
    title: "Contacto",
  },
  {
    id: "notes",
    title: "navBar4",
  },
];

const services = [
  {
    title: "SCADA & OPC UA",
    icon: web,
  },
  {
    title: "Full Stack Developer",
    icon: mobile,
  },
  {
    title: "Integrations & IoT",
    icon: creator,
  },
];

const tech = [
  {
    "name":"Industrial & IoT",
    "technologies":[
    {
      name: "OPC UA",
      Icon: FaIndustry,
    },
    {
      name: "MQTT",
      Icon: SiMqtt,
    },
    {
      name: "Mosquitto",
      Icon: SiEclipsemosquitto,
    },
    {
      name: "Delphi",
      Icon: SiDelphi,
    },
    ],
  },
  {
    "name":"Back-end",
    "technologies":[
    {
      name: "Java",
      icon: java,
    },
    {
      name: "php",
      icon: php,
    },
    {
      name: "Python",
      icon: python,
    },
    {
      name: "Spring",
      icon: spring,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "Hibernate",
      icon: hibernate,
    },
    {
      name: "FastAPI",
      Icon: SiFastapi,
    },
    ],
  },{
    "name":"Front-end",
    "technologies": [
      {
        name: "Bootstrap",
        icon: bootstrap,
      },
      {
        name: "HTML 5",
        icon: html,
      },
      {
        name: "Next JS",
        icon: nextJs,
      },
      {
        name: "CSS 3",
        icon: css,
      },
      {
        name: "JavaScript",
        icon: javascript,
      },
      {
        name: "TypeScript",
        icon: typescript,
      },
      {
        name: "React JS",
        icon: reactjs,
      },
      {
        name: "Redux Toolkit",
        icon: redux,
      },
      {
        name: "Tailwind CSS",
        icon: tailwind,
      },
      {
        name: "Three JS",
        icon: threejs,
      },
      {
        name: "Kotlin",
        icon: kotlin,
      },
    ],
  },{
    "name":"Tools",
    "technologies":[
      {
        name: "Power BI",
        icon: powerBI,
      },
      {
        name: "git",
        icon: git,
      },
      {
        name: "figma",
        icon: figma,
      },
      {
        name: "docker",
        icon: docker,
      },
    {
      name: "Nginx",
      Icon: SiNginx,
    },
    {
      name: "Cloudflare",
      Icon: SiCloudflare,
    },
    {
      name: "Grafana",
      Icon: SiGrafana,
    },
    {
      name: "Gitea",
      Icon: SiGitea,
    },
    ]},{
    "name":"CMS",
    "technologies":[
      {
        name: "wordPress",
        icon: wordPress,
      },
    ]
    },{
    "name":"Testing",
    "technologies":[
      {
        name: "Cypress",
        icon: cypress,
      },
      {
        name: "Jest",
        icon: jest,
      },
    {
      name: "JUnit",
      Icon: SiJunit5,
    },
    {
      name: "pytest",
      Icon: SiPytest,
    },
    ]},{
    "name":"Databases",
    "technologies":[
    {
      name: "PostgreSQL",
      Icon: SiPostgresql,
    },
      {
        name: "MySQL",
        icon: mysql,
      },
      {
        name: "MongoDB",
        icon: mongodb,
      },
    ]},{
    "name":"IA",
    "technologies":[
      {
        name: "TensorFlow",
        icon: tensorFlow,
      },
      {
        name: "Transformers",
        icon: hfIcon,
      },
    ]}
  ]

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Industrial Lab",
    description:
      "industrialLabDesc",
    tags: [
      {
        name: "java",
        color: "text-orange-400",
      },
      {
        name: "spring",
        color: "green-text-gradient",
      },
      {
        name: "opc-ua",
        color: "text-teal-300",
      },
      {
        name: "modbus",
        color: "text-stone-400",
      },
      {
        name: "mqtt",
        color: "text-violet-400",
      },
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "text-blue-400",
      },
      {
        name: "docker",
        color: "text-cyan-400",
      },
    ],
    image: industrialLab,
    source_code_link: "https://github.com/JoakinGC/industrial-lab",
    link: null
  },
  {
    name: "MQTT Platform",
    description:
      "mqttDesc",
    tags: [
      {
        name: "mqtt",
        color: "text-violet-400",
      },
      {
        name: "docker",
        color: "text-cyan-400",
      },
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "pytest",
        color: "green-text-gradient",
      },
    ],
    image: mqttPlatform,
    source_code_link: "https://github.com/JoakinGC/mqtt-platform",
    link: null
  },
  {
    name: "Paw Care - Veterinary System",
    description:
      "desc5",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "cypress",
        color: "text-stone-400",
      },
      {
        name: "spring",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
      {
        name: "bootstrap",
        color: "text-violet-400",
      },
      {
        name: "mysql",
        color: "text-blue-400",
      },
      {
        name: "redux",
        color: "text-violet-400",
      },  
      {
        name: "tensorflow",
        color: "text-orange-400",
      }, 
      {
        name: "docker",
        color: "text-cyan-400",
      }, 
      {
        name: "hibernate",
        color: "text-teal-300",
      }, 
      {
        name: "Svelte kit",
        color: "text-orange-500",
      },
    ],
    image: pawCare,
    source_code_link: "https://github.com/JoakinGC/System-Paw-care",
    link:null
  },
  {
    name: "Saas Posdcast",
    description:
      "desc4",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: podcast,
    source_code_link: "https://github.com/JoakinGC/Saas-podcasts-service",
    link:"https://saas-podcasts-service.vercel.app"
  },
  {
    name: "Hidden Words",
    description:
      "hiddenWordsDesc",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "express",
        color: "text-violet-400",
      },
      {
        name: "prisma",
        color: "text-cyan-400",
      },
    ],
    image: hiddenWords,
    source_code_link: "https://github.com/JoakinGC/games-practices",
    link:"https://joakingc.github.io/games-practices/"
  },
  {
    name: "Timer Boxer",
    description:
      "timer_project_description",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: pageReloj,
    source_code_link: "https://github.com/JoakinGC/timer-round-box.git",
    link:"https://boxer-reloj.vercel.app/"
  },
  {
    name: "Library App",
    description:
      "desc6",
    tags: [
      {
        name: "JUnit",
        color: "blue-text-gradient",
      },
      {
        name: "spring",
        color: "green-text-gradient",
      },
      {
        name: "thymeleaf",
        color: "green-text-gradient",
      },
      {
        name: "javadocs",
        color: "text-sky-400",
      },
    ],
    image: library,
    source_code_link: "https://github.com/JoakinGC/system-library",
    link:null
  },
  {
    name: "Multi Modal Chat",
    description:
      "multi_modal_description",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "huggingface",
        color: "text-yellow-300",
      },
      {
        name: "Streamlit",
        color: "blue-text-gradient",
      },
      {
        name: "transform",
        color: "text-yellow-300",
      },
    ],
    image: multiModal,
    source_code_link: "https://github.com/JoakinGC/multi-modal-chat.git",
    link:null
  },
  {
    name: "Assistant",
    description:
      "assistant_ia",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "huggingface",
        color: "text-yellow-300",
      },
      {
        name: "tensorflow",
        color: "text-orange-400",
      },
      {
        name: "transform",
        color: "text-yellow-300",
      },
      {
        name: "speech recognition",
        color: "pink-text-gradient",
      },
      {
        name: "web scraping",
        color: "text-red-400",
      },
      {
        name: "mysql",
        color: "text-blue-400",
      },
    ],
    image: robot,
    source_code_link: "https://github.com/JoakinGC/assistant.git",
    link:"https://github.com/JoakinGC/assistant/tree/main/dist"
  },
  {
    name: "Pet Recognition AI",
    description:
      "desc8",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "tensorflow",
        color: "text-orange-400",
      },
    ],
    image: petRecognition,
    source_code_link: "https://colab.research.google.com/drive/1yZXtry7UxneHkljEQiOoI0V7X8afKUuv?usp=sharing",
    link:"https://joakingc.github.io/IA-recognition-dog-or-cat/"
  },
  {
    name: "BMI App",
    description:
      "desc7",
    tags: [
      {
        name: "XML",
        color: "text-orange-400",
      },
      {
        name: "kotlin",
        color: "green-text-gradient",
      },
    ],
    image: imc1,
    source_code_link: "https://github.com/JoakinGC/IMC-Aplication",
    link:"https://github.com/JoakinGC/IMC-Aplication/tree/main/build"
  },
  {
    name: "ToDoApp",
    description:
      "desc9",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "text-orange-400",
      },
    ],
    image: todoApp,
    source_code_link: "https://github.com/JoakinGC/Productivity-system",
    link:"https://crud-to-do-app-dwmh.vercel.app/"
  },
  {
    name: "CalculadoraProject",
    description:
      "desc10",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "JavaScript",
        color: "text-orange-400",
      },
    ],
    image: calculadora,
    source_code_link: "https://github.com/JoakinGC/Calculadora-App-basic",
    link:"https://calculadora-gilt-iota.vercel.app/"
  },
];

// Los textos de cada etapa están en utils/messages.js, en "career"
const career = [
  {
    id: "telecom",
    type: "work",
    tags: ["Java", "Spring Boot", "Next.js", "TypeScript", "OPC UA", "MQTT", "PostgreSQL", "Docker", "Grafana"],
  },
  { id: "uned", type: "study" },
  {
    id: "mindden",
    type: "work",
    tags: ["React", "Redux", "PostgreSQL", "IoT", "Docker"],
  },
  {
    id: "intec",
    type: "work",
    tags: ["Next.js", "React Native", "Kotlin", "Spring Boot", "WebSockets"],
  },
  { id: "dam", type: "study" },
  { id: "ipet", type: "study" },
];

const experience = [
  {
    id: 1,
    title: "Next.js Web Application for Intec Robots",
    img: intecWeb,
    desc: "desc1",
    link: "https://www.youtube.com/watch?v=FUG6aFM8jdk",
    linkGitHub: "https://github.com/IntecRobots"
  },
  {
    id: 2,
    title: "React Native Application",
    img: intecCompanian,
    vertical: true,
    desc: "desc2",
    link: "https://www.youtube.com/watch?v=FUG6aFM8jdk",
    linkGitHub: "https://github.com/IntecRobots"
  },
  {
    id: 3,
    title: "Kotlin Application for Robot Control",
    img: {
      src: "https://images.pexels.com/photos/6894528/pexels-photo-6894528.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=1280",
      width: 1280,
      height: 853,
    },
    desc: "desc3",
    link: "https://intecrobots.com/",
    linkGitHub: "https://github.com/IntecRobots"
  },
  {
    id: 4,
    title: "Scada MindDen - Idrica",
    img: idrica,
    desc: "middenScada",
    link: "https://www.idrica.com/platform/",
    linkGitHub: ""
  },
  {
    id: 5,
    title: "SCADA  SCRUM",
    img: scadaIdrica,
    desc: "scadaScrum",
    link: "",
    linkGitHub: ""
  },
];

const languages = [
  {
    id:navLinks.length+1,
    value:"es",
  },
  {
    id:navLinks.length+2,
    value:"en",
  },
]

const notes = [
  {
      title: "FPDAMNotes",
      description: "descriFPDAM",
      link: "https://joakingc.github.io/notes/indice.html"
  },
  {
      title: "JSNotes",
      description: "descipJS",
      link: "https://joakingc.github.io/notes-JS/JavaScript.html"
  },
  {
      title: "ReactNotes",
      description: "descipReact",
      link: "https://joakingc.github.io/notes/curso_react/react.html"
  },
  {
      title: "SpringNotes",
      description: "descipSpring",
      link: "https://joakingc.github.io/notes/curso-spring/spring.html"
  },
  {
    title: "VueNotes",
    description: "descripVue",
    link: "https://joakingc.github.io/notes/vue/que-es-vue.html"
  },
  {
    title: "AWSNotes",
    description: "descripAWS",
    link: "https://joakingc.github.io/notes/amazon-cloud/amazon-web-services-(aws).html"
  },
  {
    title: "TFNotes",
    description: "descripTF",
    link: "https://joakingc.github.io/notes/curso-tenseflow/tensorflow.html"
  },
];

export { services,tech,  testimonials, projects,career,experience,languages,notes};
