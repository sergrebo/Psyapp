import { Sequelize } from "sequelize";

// Inicializamos la instancia de Sequelize para SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  //Especificamos donde se guardará el archivo físico de la base de datos
  storage: './database.sqlite',
  // Opcional: dejamos el registro de consultas SQL en 'false' para que la consola no se sature.
  // Puedes cambiarlo a 'console.log' si deseas ver las consultas SQL que Sequelize genera por detrás.
  logging: false,
});

export default sequelize;

// import { Sequelize } }: Importamos la clase principal de la librería Sequelize.
// dialect: 'sqlite': Le indicamos a Sequelize que trabajaremos con SQLite (en lugar de MySQL o PostgreSQL).
// storage: './database.sqlite': Esto creará un archivo llamado database.sqlite en la raíz de tu proyecto. Toda tu información se guardará de manera local y segura en este único archivo.
// export default sequelize: Exportamos la conexión configurada para poder importarla en nuestro archivo server.js y en nuestros futuros modelos.