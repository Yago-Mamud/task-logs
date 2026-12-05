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

//TASK ADDING HANDLER
//loads the tasks currently in storage
const savedData = JSON.parse(localStorage.getItem("saveData") || "[]");
let  tasks = Array.isArray(savedData) ? savedData : [];
tasks.forEach((task)=>taskRender(task));
//user input
const taskTitleInput = document.getElementById("taskTitleInput");
const taskDiffInput = document.getElementById("taskDiffInput");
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
	const taskContainer = document.getElementById("taskContainer");
	const taskTemplate = document.getElementById("taskTemplate");
	const clone = taskTemplate.content.cloneNode(true);
	clone.querySelector(".taskCard").dataset.id = current.id;
	clone.querySelector(".taskTitle").textContent = current.title;
	clone.querySelector(".taskDiff").textContent = current.diff;
	clone.querySelector(".taskXP").textContent = current.xp;
	taskContainer.appendChild(clone);
}