const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const User = require('./models/User');

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pronosticos-mundial');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();

    // Borra todos los usuarios antes de crear los nuevos
    await User.deleteMany();

    // Hashea la contraseña para el usuario admin
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    // Crea el usuario admin
    const createdUsers = await User.insertMany([
      {
        name: 'Administrador Principal',
        email: 'admin@mundial.com',
        password: hashedPassword,
        role: 'admin',
        points: 0
      },
      {
        name: 'Usuario Común',
        email: 'usuario@mundial.com',
        password: hashedPassword,
        role: 'user',
        points: 0
      }
    ]);

    console.log('Datos de prueba importados a MongoDB exitosamente!');
    console.log('--- ADMIN ---');
    console.log('Email:', createdUsers[0].email);
    console.log('Pass:', 'admin123');
    process.exit();
  } catch (error) {
    console.error(`Error de Inserción: ${error}`);
    process.exit(1);
  }
};

importData();
