// Importamos la clase principal de la librería Sequelize.
import { Sequelize } from "sequelize";

// Inicializamos la instancia de Sequelize para SQLite
const sequelize = new Sequelize({
  
  // Motor de la base de datos que vamos a usar. En este caso, SQLite.
  dialect: 'sqlite',

  //Especificamos donde se guardará el archivo físico de la base de datos
  storage: './database.sqlite',

  // Opcional: registro de consultas SQL la consola.
  logging: console.log,
});

export default sequelize;

// Al usar SQLite no es necesario especificar host, puerto, usuario ni contraseña como en MySQL pues es una base de datos file-based
// SQLite, no necesitas un servidor separado ni credenciales de usuario/contraseña.

// dialect: 'sqlite': Le indicamos a Sequelize que trabajaremos con SQLite (en lugar de MySQL o PostgreSQL).
// storage: './database.sqlite': Esto creará un archivo llamado database.sqlite en la raíz de tu proyecto. Toda tu información se guardará de manera local y segura en este único archivo.
// export default sequelize: Exportamos la conexión configurada para poder importarla en nuestro archivo server.js y en nuestros futuros modelos.