import bcrypt from 'bcrypt';
import Usuario from '../models/Usuario.js';

export const crearUsuario = async (req, res) => {
    try {
        // Obtener datos del cuerpo de la solicitud
        const { nombre, email, password } = req.body;
    }
}