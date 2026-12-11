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
//RANDOM QUOTES
const quote = document.getElementById("quote");
const possibleQuotes = [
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
const now = new Date();
const daysSinceEpoch = Math.floor(now.getTime()/1000/60/60/24)
quote.innerText = possibleQuotes[daysSinceEpoch%possibleQuotes.length];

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