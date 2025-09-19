//Utilizamos module.export para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
// usamos el sequelize.defina para "definir" el nombre de la entity en la BD, en este caso "comentario"
// Usamos type.Sequelize para definir el tipo de datos de cada atributo de la entidad
    const Comentario = sequelize.define("comentario", {
        id_comentario: {
            type: Sequelize.INTEGER
        },
        id_usuario: {
            type: Sequelize.INTEGER
        },
        texto: {
            type: Sequelize.STRING
        },
        like: {
            type: Sequelize.INTEGER
        }
    });
    return Comentario;
};