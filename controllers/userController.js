import bcrypt from 'bcrypt';
import User from '../models/User.js';
import Role from '../models/Role.js';

export const createUser = async (req, res) => {
    try {
        // Obtener datos del cuerpo de la solicitud
        const { name, email, password, roleId } = req.body;
        
        // Confirmo que el usuario no exista previamente.
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Ya existe un usuario con ese email' });
        }

        // Encriptar la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Crear el usuario con el roleId
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            roleId
        });
        
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            include: [{
                model: Role,
                attributes: ['name']
            }]
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findByPk(id, {
            include: [{
                model: Role,
                attributes: ['name']
            }]
        });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};