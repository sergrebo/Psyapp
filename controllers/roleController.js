import Role from '../models/Role.js';

// CREATE
export const createRole = async (req, res) => {
  try {
    const { name } = req.body;
    const role = await Role.create({ name });
    res.status(201).json(role);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ
export const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.findAll();
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
export const updateRole = async (req, res) => {
  try {
    const { name } = req.body;
    const role = await Role.findOne({ where: { name: name } })
    if (!role) {
      return res.status(404).json({ message: 'Role no encontrado' });
    }
    await Role.update({ name }, { where: { id: role.id } });
    res.json({ message: 'Rol actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// DELETE
export const deleteRole = async (req, res) => {
  try {
    const { name } = req.body;
    const role = await Role.findOne({ where: { name: name } })
    if (!role) {
      return res.status(404).json({ message: 'Role no encontrado' });
    }
    await Role.destroy({ where: { id: role.id } });
    res.json({ message: 'Rol eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
