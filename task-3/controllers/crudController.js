let users = [];


const createUser = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ success: false, message: "name and email is required" });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    }
    users.push(newUser);
    return res.status(201).json({ success: true, message: "user created successfully", user: newUser });

}

const getUser = (req, res) => {
    return res.status(200).json({ success: true, message: "all users", users })
}

const getUserById = (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ success: false, message: "user not found" });
    }
    return res.status(200).json({ success: true, message: "user found By id", user })
}

const updateUser = (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }
    const { name, email } = req.body;
    if (name) user.name = name;
    if (email) user.email = email;

    return res.status(200).json({ success: true, message: "user updated successfully", user })

}

const deleteUser = (req, res) => {
    const userID = parseInt(req.params.id);

    const user = users.find(u => u.id === userID);
    if (!user) {
        return res.status(404).json({ success: false, message: "user not found" });
    }
    const index = users.indexOf(user);
    users.splice(index, 1);
    return res.status(200).json({ success: true, message: "user deleted successfully", user })

}

export { createUser, getUser, getUserById, updateUser, deleteUser }