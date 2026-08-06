import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class User extends Model {}

User.init(
    {
        name: {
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
        roleId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'roles',
                key: 'id'
            }
        },
    },
    {
        sequelize,
        modelName: 'User',
        tableName: 'users',
        timestamps: true, // Agrega createdAt y updatedAt automáticamente
    }
);

export default User;

// Borre la columna id porque Sequelize la agrega automáticamente como clave primaria y autoincremental.
// DataTypes.INTEGER / STRING / ENUM: tipos de dato de cada columna.
// autoIncrement: true: el id se genera solo (1, 2, 3...).
// allowNull: false: la columna es obligatoria (no puede estar vacía).
// unique: true: no puede haber dos emails iguales.
// Por defecto, Sequelize agrega automáticamente los campos createdAt y updatedAt a cada modelo, utilizando el tipo de datos DataTypes.DATE (que mapea a DATETIME en la base de datos).
// El campo createdAt se establece con la fecha de inserción del registro, mientras que updatedAt se actualiza con cada modificación del registro.