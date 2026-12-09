const translations = {
  en: {
    navWork:"Projects",navAbout:"About",navStack:"Stack",navContact:"Contact",availability:"OPEN TO OPPORTUNITIES",hello:"HELLO, I'M",
    lead:"I build practical digital products at the intersection of software, cloud and data.",sublead:"Computer Engineer focused on turning ideas into useful, maintainable solutions.",seeWork:"Explore my work",scroll:"SCROLL TO EXPLORE",
    selected:"SELECTED WORK",projectsTitle:"Things I've built.",projectsNote:"A curated selection of personal, practical and learning projects.",personalTool:"PERSONAL TOOL",webApp:"WEB APPLICATION",learningTool:"LEARNING TOOL",coursework:"COURSEWORK",exploration:"DATA EXPLORATION",
    statsDesc:"A browser-based tool to create, organize and compare custom statistics, with portable JSON data.",rutinaDesc:"A workout tracking interface designed around routines, progress and structured training data.",examDesc:"An exam-generation project exploring structured questions, reusable content and data exchange.",pythonDesc:"Python exercises and labs developed during an intensive technology training program.",mlDesc:"A notebook-based project for exploring machine learning concepts and data workflows.",viewDemo:"Live demo",viewRepo:"View repository",moreOnGithub:"More experiments and code on GitHub.",
    aboutLabel:"A LITTLE ABOUT ME",aboutTitle:"Curious by nature.<br><span>Builder by choice.</span>",aboutText:"I'm a Computer Engineer from Chile interested in building useful software and understanding the systems behind it. My work and learning journey span application development, databases, cloud platforms and data.",aboutText2:"I enjoy learning by building: taking an idea, breaking it into manageable problems and turning it into something people can actually use.",factOne:"Software development",factTwo:"Cloud infrastructure",factThree:"Data & databases",
    toolkit:"TOOLKIT",stackTitle:"Tools I work with.",stackNote:"A growing toolkit across development, infrastructure and analytics.",stackDev:"Development",stackData:"Data & databases",stackCloud:"Cloud & platforms",nextStep:"WHAT'S NEXT?",contactTitle:"Have a project<br>in mind?",contactText:"I'm always interested in connecting with people building thoughtful things.",footerNote:"DESIGNED & BUILT WITH CURIOSITY.",backTop:"BACK TO TOP ↑"
  },
  es: {
    navWork:"Proyectos",navAbout:"Sobre mí",navStack:"Tecnologías",navContact:"Contacto",availability:"DISPONIBLE PARA OPORTUNIDADES",hello:"HOLA, SOY",
    lead:"Desarrollo productos digitales prácticos en la intersección del software, la nube y los datos.",sublead:"Ingeniero en Informática enfocado en convertir ideas en soluciones útiles y mantenibles.",seeWork:"Explorar proyectos",scroll:"DESPLÁZATE PARA EXPLORAR",
    selected:"PROYECTOS DESTACADOS",projectsTitle:"Lo que he construido.",projectsNote:"Una selección curada de proyectos personales, prácticos y de aprendizaje.",personalTool:"HERRAMIENTA PERSONAL",webApp:"APLICACIÓN WEB",learningTool:"HERRAMIENTA DE APRENDIZAJE",coursework:"FORMACIÓN",exploration:"EXPLORACIÓN DE DATOS",
    statsDesc:"Herramienta web para crear, organizar y comparar estadísticas personalizadas mediante datos JSON portables.",rutinaDesc:"Interfaz de seguimiento de entrenamiento centrada en rutinas, progreso y datos estructurados.",examDesc:"Proyecto de generación de exámenes que explora preguntas estructuradas, contenido reutilizable e intercambio de datos.",pythonDesc:"Ejercicios y laboratorios de Python desarrollados durante un programa intensivo de formación tecnológica.",mlDesc:"Proyecto basado en notebooks para explorar conceptos de machine learning y flujos de trabajo con datos.",viewDemo:"Ver demo",viewRepo:"Ver repositorio",moreOnGithub:"Más experimentos y código en GitHub.",
    aboutLabel:"UN POCO SOBRE MÍ",aboutTitle:"Curioso por naturaleza.<br><span>Constructor por elección.</span>",aboutText:"Soy Ingeniero en Informática de Chile y me interesa crear software útil y comprender los sistemas que lo hacen posible. Mi trabajo y aprendizaje abarcan desarrollo de aplicaciones, bases de datos, plataformas cloud y datos.",aboutText2:"Me gusta aprender construyendo: tomar una idea, dividirla en problemas manejables y convertirla en algo que las personas puedan utilizar.",factOne:"Desarrollo de software",factTwo:"Infraestructura cloud",factThree:"Datos y bases de datos",
    toolkit:"HERRAMIENTAS",stackTitle:"Tecnologías que utilizo.",stackNote:"Un conjunto de herramientas en constante crecimiento para desarrollo, infraestructura y análisis.",stackDev:"Desarrollo",stackData:"Datos y bases de datos",stackCloud:"Cloud y plataformas",nextStep:"¿QUÉ SIGUE?",contactTitle:"¿Tienes un proyecto<br>en mente?",contactText:"Siempre me interesa conectar con personas que estén construyendo cosas interesantes.",footerNote:"DISEÑADO Y CONSTRUIDO CON CURIOSIDAD.",backTop:"VOLVER ARRIBA ↑"
  }
};
let lang = "en";
const switcher = document.getElementById("langSwitch");
function setLanguage(next) {
  lang = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[next][key]) el.innerHTML = translations[next][key];
  });
  switcher.innerHTML = next === "en" ? 'ES <span>/</span> EN' : 'ES <span>/</span> EN';
  switcher.setAttribute("aria-label", next === "en" ? "Cambiar idioma a español" : "Switch language to English");
}
switcher.addEventListener("click", () => setLanguage(lang === "en" ? "es" : "en"));
document.getElementById("year").textContent = new Date().getFullYear();
setLanguage("en");
