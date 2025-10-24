const express = require('express');
const router = express.Router();
const {
  getAllCuentas,
  getCuentaById,
  searchCuentas,
  getCuentasBalance
} = require('../controllers/cuentasController');

// Endpoint: GET /cuentas - Lista todas las cuentas O busca por query params
router.get('/cuentas', (req, res) => {
  if (Object.keys(req.query).length > 0) {
    return searchCuentas(req, res);
  }
  getAllCuentas(req, res);
});

// Endpoint: GET /cuenta/:id - Obtiene una cuenta por ID
router.get('/cuenta/:id', getCuentaById);

// Endpoint: GET /cuentasBalance - Obtiene el balance total de cuentas activas
router.get('/cuentasBalance', getCuentasBalance);

module.exports = router;