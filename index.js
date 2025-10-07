const express = require('express');
const cors = require('cors');
const { randomUUID } = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

// Datos iniciales en memoria (más variados para mejor testing)
let productos = [
  { id: randomUUID(), nombre: "Lapicero Azul", precio: 15.5, stock: 100, activo: true },
  { id: randomUUID(), nombre: "Cuaderno Universitario", precio: 45, stock: 50, activo: true },
  { id: randomUUID(), nombre: "Borrador Blanco", precio: 8.0, stock: 200, activo: false },
  { id: randomUUID(), nombre: "Regla 30cm", precio: 12.5, stock: 75, activo: true },
  { id: randomUUID(), nombre: "Calculadora Científica", precio: 89.99, stock: 25, activo: true },
  { id: randomUUID(), nombre: "Marcador Rojo", precio: 18.0, stock: 0, activo: false },
  { id: randomUUID(), nombre: "Tijeras Escolares", precio: 22.75, stock: 40, activo: true },
  { id: randomUUID(), nombre: "Pegamento en Barra", precio: 9.25, stock: 80, activo: true },
];

// Función para logging mejorado
function logRequest(req, method, endpoint) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${method} ${endpoint} - ${req.ip || 'unknown IP'}`);
}

// Utilidades de validación
const isBoolean = v => typeof v === 'boolean';
const isNumber = v => typeof v === 'number' && !Number.isNaN(v);
const validKeys = new Set(['nombre','precio','stock','activo']);

// Página de inicio con documentación
const homepageHTML = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>API REST de Productos</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; color: white; margin-bottom: 40px; }
        .header h1 { font-size: 3em; margin-bottom: 10px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
        .header p { font-size: 1.2em; opacity: 0.9; }
        .card { background: white; border-radius: 15px; padding: 30px; margin-bottom: 20px; box-shadow: 0 8px 25px rgba(0,0,0,0.1); }
        .endpoint { background: #f8f9fa; border-left: 4px solid #007bff; padding: 15px; margin: 10px 0; border-radius: 5px; }
        .method { display: inline-block; padding: 5px 10px; border-radius: 5px; color: white; font-weight: bold; margin-right: 10px; }
        .get { background: #28a745; }
        .post { background: #007bff; }
        .put { background: #ffc107; color: #333; }
        .patch { background: #17a2b8; }
        .delete { background: #dc3545; }
        code { background: #f1f3f4; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace; }
        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
        .stat-card { background: linear-gradient(45deg, #FF6B6B, #4ECDC4); color: white; padding: 20px; border-radius: 10px; text-align: center; }
        .btn { background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; margin: 5px; }
        .btn:hover { background: #0056b3; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 API REST de Productos</h1>
            <p>Sistema completo de gestión de productos con todos los métodos HTTP</p>
        </div>
        
        <div class="card">
            <h2>📊 Estadísticas en Tiempo Real</h2>
            <div class="stats">
                <div class="stat-card">
                    <h3 id="total-productos">Loading...</h3>
                    <p>Total Productos</p>
                </div>
                <div class="stat-card">
                    <h3 id="productos-activos">Loading...</h3>
                    <p>Productos Activos</p>
                </div>
                <div class="stat-card">
                    <h3 id="valor-inventario">Loading...</h3>
                    <p>Valor del Inventario</p>
                </div>
            </div>
        </div>

        <div class="card">
            <h2>📋 Endpoints Disponibles</h2>
            
            <div class="endpoint">
                <span class="method get">GET</span>
                <code>/productos</code>
                <p>Lista todos los productos. Filtros: <code>?minPrecio=10&maxPrecio=50&activo=true</code></p>
            </div>
            
            <div class="endpoint">
                <span class="method get">GET</span>
                <code>/productos/:id</code>
                <p>Obtiene un producto específico por su ID</p>
            </div>
            
            <div class="endpoint">
                <span class="method post">POST</span>
                <code>/productos</code>
                <p>Crea un nuevo producto. Requiere: nombre, precio, stock, activo</p>
            </div>
            
            <div class="endpoint">
                <span class="method put">PUT</span>
                <code>/productos/:id</code>
                <p>Reemplaza un producto completo (upsert - crea si no existe)</p>
            </div>
            
            <div class="endpoint">
                <span class="method patch">PATCH</span>
                <code>/productos/:id</code>
                <p>Actualiza un producto parcialmente</p>
            </div>
            
            <div class="endpoint">
                <span class="method delete">DELETE</span>
                <code>/productos/:id</code>
                <p>Elimina un producto</p>
            </div>
        </div>

        <div class="card">
            <h2>🔧 Endpoints de Utilidad</h2>
            
            <div class="endpoint">
                <span class="method get">GET</span>
                <code>/health</code>
                <p>Estado de salud de la API</p>
            </div>
            
            <div class="endpoint">
                <span class="method get">GET</span>
                <code>/stats</code>
                <p>Estadísticas detalladas del inventario</p>
            </div>
            
            <div class="endpoint">
                <span class="method post">POST</span>
                <code>/reset</code>
                <p>Restaurar datos iniciales</p>
            </div>
        </div>

        <div class="card">
            <h2>🧪 Pruebas Rápidas</h2>
            <button class="btn" onclick="testAPI('/productos')">Listar Productos</button>
            <button class="btn" onclick="testAPI('/productos?activo=true')">Solo Activos</button>
            <button class="btn" onclick="testAPI('/health')">Estado API</button>
            <button class="btn" onclick="testAPI('/stats')">Estadísticas</button>
            <div id="result" style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 5px; display: none;"></div>
        </div>
    </div>

    <script>
        async function loadStats() {
            try {
                const response = await fetch('/stats');
                const stats = await response.json();
                document.getElementById('total-productos').textContent = stats.totalProductos;
                document.getElementById('productos-activos').textContent = stats.productosActivos;
                document.getElementById('valor-inventario').textContent = '$' + stats.valorTotal.toFixed(2);
            } catch (error) {
                console.error('Error loading stats:', error);
            }
        }

        async function testAPI(endpoint) {
            const resultDiv = document.getElementById('result');
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = 'Cargando...';
            
            try {
                const response = await fetch(endpoint);
                const data = await response.json();
                resultDiv.innerHTML = '<strong>Resultado:</strong><pre>' + JSON.stringify(data, null, 2) + '</pre>';
            } catch (error) {
                resultDiv.innerHTML = '<strong>Error:</strong> ' + error.message;
            }
        }

        // Cargar estadísticas al inicio
        loadStats();
        // Actualizar cada 30 segundos
        setInterval(loadStats, 30000);
    </script>
</body>
</html>
`;

