const cuentas = require('../data/cuentas.json');

// GET /cuentas - Lista todas las cuentas
const getAllCuentas = (req, res) => {
  try {
    res.json({
      count: cuentas.length,
      data: cuentas
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al obtener las cuentas',
      message: error.message
    });
  }
};

// GET /cuenta/:id - Obtiene una cuenta por ID
const getCuentaById = (req, res) => {
  try {
    const { id } = req.params;
    const cuenta = cuentas.find(c => c._id === id);
    
    if (!cuenta) {
      return res.json({
        finded: false,
        account: null
      });
    }
    
    res.json({
      finded: true,
      account: cuenta
    });
  } catch (error) {
    res.status(500).json({
      error: 'Error al buscar la cuenta',
      message: error.message
    });
  }
};

// GET /cuentas?queryParam=valor - Busca cuentas por parámetro
const searchCuentas = (req, res) => {
  try {
    const { id, nombre, genero } = req.query;
    
    let resultados = [];
    
    if (id) {
      resultados = cuentas.filter(c => c._id === id);
    } else if (nombre) {
      resultados = cuentas.filter(c => 
        c.name.toLowerCase().includes(nombre.toLowerCase())
      );
    } else if (genero) {
      resultados = cuentas.filter(c => 
        c.gender.toLowerCase() === genero.toLowerCase()
      );
    }
    
    if (resultados.length === 0) {
      return res.json({
        finded: false,
        account: null,
        data: []
      });
    }
    
    if (resultados.length === 1) {
      return res.json({
        finded: true,
        account: resultados[0],
        data: null
      });
    }
    
    res.json({
      finded: true,
      account: null,
      data: resultados
    });
    
  } catch (error) {
    res.status(500).json({
      error: 'Error al buscar cuentas',
      message: error.message
    });
  }
};

// GET /cuentasBalance - Obtiene el balance total de cuentas activas
const getCuentasBalance = (req, res) => {
  try {
    const cuentasActivas = cuentas.filter(c => c.isActive === true);
    
    if (cuentasActivas.length === 0) {
      return res.json({
        status: false,
        accountBalance: 0
      });
    }
    
    const totalBalance = cuentasActivas.reduce((sum, cuenta) => {
      return sum + parseFloat(cuenta.balance);
    }, 0);
    
    res.json({
      status: true,
      accountBalance: totalBalance.toFixed(2)
    });
    
  } catch (error) {
    res.status(500).json({
      error: 'Error al calcular el balance',
      message: error.message
    });
  }
};

module.exports = {
  getAllCuentas,
  getCuentaById,
  searchCuentas,
  getCuentasBalance
};