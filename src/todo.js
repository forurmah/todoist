const PRIORITIES = ["low", "medium", "high"];

export class Todo {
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
    this.setPriority(priority);
    this.edit({ title, description, dueDate });
  }

  toggleCompleted() {
    this.completed = !this.completed;
  }

  setPriority(priority) {
    if (!PRIORITIES.includes(priority)) {
      throw new Error(`Unknown priority: ${priority}`);
    }
    this.priority = priority;
  }

  edit({
    title = this.title,
    description = this.description,
    dueDate = this.dueDate,
  }) {
    if (!title?.trim()) {
      throw new Error("A todo needs a title");
    }
    this.title = title.trim();
    this.description = description;
    this.dueDate = dueDate;
  }
}