function validarProductoCompleto(body) {
  if (!body) return 'El cuerpo de la petición es requerido';
  if (typeof body.nombre !== 'string') return 'El campo "nombre" debe ser una cadena de texto';
  if (body.nombre.trim() === '') return 'El campo "nombre" no puede estar vacío';
  if (body.nombre.length > 100) return 'El campo "nombre" no puede exceder 100 caracteres';
  if (!isNumber(body.precio)) return 'El campo "precio" debe ser un número';
  if (body.precio < 0) return 'El campo "precio" no puede ser negativo';
  if (body.precio > 999999) return 'El campo "precio" no puede exceder 999,999';
  if (!isNumber(body.stock)) return 'El campo "stock" debe ser un número';
  if (body.stock < 0) return 'El campo "stock" no puede ser negativo';
  if (!Number.isInteger(body.stock)) return 'El campo "stock" debe ser un número entero';
  if (!isBoolean(body.activo)) return 'El campo "activo" debe ser true o false';
  return null;
}

function limpiarPatch(body) {
  const out = {};
  for (const k of Object.keys(body || {})) {
    if (validKeys.has(k)) out[k] = body[k];
  }
  return out;
}

// Ruta raíz - Página de inicio con documentación
app.get('/', (req, res) => {
  logRequest(req, 'GET', '/');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(homepageHTML);
});

// GET /productos (con filtros)
app.get('/productos', (req, res) => {
  logRequest(req, 'GET', '/productos');
  let out = [...productos];
  const { minPrecio, maxPrecio, activo } = req.query;

  if (minPrecio !== undefined) {
    const n = Number(minPrecio);
    if (Number.isNaN(n)) return res.status(400).json({ error: 'minPrecio debe ser numérico' });
    out = out.filter(p => p.precio >= n);
  }
  if (maxPrecio !== undefined) {
    const n = Number(maxPrecio);
    if (Number.isNaN(n)) return res.status(400).json({ error: 'maxPrecio debe ser numérico' });
    out = out.filter(p => p.precio <= n);
  }
  if (activo !== undefined) {
    if (!['true','false'].includes(String(activo))) {
      return res.status(400).json({ error: 'activo debe ser true o false' });
    }
    const b = String(activo) === 'true';
    out = out.filter(p => p.activo === b);
  }
  res.json(out);
});

