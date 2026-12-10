//TASK ADDING HANDLER
//important elements
const taskContainer = document.getElementById("taskContainer");
const taskTemplate = document.getElementById("taskTemplate");
//user input
const taskTitleInput = document.getElementById("taskTitleInput");
const taskDiffInput = document.getElementById("taskDiffInput");
//loads the tasks currently in storage
const savedData = JSON.parse(localStorage.getItem("saveData") || "[]");
let  tasks = Array.isArray(savedData) ? savedData : [];
tasks.forEach((task)=>taskRender(task));
//handles the object creation
const addNewTask = document.getElementById("addNewTask");
addNewTask.addEventListener("click", () => {
	if (!taskTitleInput.value || !taskDiffInput.value ) {
		alert("Please fill out every field.");
		return false;
	}
	const taskExperience = taskDiffInput.options[taskDiffInput.selectedIndex].getAttribute("data-xp");
	const taskObject = { 
		id: Date.now(), 
		title: taskTitleInput.value,
		diff: taskDiffInput.value,
		xp: taskExperience 
	}
	tasks.push(taskObject)
	localStorage.setItem("saveData", JSON.stringify(tasks));
	taskRender(taskObject);
});
//handles the rendering
function taskRender(current) {
	taskTitleInput.value = "";
	taskDiffInput.selectedIndex = 0;
	const clone = taskTemplate.content.cloneNode(true);
	clone.querySelector(".taskCard").dataset.id = current.id;
	clone.querySelector(".taskEnder").dataset.buttonID = current.id;
	clone.querySelector(".taskTitle").textContent = current.title;
	clone.querySelector(".taskDiff").textContent = current.diff;
	clone.querySelector(".taskXP").textContent = current.xp;
	taskContainer.appendChild(clone);
}
//TASK COMPLETING HANDLER
taskContainer.addEventListener("click", (event)=> {
	const target = event.target.closest(".taskEnder")
	if (!target) return;
	tasks = tasks.filter((task)=> Number(task.id) !== Number(target.dataset.buttonID));
	localStorage.setItem("saveData", JSON.stringify(tasks));
	event.target.closest(".taskCard").remove();
	//for xp handling
	const cardParent = event.target.closest(".taskCard");
	const xpValue = Number(cardParent.querySelector(".taskXP").textContent);
	taskExperienceHandler(xpValue)
});
//XP HANDLER
const levelDisplay = document.getElementById("level");
const levelBar = document.getElementById("levelBar");
//
const savedXP = JSON.parse(localStorage.getItem("saveXP") || 0);
const savedMaxXP = JSON.parse(localStorage.getItem("saveMaxXP") || 100);
const savedLevel = JSON.parse(localStorage.getItem("saveLevel") || 0);
//
let currentXP = savedXP;
let currentLevel = savedLevel;
levelDisplay.textContent = currentLevel;
levelBar.value = currentXP;
levelBar.max = savedMaxXP
//
function taskExperienceHandler(xpGained) {
	console.log(xpGained);
	currentXP += xpGained;
	if (currentXP >= levelBar.max ) {
		currentXP -= levelBar.max
		levelBar.max += 100;
		currentLevel += 1;
	}
	levelBar.value = currentXP;
	levelDisplay.textContent = currentLevel;
	localStorage.setItem("saveXP", JSON.stringify(currentXP));
	localStorage.setItem("saveMaxXP", JSON.stringify(levelBar.max));
	localStorage.setItem("saveLevel", JSON.stringify(currentLevel));
} 