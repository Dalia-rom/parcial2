// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Comentario = db.comentario;
const Op = db.Sequelize.Op;

// Create and Save a new Comentario
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el texto, de lo contrario returna error
    if (!req.body.texto) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Comentario, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const comentario = {
        id_usuario: req.body.id_usuario,
        texto: req.body.texto,
        like: req.body.like,
    };

    // Save a new Comentario into the database
    Comentario.create(comentario)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the comentario."
            });
        });
};

// Retrieve all Comentarios from the database.
exports.findAll = (req, res) => {
    const texto = req.query.texto;
    var condition = texto ? { texto: { [Op.iLike]: `%${texto}%` } } : null;

    Comentario.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving comentarios."
            });
        });
};

// Find a single Comentario with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Comentario.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Cliente with id=" + id
            });
        });
};

// Update a Tutorial by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Comentario.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Comentario was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Comentario with id=${id}. Maybe Comentario was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Comentario with id=" + id
            });
        });
};

// Delete a Comentario with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos
    Comentario.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Comentario was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Comentario with id=${id}. El comentario no fue encontrado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Tutorial with id=" + id
            });
        });
};

// Delete all Comentarios from the database.
exports.deleteAll = (req, res) => {
    Comentario.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Comentarios were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all comentarios."
            });
        });
};

// find all active Comentarios, basado en el atributo status vamos a buscar que solo los comentarios activos
exports.findAllStatus = (req, res) => {
    Comentario.findAll({ where: { status: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving Comentarios."
            });
        }); 
};