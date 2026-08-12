import bcrypt from 'bcrypt';
import User from '../models/User.js';
import Role from '../models/Role.js';

// CREATE
export const createUser = async (req, res) => {
  try {
    // Obtener datos del cuerpo de la solicitud
    const { name, email, password, roleId } = req.body;

    // Validar los datos de la request???

    // Confirmo que el usuario no exista previamente.
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Ya existe el usuario con ese email' });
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

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email: email } });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({ message: 'Login successful', user });
    // Aqui debe redireccionarse a la interfaz de usuario

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// READ
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({});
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

// UPDATE
export const updateUser = async (req, res) => {
  try {
    const { id, name, email, password, roleId } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    await User.update({ name, password, roleId }, { where: { id } });
    res.json({ message: 'Usuario actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// DELETE
export const deleteUser = async (req, res) => {
  try {
    const { email } = req.body;
    await User.destroy({ where: { email } });
    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}