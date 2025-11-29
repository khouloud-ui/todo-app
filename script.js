function addTask() {
    const taskInput = document.getElementById('taskInput');// <input type="text" id="taskInput" placeholder="What needs to be done?">
    
    // JavaScript uses document to access elements on the page.
    // getElementById('taskInput') This means:👉 “Go to the HTML page and find the element whose id is taskInput.”
    
    const taskText = taskInput.value.trim();
    //.value gets the current text inside the input box.
    // .trim() is a JavaScript string method.It removes spaces at the start and end of the text.
    //ex: taskText = "khouloud"
    

    if (taskText === '') {
        alert('Please enter a task');
        return;// stop the function so no empty task is added
        // Without return, the rest of the function would run and try to add an empty task — which we don’t want.
    }
    const taskList = document.getElementById('taskList');//<ul id="taskList"></ul>
    const listItem = document.createElement('li');//Creates a new <li> element in memory (not on page yet)

     // Task text span
    const taskSpan = document.createElement('span');//creates a new HTML <span> element in memory.
    taskSpan.textContent = taskText;//.textContent is a property that sets the text inside an element.
    // ex: <span>khouloud</span>

    // Complete button
    const completeButton = document.createElement('button');//Creates a new <button> element in memory
    completeButton.innerHTML = '✔'; // .innerHTML sets the content inside the button.<button>✔</button>

    completeButton.onclick = () => {
        taskSpan.classList.toggle('completed');
        //.toggle('completed') → if the class completed exists, remove it; if it doesn’t exist, add it.
        //.classList is a JavaScript property that gives you easy access to all the classes of an element.
        //ex: <span class="completed">khouloud</span>
        //Click the button again → .toggle('completed') removes the class

    };

     // Remove button
    const removeButton = document.createElement('button');//Creates a new <button> element in memory
    removeButton.textContent = 'Remove';//<button>Remove</button>
    removeButton.className = 'remove-btn';//<button class="remove-btn">Remove</button>
    removeButton.onclick = () => {
        taskList.removeChild(listItem);//removes this task from the list.
    };

     // Append everything.After appendChild, the element becomes visible on the webpage.
     //.appendChild() is a JavaScript DOM function that adds one HTML element inside another HTML element.
    listItem.appendChild(completeButton);//<li><button>✔</button></li>

    listItem.appendChild(taskSpan);
//  <li>
//   <button>✔</button>
//   <span>khouloud</span>
//  </li>

    listItem.appendChild(removeButton);
// <li>
//   <button>✔</button>
//   <span>khouloud</span>
//   <button class="remove-btn">Remove</button>
// </li>

    taskList.appendChild(listItem);
// <ul id="taskList">
//   <li>
//     <button>✔</button>
//     <span>Buy groceries</span>
//     <button class="remove-btn">Remove</button>
//   </li>
// </ul>
    taskInput.value = ''; // Clear input field

}