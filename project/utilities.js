// TAB SWITCHING HANDLER 
const buttons = document.querySelectorAll(".changeTab")
const containers = document.querySelectorAll(".switch")
buttons.forEach((butt) => {
	butt.addEventListener("click", (pressedButton) => {
		let currentID = butt.getAttribute("data-target");
		containers.forEach((currentContainer) => {
			let currentCID = currentContainer.id;
			if (currentCID === currentID) {
				currentContainer.classList.remove("invisible");
			} else {
				currentContainer.classList.add("invisible")
			}
		})
		//the parameter is only being used for this
		if (!pressedButton.target.classList.contains("active")) {
			buttons.forEach((cb) => {
				cb.classList.remove("active");
			})
			pressedButton.target.classList.add("active");
		} else {
			pressedButton.target.classList.add("active");
		}
	});
});
//TRANSLATION
const languages = {
	"en-US": {
		"tab.tasks":"> Tasks",
		"tab.user":"> User",
        "tab.sett":"> Settings",
        "main.newTask":"✪ New Task",
        "diff.default":"Difficulty",
        "diff.easy":"Easy",
        "diff.medium":"Medium",
        "diff.hard":"Hard",
        "diff.hardest":"Hardest",
        "main.addButton":"+ Add",
        "sett.darkMode":"Dark Mode",
        "sett.deleteData":"DELETE DATA",
        "languages.selector":"Language",
        "languages.en-US":"English",
        "languages.pt-BR":"Português",
		"languages.es-ES": "Español",
        "diff.placeholder":"Task Title",
		"erase.warning":"By clicking \"YES\" you accept to have all of your data in this website deleted. This includes your EXPERIENCE, your LEVEL and your TASKS. PROCEED WITH CAUTION",
		"erase.confirm":"YES, DELETE MY DATA",
		"erase.deny":"NO, KEEP MY DATA",
	},
    "pt-BR": {
		"tab.tasks": "> Tarefas",
		"tab.user": "> Usuário",
		"tab.sett": "> Configurações",
		"main.newTask": "✪ Nova Tarefa",
		"diff.default": "Dificuldade",
		"diff.easy": "Fácil",
		"diff.medium": "Médio",
		"diff.hard": "Difícil",
		"diff.hardest": "Dificílimo",
		"main.addButton": "+ Adicionar",
		"sett.darkMode": "Modo Escuro",
		"sett.deleteData": "APAGAR DADOS",
        "languages.selector":"Idioma",
        "languages.en-US":"English",
        "languages.pt-BR":"Português",
		"languages.es-ES":"Español",
        "diff.placeholder":"Título da Tarefa",
		"erase.warning": "Ao clicar em \"SIM\" você aceita que todos os seus dados neste site sejam apagados. Isso inclui sua EXPERIÊNCIA, seu NÍVEL e suas TAREFAS. PROSSIGA COM CAUTELA",
		"erase.confirm": "SIM, APAGAR MEUS DADOS",
		"erase.deny": "NÃO, MANTER MEUS DADOS"
	},
	"es-ES": { // machine translated
		"tab.tasks": "> Tareas",
		"tab.user": "> Usuario",
		"tab.sett": "> Configuración",
		"main.newTask": "✪ Nueva Tarea",
		"diff.default": "Dificultad",
		"diff.easy": "Fácil",
		"diff.medium": "Medio",
		"diff.hard": "Difícil",
		"diff.hardest": "Dificilísimo",
		"main.addButton": "+ Añadir",
		"sett.darkMode": "Modo Oscuro",
		"sett.deleteData": "BORRAR DATOS",
		"languages.selector": "Idioma",
		"languages.en-US": "English",
		"languages.pt-BR": "Português",
		"languages.es-ES": "Español",
		"diff.placeholder": "Título de la Tarea",
		"erase.warning": "Al hacer clic en \"SÍ\" aceptas que se eliminen todos tus datos en este sitio web. Esto incluye tu EXPERIENCIA, tu NIVEL y tus TAREAS. PROCEDE CON PRECAUCIÓN",
		"erase.confirm": "SÍ, ELIMINAR MIS DATOS",
		"erase.deny": "NO, MANTENER MIS DATOS"
	}
};
const savedLocal = (localStorage.getItem("saveLocal") || "en-US");
let currentLocal = savedLocal;
function setLocal(local) {
    if (languages[local]) {
        currentLocal = local
        renderTranslation();
    }
};
function translate(key) {
    return languages[currentLocal]?.[key] ?? key;
}
function renderTranslation() {
    const toTranslate = document.querySelectorAll("[data-i18n]");
    toTranslate.forEach((current)=>{
        const key = current.getAttribute("data-i18n");
        current.textContent = translate(key);
    });
    const translatePlaceholder = document.querySelector("[data-i18n-placeholder]");
    translatePlaceholder.placeholder = translate(translatePlaceholder.getAttribute("data-i18n-placeholder"));
};
renderTranslation();
const changeLanguage = document.getElementById("changeLanguage");
changeLanguage.addEventListener("change", ()=> {
    setLocal(changeLanguage.value);
    localStorage.setItem("saveLocal", changeLanguage.value);
	loadQuote();
});
//RANDOM QUOTES
const quote = document.getElementById("quote");
const enQuotes = [
	"\"The only way to do great work is to love what you do.\"",
	"\"Believe you can and you're halfway there.\"",
	"\"Success is not final, failure is not fatal: it is the courage to continue that counts.\"",
	"\"It does not matter how slowly you go as long as you do not stop.\"",
	"\"Everything you’ve ever wanted is on the other side of fear.\"",
	"\"Hardships often prepare ordinary people for an extraordinary destiny.\"",
	"\"Dream big and dare to fail.\"",
	"\"The future belongs to those who believe in the beauty of their dreams.\"",
	"\"Don't watch the clock; do what it does. Keep going.\"",
	"\"You miss 100% of the shots you don't take.\"",
	"\"Act as if what you do makes a difference. It does.\"",
	"\"What you get by achieving your goals is not as important as what you become by achieving your goals.\"",
	"\"Start where you are. Use what you have. Do what you can.\"",
	"\"Opportunities don't happen, you create them.\"",
	"\"Fall seven times and stand up eight.\"",
	"\"The secret of getting ahead is getting started.\"",
	"\"Your limitation—it's only your imagination.\"",
	"\"Push yourself, because no one else is going to do it for you.\"",
	"\"Great things never come from comfort zones.\"",
	"\"Dream it. Wish it. Do it.\"",
	"\"Success doesn’t just find you. You have to go out and get it.\"",
	"\"The harder you work for something, the greater you’ll feel when you achieve it.\"",
	"\"Don’t stop when you’re tired. Stop when you’re done.\"",
	"\"Wake up with determination. Go to bed with satisfaction.\"",
	"\"Little things make big days.\""
];
const ptQuotes = [
	"\"A única maneira de fazer um ótimo trabalho é amar o que você faz.\"",
	"\"Acredite que você consegue e você já estará na metade do caminho.\"",
	"\"O sucesso não é definitivo, o fracasso não é fatal: é a coragem de continuar que importa.\"",
	"\"Não importa o quão devagar você vá, contanto que você não pare.\"",
	"\"Tudo o que você sempre quis está do outro lado do medo.\"",
	"\"As dificuldades muitas vezes preparam pessoas comuns para um destino extraordinário.\"",
	"\"Sonhe grande e ouse falhar.\"",
	"\"O futuro pertence àqueles que acreditam na beleza de seus sonhos.\"",
	"\"Não fique olhando para o relógio; faça o que ele faz. Continue andando.\"",
	"\"Você erra 100% das tentativas que não faz.\"",
	"\"Aja como se o que você faz fizesse a diferença. E faz.\"",
	"\"O que você conquista ao alcançar seus objetivos não é tão importante quanto aquilo em que você se torna ao alcançá-los.\"",
	"\"Comece de onde você está. Use o que você tem. Faça o que você pode.\"",
	"\"Oportunidades não acontecem, você as cria.\"",
	"\"Caia sete vezes e levante-se oito.\"",
	"\"O segredo para sair na frente é começar.\"",
	"\"Sua limitação — é apenas a sua imaginação.\"",
	"\"Empurre a si mesmo, porque ninguém mais vai fazer isso por você.\"",
	"\"Grandes coisas nunca vêm de zonas de conforto.\"",
	"\"Sonhe. Deseje. Faça.\"",
	"\"O sucesso simplesmente não encontra você. Você precisa sair e buscá-lo.\"",
	"\"Quanto mais duro você trabalha por algo, maior será a sensação quando você o conquistar.\"",
	"\"Não pare quando estiver cansado. Pare quando terminar.\"",
	"\"Acorde com determinação. Vá dormir com satisfação.\"",
	"\"Pequenas coisas fazem grandes dias.\""
];
//machine translated
const esQuotes = [
	"\"La única forma de hacer un gran trabajo es amar lo que haces.\"",
	"\"Cree que puedes y ya estarás a mitad de camino.\"",
	"\"El éxito no es definitivo, el fracaso no es fatal: lo que cuenta es el valor para continuar.\"",
	"\"No importa lo despacio que vayas, siempre y cuando no te detengas.\"",
	"\"Todo lo que siempre has querido está al otro lado del miedo.\"",
	"\"Las dificultades a menudo preparan a personas comunes para un destino extraordinario.\"",
	"\"Sueña en grande y atrévete a fallar.\"",
	"\"El futuro pertenece a quienes creen en la belleza de sus sueños.\"",
	"\"No mires el reloj; haz lo que él hace. Sigue avanzando.\"",
	"\"Fallas el 100% de los tiros que no haces.\"",
	"\"Actúa como si lo que haces marcara la diferencia. Y la marca.\"",
	"\"Lo que obtienes al alcanzar tus metas no es tan importante como en lo que te conviertes al alcanzarlas.\"",
	"\"Empieza donde estás. Usa lo que tienes. Haz lo que puedas.\"",
	"\"Las oportunidades no ocurren, las creas tú.\"",
	"\"Cae siete veces y levántate ocho.\"",
	"\"El secreto para salir adelante es empezar.\"",
	"\"Tu limitación — es solo tu imaginación.\"",
	"\"Esfuérzate, porque nadie más lo va a hacer por ti.\"",
	"\"Las grandes cosas nunca salen de las zonas de confort.\"",
	"\"Suéñalo. Deséalo. Hazlo.\"",
	"\"El éxito no llega simplemente a buscarte. Tienes que salir a conseguirlo.\"",
	"\"Cuanto más duro trabajes por algo, más grande te sentirás cuando lo logres.\"",
	"\"No pares cuando estés cansado. Para cuando hayas terminado.\"",
	"\"Despierta con determinación. Acuéstate con satisfacción.\"",
	"\"Las pequeñas cosas hacen grandes días.\""
];
let possibleQuotes = [];
function loadQuote() {
	switch (currentLocal) {
		case "en-US":
			possibleQuotes = enQuotes;
		break;
		case "pt-BR":
			possibleQuotes = ptQuotes;
		break;
		case "es-ES":
			possibleQuotes = esQuotes;
		break;
		default: 
		possibleQuotes = enQuotes;
	}
	const now = new Date();
	const daysSinceEpoch = Math.floor(now.getTime()/1000/60/60/24)
	quote.innerText = possibleQuotes[daysSinceEpoch%possibleQuotes.length];
}
loadQuote();
//DARK MODE
const darkModeButton = document.getElementById("darkModeButton");
const savedDarkMode = JSON.parse(localStorage.getItem("darkModeState") || false);
let isDarkModeActive = savedDarkMode;
const root = document.documentElement;
darkModeButton.addEventListener("click", ()=> {
	isDarkModeActive = !isDarkModeActive;
	themeHandler();
});
function themeHandler() {
	root.dataset.theme = isDarkModeActive ? "dark" : "light"
	localStorage.setItem("darkModeState", JSON.stringify(isDarkModeActive));
}
themeHandler();