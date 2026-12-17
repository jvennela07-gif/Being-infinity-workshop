var express = require("express");
var app = express();
var port = process.env.PORT || 8000;

app.use(express.json());
app.use(express.static("frontend"));

var users = [
  {
    id: 1,
    name: "John Doe",
    gender: "Male",
    image: "john.png",
  },
  {
    id: 2,
    name: "Jane Doe",
    gender: "Female",
    image: "jane.png",
  },
];

var nextId = 3;

function findIndex(id) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].id == id) {
      return i;
    }
  }
  return -1;
}

// 1. GET all users
app.get("/api/users", function (req, res) {
  return res.status(200).json(users);
});

// 2. GET random user (MUST come BEFORE /api/users/:id)
app.get("/api/users/randomuser", function (req, res) {
  if (users.length === 0) {
    return res.status(404).json({ message: "No users available" });
  }
  var randomIndex = Math.floor(Math.random() * users.length);
  return res.status(200).json(users[randomIndex]);
});

// 3. GET single user by ID
app.get("/api/users/:id", function (req, res) {
  var id = Number(req.params.id);
  var index = findIndex(id);
  if (index == -1) {
    return res.status(404).json({ message: "user not found" });
  }
  return res.status(200).json(users[index]);
});

// 4. POST create a new user
app.post("/api/users", function (req, res) {
  if (!req.body.name || !req.body.gender) {
    return res.status(400).json({
      message: "Bad Request: Atleast name and gender are required to create a user",
    });
  }
  var newUser = {
    id: nextId++,
    name: req.body.name,
    gender: req.body.gender,
    image: req.body.image || "default.png",
  };
  users.push(newUser);
  return res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
});

// 5. PUT update an existing user
app.put("/api/users/:id", function (req, res) {
  var id = Number(req.params.id);
  var index = findIndex(id);
  if (index == -1) {
    return res.status(404).json({ message: "user not found" });
  }

  users[index].name = req.body.name || users[index].name;
  users[index].gender = req.body.gender || users[index].gender;
  users[index].image = req.body.image || users[index].image;

  return res.status(200).json({
    message: "User updated successfully",
    user: users[index],
  });
});

// 6. DELETE remove a user
app.delete("/api/users/:id", function (req, res) {
  var id = Number(req.params.id);
  var index = findIndex(id);
  if (index == -1) {
    return res.status(404).json({ message: "user not found" });
  }

  users.splice(index, 1);
  return res.status(200).json({ message: "User deleted successfully" });
});

app.listen(port, function () {
  console.log("Server is running on port: http://localhost:" + port);
});
