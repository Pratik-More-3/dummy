
const cl = console.log;

// DOM Elements
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItemControl');

const todosContainer = document.getElementById('todosContainer');

const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');

// Global Array
let todoArr = [];

// Edit ID
let editId = null;



// READ - Get Todos
const onGetTodos = () => {

    todosContainer.innerHTML = '';

    todoArr.forEach((todo) => {

        let li = document.createElement('li');

        li.className = 'list-group-item d-flex justify-content-between align-items-center';

        li.innerHTML = `
            <span>
            ${todo.todoItem}
                ${todo.isCompleted ? '✅' : ''}
            </span>

            <div>
                <button class="btn btn-success btn-sm me-2"
                onclick="onCompleteTodo('${todo.todoId}')">
                Complete
                </button>

                <button class="btn btn-warning btn-sm me-2"
                    onclick="onEditTodo('${todo.todoId}')">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm"
                    onclick="onRemoveTodo('${todo.todoId}')">
                    Delete
                </button>
            </div>
        `;

        todosContainer.append(li);

    });

};





// Initial Function Call
onLoadTodos();

// COMPLETE - Change Status
const onCompleteTodo = (id) => {
    
    todoArr.forEach(todo => {

        if (todo.todoId === id) {

            todo.isCompleted = !todo.isCompleted;

        }

    });

    localStorage.setItem('todos', JSON.stringify(todoArr));

    onGetTodos();

};


// GET DATA FROM LOCAL STORAGE
const onLoadTodos = () => {

    let data = localStorage.getItem('todos');

    if (data) {

        todoArr = JSON.parse(data);

    }

    onGetTodos();

};


// Event Listeners

// CREATE - Add Todo
const onAddTodo = (eve) => {

    eve.preventDefault();

    let todoObj = {
        todoId: crypto.randomUUID(),
        todoItem: todoItemControl.value,
        isCompleted: false
    };

    todoArr.push(todoObj);

    localStorage.setItem('todos', JSON.stringify(todoArr));

    todoForm.reset();

    onGetTodos();
};
todoForm.addEventListener('submit', onAddTodo);



// UPDATE - Edit Todo
const onEditTodo = (id) => {

    editId = id;

    let getObj = todoArr.find(todo => todo.todoId === id);

    todoItemControl.value = getObj.todoItem;

    addTodoBtn.classList.add('d-none');

    updateTodoBtn.classList.remove('d-none');

};


// UPDATE - Save Edited Todo
const onUpdateTodo = () => {

    todoArr.forEach(todo => {

        if (todo.todoId === editId) {

            todo.todoItem = todoItemControl.value;

        }

    });

    localStorage.setItem('todos', JSON.stringify(todoArr));

    todoForm.reset();

    editId = null;

    addTodoBtn.classList.remove('d-none');

    updateTodoBtn.classList.add('d-none');

    onGetTodos();
    
};
updateTodoBtn.addEventListener('click', onUpdateTodo);



// DELETE - Remove Todo
const onRemoveTodo = (id) => {

    todoArr = todoArr.filter(todo => todo.todoId !== id);

    localStorage.setItem('todos', JSON.stringify(todoArr));

    onGetTodos();

};