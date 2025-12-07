//first step arrys created to store todos
const todoList = []; 

    renderTodolist();

    function renderTodolist(){
      let todoListHTML='';

//loop through the array and create the html
for(let i = 0; i<todoList.length; i++){ 
      const todoObject = todoList[i];
      //const name=todoObject.name;
      //const dueDate=todoObject.dueDate;
      const {name,dueDate} = todoObject; 

      const html =`
      <div>${name}</div>
      <div> ${dueDate}</div>

      <button onclick="todoList.splice(${i},1);
      renderTodolist();
      " class="delete-todo-button">Delete</button>`; // this technique called generating the html

      todoListHTML += html;

}
//console.log(todoListHTML);
document.querySelector('.todo-list').innerHTML = todoListHTML;
    }

//function created when we click the button add get the value from the input box
function addTodo(){ 
      const inputElement = document.querySelector('.name-input'); // ger the txt(todo task from the input)

      const todoName = inputElement.value; //store the todo task
                                           //also .value represent the value from tha text box thus we can change the value from the txt box
      const dateInputElement = document.querySelector('.dueDate-input')
      const dueDate = dateInputElement.value;

      todoList.push({    //push method to add the value to the array
            name:todoName,
            dueDate,
      });//adds the value to the array todList 

      //console.log(todoList);
      inputElement.value=''; //the value in the input field dissapear after the button add clicked

      renderTodolist();
}