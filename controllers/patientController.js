import Patient from '../models/Patient.js';

// CREATE
export const createPatient = async (req, res) => {
  try {
    const { name, surname, dni, birthDate, address, phone, email, obraSocial, observations, sessions } = req.body;

    const existingPatient =await Patient.findOne({ where: { dni }});
    if (existingPatient) {
      return res.status(400).json({ message: 'Ya existe un paciente con ese DNI'});
    }

    const patient = await Patient.create({
      name, surname, dni, birthDate, address, phone, email, obraSocial, observations, sessions
    });
    res.status(201).json(patient);

  } catch (error) {
    res.status(500).json({ message: error.message });

  }
};

// READ
export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json(patients);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
export const updatePatient = async (req, res) => {
  try {
    const { id, name, surname, dni, birthDate, addres, phone, email, obraSocial, observations, sessions } = req.body;
    const patient = await Patient.findByPk(id);
    if (!patient) {
      return res.status(404).json({ message: 'Paciente no encontrado' });
    }
    await patient.update({
      name, surname, dni, birthDate, addres, phone, email, obraSocial, observations, sessions
    });
    res.json(patient);

  } catch (error) {
    res.status(500).json({ message: error.message });

  }
}

// DELETE
export const deletePatient = async (req, res) => {
  try {
    const { id } = req.body;
    await Patient.destroy({ where: { id } });
    res.json({ message: 'Paciente eliminado correctamente' });

  } catch (error) {
    res.status(500).json({ message: error.message });
    
  }
}