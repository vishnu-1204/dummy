const TodoList = []

renderTodoList()

let todoListHTML = ''

function renderTodoList(){
        
       TodoList.forEach((todoObject,index) => {
            const {name,dueDate} = todoObject
            var html = 
            `
            <div>${name}</div>
            <div>${dueDate}</div>
            <button class="delete-button">Delete</button>
            `
            todoListHTML += html
        })
        console.log(todoListHTML)

        document.querySelector('.js-todo').innerHTML =  todoListHTML;

        document.querySelectorAll('.delete-button').forEach((deleteButton,index) =>{
            deleteButton.addEventListener('click',() =>{
                 TodoList.splice(index,1)
                 renderTodoList()
            })
        })
        }

        document.querySelector('.js-add-todo-button').addEventListener('click',() => {
            addTodo()
        })

        
function addTodo(){
    const inputElement = document.querySelector('.js-input-name')
    const name = inputElement.value
    const inputDate = document.querySelector('.js-input-due-date')
    const duedate = inputDate.value
    TodoList.push({
        name : name,
        dueDate : duedate
    })
    inputElement.value = ''
    renderTodoList()
}



