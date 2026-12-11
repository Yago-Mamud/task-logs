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
	clone.querySelector(".taskCard").dataset.diff = current.diff;
	clone.querySelector(".taskXP").textContent = current.xp;
	taskContainer.appendChild(clone);
}
//TASK COMPLETING HANDLER
taskContainer.addEventListener("click", (event)=> {
	const target = event.target.closest(".taskEnder")
	if (!target) return;
	tasks = tasks.filter((task)=> Number(task.id) !== Number(target.dataset.buttonID));
	localStorage.setItem("saveData", JSON.stringify(tasks));
	//for xp handling
	const cardParent = event.target.closest(".taskCard");
	const xpValue = Number(cardParent.querySelector(".taskXP").textContent);
	taskExperienceHandler(xpValue)
	//removal
	event.target.closest(".taskCard").remove();
});
//XP HANDLER
//current user experience
const savedXP = JSON.parse(localStorage.getItem("saveXP") || 0);
let currentXP = savedXP;
//experience required for the next level
const savedMaxXP = JSON.parse(localStorage.getItem("saveMaxXP") || 100);
let maxXP = savedMaxXP
//saved level
const savedLevel = JSON.parse(localStorage.getItem("saveLevel") || 0);
let currentLevel = savedLevel;
//handles the leveling system
function taskExperienceHandler(xpGained) {
	console.log(xpGained);
	currentXP += xpGained;
	levelUpHandler();
	userDisplayHandler();
	localStorage.setItem("saveXP", JSON.stringify(currentXP));
	localStorage.setItem("saveMaxXP", JSON.stringify(maxXP));
	localStorage.setItem("saveLevel", JSON.stringify(currentLevel));
} 
function levelUpHandler() {
	if (currentXP >= maxXP ) {
		currentXP -= maxXP
		maxXP += calculateMaxXP(currentLevel);
		currentLevel += 1;
		levelUpHandler();
	}
}
function calculateMaxXP(level) {
	//user xp at level 1
	const baseXP = 100;
	//1.25 so leveling becomes harder at higher levels
	const multiplier = 1.25;
	return Math.round(baseXP*(multiplier**level));
}
//Display handler
//xp displays in the user tab
const levelDisplay = document.querySelectorAll(".level");
const levelBar = document.querySelectorAll(".levelBar");
const preciseXPDisplay = document.getElementById("preciseXPDisplay");
const preciseLevelUpXP = document.getElementById("preciseLevelUpXP");
function userDisplayHandler() {
	levelDisplay.forEach((currentl)=> {
		currentl.textContent = currentLevel
	});
	levelBar.forEach((currentb)=> {
		currentb.value = currentXP;
		currentb.max = maxXP
	});
	preciseXPDisplay.textContent = currentXP
	preciseLevelUpXP.textContent = maxXP
}
userDisplayHandler();
//DELETE DATA HANDLER
const deleteData = document.getElementById("deleteData");
const deleteDialog = document.getElementById("deleteDialog");
deleteData.addEventListener("click",()=>{
	deleteDialog.showModal();
});
deleteDialog.addEventListener("close",()=> {
	if (deleteDialog.returnValue === "delete") {
		console.log("deleted");
		localStorage.removeItem("saveXP");
		localStorage.removeItem("saveMaxXP");
		localStorage.removeItem("saveLevel");
		localStorage.removeItem("saveData");
		window.location.reload();
	} else {
		console.log("kept");
		return false;
	}
});