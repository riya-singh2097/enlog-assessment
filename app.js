const inputBox = document.getElementById("input-box")
const listContainer = document.getElementById("list-container")
const addBtn = document.getElementById("add-btn")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

document.addEventListener("DOMContentLoaded", () => {

    renderTasks()

    addBtn.disabled = true

    inputBox.onkeyup = () => {
        addBtn.disabled = inputBox.value.trim() === ''
    }
})

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function renderTasks(){

    listContainer.innerHTML = ''

    tasks.forEach((taskObj, index) => {

        let li = document.createElement("li")

        li.innerText = taskObj.task

        li.setAttribute("data-index", index)

        if(taskObj.checked){
            li.classList.add("checked")
        }

        let btns = document.createElement("div")

        let editBtn = document.createElement("button")
        editBtn.innerText = "✏️"
        editBtn.classList.add("edit-btn")

        let deleteBtn = document.createElement("button")
        deleteBtn.innerText = "❌"
        deleteBtn.classList.add("delete-btn")

        btns.appendChild(editBtn)
        btns.appendChild(deleteBtn)

        li.appendChild(btns)

        listContainer.appendChild(li)
    })
}

function addTask(){

    let task = inputBox.value.trim()

    if(task === ''){
        return
    }

    tasks.push({
        task: task,
        checked: false
    })

    saveTasks()

    renderTasks()

    inputBox.value = ''
    addBtn.disabled = true
}

function editTask(index){

    inputBox.value = tasks[index].task

    tasks.splice(index, 1)

    saveTasks()

    renderTasks()

    addBtn.disabled = false
}

function deleteTask(index){

    tasks.splice(index, 1)

    saveTasks()

    renderTasks()
}

listContainer.addEventListener("click", (e) => {

    let li = e.target.closest("li")

    if(!li) return

    let index = li.dataset.index

    if(e.target.tagName === "LI"){

        tasks[index].checked = !tasks[index].checked

        saveTasks()

        renderTasks()

    } else if(e.target.classList.contains("delete-btn")){

        deleteTask(index)

    } else if(e.target.classList.contains("edit-btn")){

        editTask(index)
    }
})