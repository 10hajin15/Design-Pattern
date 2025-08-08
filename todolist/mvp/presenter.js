import { TodoModel } from './model.js';
import { TodoView } from './view.js';

export class TodoPresenter {
  constructor() {
    this.model = new TodoModel();
    this.view = new TodoView(this);

    this.model.addEventListener("update", () => this.view.render());
  }

  handleAdd(text) {
    if (text.trim()) this.model.addTodo(text.trim());
  }

  handleToggle(id) {
    this.model.toggleTodo(id);
  }

  getTodos() {
    return this.model.getTodos();
  }
}
