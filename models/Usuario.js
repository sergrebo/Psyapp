import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Usuario extends Model {}

Usuario.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        rol: {
            type: DataTypes.ENUM('administrador', 'profesional'),
            allowNull: false,
            defaultValue: 'profesional',
        },
    },
    {
        sequelize,
        modelName: 'Usuario',
        tableName: 'usuarios',
        timestamps: true, // Agrega createdAt y updatedAt automáticamente
    }
);

export default Usuario;

// DataTypes.INTEGER / STRING / ENUM: tipos de dato de cada columna.
// autoIncrement: true: el id se genera solo (1, 2, 3...).
// allowNull: false: la columna es obligatoria (no puede estar vacía).
// unique: true: no puede haber dos emails iguales.
// ENUM('administrador', 'profesional'): solo acepta esos dos valores.
// defaultValue: 'profesional': si no se aclara, asume profesional.
// Por defecto, Sequelize agrega automáticamente los campos createdAt y updatedAt a cada modelo, utilizando el tipo de datos DataTypes.DATE (que mapea a DATETIME en la base de datos).
// El campo createdAt se establece con la fecha de inserción del registro, mientras que updatedAt se actualiza con cada modificación del registro.