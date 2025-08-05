// Select elements

const todoForm =document.getElementById('todo-form');
const todoInput = document.getElementById('odo-input');
const todoList = document.getElementById('todo-list');

//store todos in an array
 let todos = [];

 // function to render todos dynamically  

function renderTodos(){
    //clear existing list
    todoList.innerHTML="";

    // loop through todos and create li elements

    todos.forEach((todoForm, index) => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.textContent = todoForm;

    const deleteBtn = document.createElement('button');
    deleteBtn.className ='btn btn-danger btn-sm';
    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click',()=>{
        deleteTodo(index);
    })

    //append todo on button click

    li.appendChild(deleteBtn);

    //append li to ul

    todoList.appendChild(li);
    });
}