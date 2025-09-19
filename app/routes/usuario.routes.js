module.exports = app => {
    const usuario = require("../controllers/usuario.controller.js");
    var router = require("express").Router();
    // Create a new Usuario
    router.post("/create/", usuario.create);
    // Retrieve all Usuario
    router.get("/", usuario.findAll);
    // Retrieve all published Usuario
    router.get("/status", usuario.findAllStatus);
    // Retrieve a single Usuario with id
    router.get("/:id", usuario.findOne);
    // Update a Usuario with id
    router.put("/update/:id", usuario.update);
    // Delete a Usuario with id
    router.delete("/delete/:id", usuario.delete);
    // Delete all usuario
    router.delete("/delete/", usuario.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/usuario/
    app.use("/api/usuario", router);
};