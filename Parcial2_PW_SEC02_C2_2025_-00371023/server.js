const express = require('express');
const cors = require('cors');
const cuentasRoutes = require('./routes/cuentas');

const app = express();
const PORT = 3130;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/', cuentasRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: 'Servidor funcionando correctamente',
    endpoints: {
      todasLasCuentas: 'GET /cuentas',
      cuentaPorId: 'GET /cuenta/:id',
      buscarCuentas: 'GET /cuentas?queryParam=valor',
      balanceCuentas: 'GET /cuentasBalance'
    }
  });
});

// Manejo de errores 404
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    message: `La ruta ${req.originalUrl} no existe`
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
});