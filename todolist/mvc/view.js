import { TodoController } from "./controller.js";
import { TodoModel } from "./model.js";


class TodoView {
  constructor() {
    this.model = new TodoModel();
    this.controller = new TodoController(this.model);

    this.form = document.querySelector("#todo-form");
    this.input = document.querySelector("#todo-input");
    this.list = document.querySelector("#todo-list");
    this.filterButtons = document.querySelectorAll(".filter-button");

    this.currentFilter = "all";

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.controller.handleAdd(this.input.value);
      this.input.value = "";
    });

    this.filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.currentFilter = btn.dataset.filter;
        this.render();
      });
    });

    this.model.addEventListener("change", () => this.render());

    this.render();
  }

  render() {
    this.list.innerHTML = "";

    const todos = this.model.getTodos().filter((todo) => {
      if (this.currentFilter === "active") return !todo.completed;
      if (this.currentFilter === "completed") return todo.completed;
      return true;
    });

    todos.forEach((todo) => {
        const li = document.createElement("li");
        li.textContent = todo.text;
        li.style.cursor = "pointer";
        if (todo.completed) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }


        li.addEventListener("click", () => {
            this.controller.handleToggle(todo.id);
        });

        this.list.appendChild(li);
    });
  }
}

new TodoView();