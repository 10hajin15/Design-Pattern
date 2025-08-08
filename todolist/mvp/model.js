export class TodoModel extends EventTarget {
    constructor() {
        super();
        this.todos = [];
    }

    addTodo(text) {
        this.todos.push({id: Date.now(), text, completed: false});
        this._notify();
    }

    toggleTodo(id) {
        const todo = this.todos.find((t) => t.id == id);
        if(todo) {
            todo.completed = !todo.completed;
            this._notify();
        }
    }

    getTodos() {
        return [...this.todos];
    }

    _notify() {
        this.dispatchEvent(new CustomEvent('update'))
    }
} 