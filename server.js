import express from 'express';
import rolesRouter from './routes/roles.js';
import usersRouter from './routes/users.js';
import loginRouter from './routes/login.js';
import sequelize from './config/database.js';
// sequelize.sync({ alter: true }) solo crea las tablas de los modelos que estén cargados en memoria. 
// Si creás el archivo pero nadie lo importa, Sequelize no lo conoce y no va a crear la tabla.
import './models/User.js';
import './models/Role.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para permitir que el servidor reciba y entineda formato JSON
app.use(express.json());

// Servir los archivos estáticos de la carpeta 'public' (nuestra futura interfaz)
app.use(express.static('public'));

// Ruta de prueba (Health Check) para comprobar que la API responde
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'El servidor está activo y funcionando' });
});

app.use('/roles', rolesRouter);

app.use('/login', loginRouter);

app.use('/users', usersRouter);

// Función asíncrona para arrancar la base de datos y el servidor
async function startServer() {
  try {
    // Probamos que la conexión a SQLite sea correcta
    await sequelize.authenticate();
    console.log('✅ Conexión con la base de datos SQLite establecida con éxito.');

    // Sincronizamos los modelos de Sequelize con la base de datos
    // 'alter: true' ajusta las tablas en el archivo .sqlite si realizamos cambios en los modelos
    await sequelize.sync({ alter: true });
    console.log('✅ Modelos de base de datos sincronizados')

    // Encendemos el servidor en el puerto configurado
    app.listen(PORT, () => {
      console.log(`🚀 Servidor ejecutandose en: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log('❌ Error al iniciar el servidor o conectar la base de datos: ', error);
  }
}

// Llamamos a la función para arrancar el servidor
startServer();