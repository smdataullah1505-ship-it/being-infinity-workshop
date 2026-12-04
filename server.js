const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));


var users=[
    {
        id: 1,
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        id: 2,
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

let nextId = 3;

function findIndex(id){
        for (let i = 0; i < users.length; i++) {
            if (users[i].id === id) {
                return i;
            }
        }
        return -1;
}

app.get("/api/users",function(req,res){
    return res.status (200).json(users);
})

app.get("/api/users/randomuser",function(req, res){
    if(users.length===0){
        return res.status(404).json({
            "message":"No users found"

        });
    }
    var randomIndex=Math.floor(Math.random()*users.length);
    return res.json(users[randomIndex]);
})

app.get("/api/users/:id",function(req,res){
    var index = findIndex(Number(req.params.id));
    if(index === -1){
        return res.status(404).json({
            "message":"User not found with id : "+req.params.id
        });
    }
    return res.status(200).json(users[index]);
})
app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"Please provide name, gender and image for the user"
        });
    }
    var newUser = {
        id: nextId++,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image
    };
    users.push(newUser);
    return res.status(201).json({
        "message":"User created successfully",
        "user": newUser
    });
});

app.patch("/api/users/:id",function(req,res){
	var u = req.body;
	var id = Number(req.params.id);
	var index = findIndex(id);;
	if(index == -1)		return res.status(404).json({"Message":"User Not Found id:"+id});

	if(u.name)
	{
		users[index].name = u.name;
	}
	if(u.gender)
	{
		users[index].gender = u.gender;
	}
	if(u.image)
	{
		users[index].image = u.image;
	}
	
	res.status(201).json({"Message":"Updated user","User":users[index]});

})

app.delete("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1)
        return res.status(404).json({
    "Message": "User Not Found id:" + id
});

    var deleted = users.splice(index, 1);

    res.status(200).json({
        "Message": "Deleted user",
        "User": deleted[0]
    });
});

app.listen(port,function(){
    console.log("Server is running on: http://localhost:" + port);
})