interface ToDo {
  text: string;
  id: number;
}

const TODOS_KEY = "todos";

export function initToeat(): void {
  const toDoForm = document.querySelector<HTMLFormElement>("#todo-form")!;
  const toDoInput = toDoForm.querySelector<HTMLInputElement>("#todo-form input")!;
  const toDoList = document.querySelector<HTMLUListElement>("#todo-list")!;

  let toDos: ToDo[] = [];

  function saveToDos(): void {
    localStorage.setItem(TODOS_KEY, JSON.stringify(toDos));
  }

  function deleteToDo(event: MouseEvent): void {
    const li = (event.target as HTMLElement).parentElement!;
    li.remove();
    toDos = toDos.filter((toDo) => toDo.id !== parseInt(li.id));
    saveToDos();
  }

  function paintToDo(newTodo: ToDo): void {
    const li = document.createElement("li");
    li.id = String(newTodo.id);
    const span = document.createElement("span");
    span.innerText = newTodo.text;
    const button = document.createElement("button");
    button.innerText = "❌";
    button.addEventListener("click", deleteToDo);
    li.appendChild(span);
    li.appendChild(button);
    toDoList.appendChild(li);
  }

  function handleTodoSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const newTodo = toDoInput.value;
    console.log(toDoInput.value);
    toDoInput.value = "";
    const newTodoObj: ToDo = {
      text: newTodo,
      id: Date.now(),
    };
    toDos.push(newTodoObj);
    paintToDo(newTodoObj);
    saveToDos();
  }

  toDoForm.addEventListener("submit", handleTodoSubmit);

  const savedToDos = localStorage.getItem(TODOS_KEY);

  if (savedToDos !== null) {
    const parsedToDos: ToDo[] = JSON.parse(savedToDos);
    toDos = parsedToDos;
    parsedToDos.forEach(paintToDo);
  }
}