// GET /productos/:id
app.get('/productos/:id', (req, res) => {
  logRequest(req, 'GET', `/productos/${req.params.id}`);
  const prod = productos.find(p => p.id === req.params.id);
  if (!prod) return res.status(404).json({ error: 'No encontrado' });
  res.json(prod);
});

// POST /productos
app.post('/productos', (req, res) => {
  logRequest(req, 'POST', '/productos');
  const err = validarProductoCompleto(req.body);
  if (err) return res.status(422).json({ error: err });

  const nuevo = {
    id: randomUUID(),
    nombre: req.body.nombre.trim(),
    precio: req.body.precio,
    stock: req.body.stock,
    activo: req.body.activo
  };

  productos.push(nuevo);
  res.status(201)
     .set('Location', `/productos/${nuevo.id}`)
     .json(nuevo);
});

// PUT /productos/:id (reemplazo completo; upsert)
app.put('/productos/:id', (req, res) => {
  logRequest(req, 'PUT', `/productos/${req.params.id}`);
  const err = validarProductoCompleto(req.body);
  if (err) return res.status(422).json({ error: err });

  const idx = productos.findIndex(p => p.id === req.params.id);
  const reemplazo = {
    id: req.params.id,
    nombre: req.body.nombre.trim(),
    precio: req.body.precio,
    stock: req.body.stock,
    activo: req.body.activo
  };

  if (idx === -1) {
    productos.push(reemplazo);
    return res.status(201)
              .set('Location', `/productos/${reemplazo.id}`)
              .json(reemplazo);
  } else {
    productos[idx] = reemplazo;
    return res.json(reemplazo); // 200 OK
  }
});

// PATCH /productos/:id (parcial)
app.patch('/productos/:id', (req, res) => {
  logRequest(req, 'PATCH', `/productos/${req.params.id}`);
  const idx = productos.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });

  const cambios = limpiarPatch(req.body);
  // Validaciones mejoradas por campo si vienen
  if ('nombre' in cambios) {
    if (typeof cambios.nombre !== 'string') {
      return res.status(422).json({ error: 'El campo "nombre" debe ser una cadena de texto' });
    }
    if (cambios.nombre.trim() === '') {
      return res.status(422).json({ error: 'El campo "nombre" no puede estar vacío' });
    }
    if (cambios.nombre.length > 100) {
      return res.status(422).json({ error: 'El campo "nombre" no puede exceder 100 caracteres' });
    }
    cambios.nombre = cambios.nombre.trim();
  }
  if ('precio' in cambios) {
    if (!isNumber(cambios.precio)) {
      return res.status(422).json({ error: 'El campo "precio" debe ser un número' });
    }
    if (cambios.precio < 0) {
      return res.status(422).json({ error: 'El campo "precio" no puede ser negativo' });
    }
    if (cambios.precio > 999999) {
      return res.status(422).json({ error: 'El campo "precio" no puede exceder 999,999' });
    }
  }
  if ('stock' in cambios) {
    if (!isNumber(cambios.stock)) {
      return res.status(422).json({ error: 'El campo "stock" debe ser un número' });
    }
    if (cambios.stock < 0) {
      return res.status(422).json({ error: 'El campo "stock" no puede ser negativo' });
    }
    if (!Number.isInteger(cambios.stock)) {
      return res.status(422).json({ error: 'El campo "stock" debe ser un número entero' });
    }
  }
  if ('activo' in cambios && !isBoolean(cambios.activo)) {
    return res.status(422).json({ error: 'El campo "activo" debe ser true o false' });
  }

  productos[idx] = { ...productos[idx], ...cambios };
  res.json(productos[idx]);
});

// DELETE /productos/:id
app.delete('/productos/:id', (req, res) => {
  logRequest(req, 'DELETE', `/productos/${req.params.id}`);
  const lenBefore = productos.length;
  productos = productos.filter(p => p.id !== req.params.id);
  if (productos.length === lenBefore) return res.status(404).json({ error: 'No encontrado' });
  return res.status(204).send();
});

// ENDPOINTS DE UTILIDAD

