const users = [
    { id: 1, name: "Sam", role: "admin" }
];

const getUsers = () => users;

const createUser = (name, role = "employee") => {
    if (!name || typeof name !== "string") {
        throw new Error("Invalid username");
    }

    const user = {
        id: users.length + 1,
        name,
        role
    };

    users.push(user);

    return user;
};

const getUserById = (id) => {
    return users.find(user => user.id === id);
};

module.exports = {
    getUsers,
    createUser,
    getUserById
};