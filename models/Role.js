import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class Role extends Model {}

Role.init(
    {
        name: {
            type: DataTypes.STRING,
            defaultValue: 'profesional',
            allowNull: false,
            unique: true,
        },
    },
    {
        sequelize,
        modelName: 'Role',
        tableName: 'roles',
        // Entiendo que los timestamps no es necesario agregarlos porque lo hace automaticamente Sequelize.
    },
);

export default Role;