export class TodoController {
    constructor(model) {
        this.model = model;
    }

    handleAdd(text) {
        if (text.trim()) {
            this.model.addTodo(text.trim());
        }
    }

    handleToggle(id) {
        this.model.toggleTodo(id);
    }
}