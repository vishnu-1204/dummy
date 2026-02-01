const todoList = []

renderTodoList()

var todoListHtml = ''


function renderTodoList(){
    todoList.forEach((todoObject,index)=>{
        const {name,dueDate} = todoObject
        const html = `
        <p>${name}</p>
        <p>${dueDate}</p>
        <button class = "delete-button">Delete</button>
        `
        todoListHtml += html
    })

    document.querySelector('.js-todo-result').innerHTML = todoListHtml

    document.querySelectorAll('.delete-button').forEach((del,index)=>{
        del.addEventListener("click",()=>{
            todoList.splice(index,1)
            renderTodoList()
        })
    })
}
function addTodo(){
    var inputElement = document.querySelector('.js-add-todo')
    let name = inputElement.value 
    const inputDate = document.querySelector('.js-input-date')
    let dueDate = inputDate.value
    inputElement.value = ''

    todoList.push(
        {
            name,
            dueDate
        }
    )

    renderTodoList()
}


document.querySelector('.js-add-button').addEventListener('click',()=> {
    addTodo()
})
