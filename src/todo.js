import { parseISO, isValid } from "date-fns";

export const PRIORITIES = ["low", "medium", "high"];
const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

export class Todo  {
  constructor({
    id = crypto.randomUUID(),
    title,
    description = "",
    dueDate = "",
    priority = "medium",
    completed = false,
  }) {
    this.id = id;
    this.completed = completed;
    this.edit({ title, description, dueDate, priority });
  }

  toggleCompleted() {
    this.completed = !this.completed;
  }

  edit({
    title = this.title,
    description = this.description,
    dueDate = this.dueDate,
    priority = this.priority,
  }) {

    if (!title?.trim()) {
      throw new Error("A todo needs a title");
    }
    this.#validateDueDate(dueDate);
    this.#validatePriority(priority);

    this.title = title.trim();
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
  }

  #validateDueDate(dueDate) {
    if (dueDate === "") return; 

    if (!DATE_FORMAT.test(dueDate) || !isValid(parseISO(dueDate))) {
      throw new Error(`Invalid dueDate: "${dueDate}". Expected YYYY-MM-DD.`);
    }
  }

  #validatePriority(priority) {
    if (!PRIORITIES.includes(priority)) {
      throw new Error(`Unknown priority: ${priority}`);
    }
  }
}
export class Project{
  constructor({
    id=crypto.randomUUID(),
    name,
    todos=[]
  }){
    this.id=id,
    this.name=name.trim();
    this.todos=todos;
  }

  addTodo(todo){
    return this.todos.find((todo)=>todo.id===id);
  }
  findTodo(todo){
    return this.todos.find((todo)=>todo.id===id);
  }
  deleteTodo(id){
    this.todos=this.todos.filter((todo)=>todo.id !==id);
  }
}