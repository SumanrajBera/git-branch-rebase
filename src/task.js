const tasks = [
    { id: 1, title: "Learn Git", completed: false },
    { id: 2, title: "Build an API", completed: false }
];

const getTasks = () => {
    return [...tasks].reverse();
};

module.exports = { getTasks };