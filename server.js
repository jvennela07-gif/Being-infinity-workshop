var express = require("express");
var app = express();
var port = process.env.PORT || 8000;
app.use(express.json());
app.use(express.static("frontend"));
var users=[{
    "id":1,
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {   "id":2,
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }]
var nextId = 3;
    app.get("/api/users",function(req,res){
        return res.status(200).json(users);
    })
    function findIndex(id){
        for(var i=0;i<users.length;i++){
            if(users[i].id==id){
                return i;
            }
        }
        return -1;
    }
    app.get("/api/users/:id",function(req,res){
        var id=Number(req.params.id);
        var index=findIndex(id);
        if(index==-1){
            return res.status(404).json({"message":"user not found"});
        }
        return res.json(users[index]);
    })
app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"Bad Request: Atleast name and gender are required to create a user"
        });
    }
    var newUser={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    };
    users.push(newUser);
    return res.status(201).json({
        "message":"User created successfully"
    });
})
app.listen(port,function(){
    console.log("Server is running on port: http://localhost:"+port);
});
