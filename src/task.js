const tasks = [
    { id: 1, title: "Learn Git", completed: false },
    { id: 2, title: "Build an API", completed: false }
];

const getTasks = () => {
    return tasks.filter(task => !task.completed).slice().reverse();
};

const createTask = (title) => {
    if (!title || typeof title !== "string") {
        throw new Error("Invalid task title");
    }

    const task = {
        id: tasks.length + 1,
        title,
        completed: false
    };

    tasks.push(task);

    return task;
};

const completeTask = (id) => {
    const task = tasks.find(task => task.id === id);

    if (!task) {
        throw new Error("Task not found");
    }

    task.completed = true;

    return task;
};

module.exports = {
    getTasks,
    createTask,
    completeTask
};