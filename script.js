const todoForm = document.querySelector('#todo-form');
const todoInput = document.querySelector('#todo-input');
const todoList = document.querySelector('#todo-list');
const todoTemplate = document.querySelector('#todo-item-template');

function createTodoItem(taskText) {
  const todoFragment = todoTemplate.content.cloneNode(true);
  const todoItem = todoFragment.querySelector('.todo-item');
  const todoText = todoFragment.querySelector('.todo-item__text');
  const todoCheckbox = todoFragment.querySelector('.todo-item__checkbox');
  const deleteButton = todoFragment.querySelector('.todo-item__delete');

  todoText.textContent = taskText;

  todoCheckbox.addEventListener('change', () => {
    todoItem.classList.toggle('todo-item--completed', todoCheckbox.checked);
  });

  deleteButton.addEventListener('click', () => {
    todoItem.remove();
  });

  return todoFragment;
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const taskText = todoInput.value.trim();
  if (!taskText) {
    return;
  }

  const todoItem = createTodoItem(taskText);
  todoList.appendChild(todoItem);
  todoForm.reset();
  todoInput.focus();
});