// GET /health - Estado de salud de la API
app.get('/health', (req, res) => {
  logRequest(req, 'GET', '/health');
  const uptime = process.uptime();
  const memoryUsage = process.memoryUsage();
  
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(uptime / 60)}m ${Math.floor(uptime % 60)}s`,
    memory: {
      used: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
      total: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`
    },
    totalProductos: productos.length,
    version: '1.0.0'
  });
});

// GET /stats - Estadísticas del inventario
app.get('/stats', (req, res) => {
  logRequest(req, 'GET', '/stats');
  
  const productosActivos = productos.filter(p => p.activo).length;
  const productosInactivos = productos.filter(p => !p.activo).length;
  const stockTotal = productos.reduce((sum, p) => sum + p.stock, 0);
  const valorTotal = productos.reduce((sum, p) => sum + (p.precio * p.stock), 0);
  const productoMasCaro = productos.reduce((max, p) => p.precio > max.precio ? p : max, productos[0]);
  const productoMasBarato = productos.reduce((min, p) => p.precio < min.precio ? p : min, productos[0]);
  
  res.json({
    totalProductos: productos.length,
    productosActivos,
    productosInactivos,
    stockTotal,
    valorTotal: Math.round(valorTotal * 100) / 100,
    promedioPrecios: Math.round((productos.reduce((sum, p) => sum + p.precio, 0) / productos.length) * 100) / 100,
    productoMasCaro: {
      nombre: productoMasCaro?.nombre,
      precio: productoMasCaro?.precio
    },
    productoMasBarato: {
      nombre: productoMasBarato?.nombre,
      precio: productoMasBarato?.precio
    },
    productosConStockBajo: productos.filter(p => p.stock < 10).length,
    timestamp: new Date().toISOString()
  });
});

// POST /reset - Restaurar datos iniciales
app.post('/reset', (req, res) => {
  logRequest(req, 'POST', '/reset');
  
  productos = [
    { id: randomUUID(), nombre: "Lapicero Azul", precio: 15.5, stock: 100, activo: true },
    { id: randomUUID(), nombre: "Cuaderno Universitario", precio: 45, stock: 50, activo: true },
    { id: randomUUID(), nombre: "Borrador Blanco", precio: 8.0, stock: 200, activo: false },
    { id: randomUUID(), nombre: "Regla 30cm", precio: 12.5, stock: 75, activo: true },
    { id: randomUUID(), nombre: "Calculadora Científica", precio: 89.99, stock: 25, activo: true },
    { id: randomUUID(), nombre: "Marcador Rojo", precio: 18.0, stock: 0, activo: false },
    { id: randomUUID(), nombre: "Tijeras Escolares", precio: 22.75, stock: 40, activo: true },
    { id: randomUUID(), nombre: "Pegamento en Barra", precio: 9.25, stock: 80, activo: true },
  ];
  
  res.json({
    message: 'Datos restaurados exitosamente',
    totalProductos: productos.length,
    timestamp: new Date().toISOString()
  });
});

// Manejador de 404 genérico
app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));

// Manejador de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log('🚀 API REST DE PRODUCTOS - SERVIDOR INICIADO');
  console.log('='.repeat(60));
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`� Productos cargados: ${productos.length}`);
  console.log(`🕐 Iniciado: ${new Date().toISOString()}`);
  console.log('\n📝 ENDPOINTS PRINCIPALES:');
  console.log('  🏠 GET    / - Página de inicio con documentación');
  console.log('  📋 GET    /productos - Listar productos (filtros: minPrecio, maxPrecio, activo)');
  console.log('  🔍 GET    /productos/:id - Obtener producto por ID');
  console.log('  ➕ POST   /productos - Crear nuevo producto');
  console.log('  🔄 PUT    /productos/:id - Reemplazar producto completo (upsert)');
  console.log('  ✏️  PATCH  /productos/:id - Actualizar producto parcialmente');
  console.log('  ❌ DELETE /productos/:id - Eliminar producto');
  console.log('\n🛠️  ENDPOINTS DE UTILIDAD:');
  console.log('  ❤️  GET    /health - Estado de salud de la API');
  console.log('  📊 GET    /stats - Estadísticas del inventario');
  console.log('  🔄 POST   /reset - Restaurar datos iniciales');
  console.log('\n💡 Visita http://localhost:' + PORT + ' para la documentación interactiva');
  console.log('='.repeat(60) + '\n');
});