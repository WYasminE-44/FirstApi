const express = require("express");

const app = express();
app.use(express.json());


app.get('/hello', (request,response) =>{
    response.send("Hola mundo");
});

const users = [];

app.post('/user', (request,response) => {
    users.push(request.body);
    response.send("Usuario agregado exitosamente")
});

app.delete("/user/:id", (request,response) => {
    const id =request.params.id;
    const user =users.find((user)=> user.id == id);
    users.splice(users.indexOf(user), 1);
    response.send("Usuario eliminado");
});

app.put("/user/:id", (request,response) =>{
    const id =request.params.id;
    const user =users.find((user)=> user.id == id);
    const newPassword = request.body.password;

    user.pwd = newPassword;
    users.push(user);

    response.send("usuario actualizado")
    
});

app.get("/users", (request,response) => {
    response.send(users);
});

app.listen(3000, () => {
    console.log("Example app on port" + 3000);
});