/**
 * Function to add a new task to the to-do list.
 */
function addTask() {
    const input = document.getElementById('todo-input');
    const taskText = input.value.trim();

    // Validate input
    if (taskText === '') {
        alert('Please enter a task.');
        return;
    }

    const ul = document.getElementById('todo-list');

    // Create a new list item element for the task
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create a button to remove the task
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    removeBtn.onclick = function() {
        ul.removeChild(li);
    };

    // Append the remove button to the list item
    li.appendChild(removeBtn);

    // Append the list item to the unordered list
    ul.appendChild(li);

    // Clear the input field after adding the task
    input.value = '';
}