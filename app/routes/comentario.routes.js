module.exports = app => {
    const comentario = require("../controllers/comentario.controller.js");
    var router = require("express").Router();
    // Create a new comentario
    router.post("/create/", comentario.create);
    // Retrieve all Comentario
    router.get("/", comentario.findAll);
    // Retrieve all published Comentario
    router.get("/status", comentario.findAllStatus);
    // Retrieve a single Comentario with id
    router.get("/:id", comentario.findOne);
    // Update a Comentario with id
    router.put("/update/:id", comentario.update);
    // Delete a Comentario with id
    router.delete("/delete/:id", comentario.delete);
    // Delete all comentario
    router.delete("/delete/", comentario.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/comentario/
    app.use("/api/comentario", router);
};