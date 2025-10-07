# API REST de Productos

## ✅ PROYECTO COMPLETADO

Esta API REST implementa todas las funcionalidades requeridas para gestionar productos con los métodos HTTP estándar.

## 🚀 Instalación y Ejecución

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar el servidor:**
   ```bash
   npm start
   ```

3. **Ejecutar pruebas:**
   ```bash
   npm test
   ```

El servidor estará disponible en: `http://localhost:3000`

## 📋 Funcionalidades Implementadas

### 🛍️ Gestión de Productos
✅ **GET /productos** - Lista productos con filtros opcionales  
✅ **GET /productos/:id** - Obtiene un producto específico  
✅ **POST /productos** - Crea nuevo producto con validaciones  
✅ **PUT /productos/:id** - Reemplaza producto completo (upsert)  
✅ **PATCH /productos/:id** - Actualiza producto parcialmente  
✅ **DELETE /productos/:id** - Elimina producto  

### 🌟 Nuevas Características
✅ **GET /** - Página de inicio interactiva con documentación  
✅ **GET /health** - Estado de salud y métricas del servidor  
✅ **GET /stats** - Estadísticas detalladas del inventario  
✅ **POST /reset** - Restaurar datos iniciales  

### 🔧 Mejoras Técnicas
✅ **Validaciones robustas** - Mensajes descriptivos y límites  
✅ **Logging completo** - Registro de todas las peticiones  
✅ **Manejo de errores** - Códigos HTTP apropiados  
✅ **Headers correctos** - Location, Content-Type, etc.  
✅ **Idempotencia** - PUT y DELETE son idempotentes  
✅ **8 productos de ejemplo** - Datos variados para testing

## 📊 Estructura del Recurso

```json
{
  "id": "uuid",
  "nombre": "string",
  "precio": "number (>= 0)",
  "stock": "number (>= 0)", 
  "activo": "boolean"
}
```

## 🛠️ Requisitos
- Node.js 18+
- curl (para pruebas)

## 📖 Tabla de Endpoints

| Método | Ruta | Éxito (2xx) | Errores (4xx/5xx) | Notas |
|--------|------|-------------|-------------------|-------|
| GET | `/` | 200 HTML | - | página de inicio con documentación interactiva |
| GET | `/productos` | 200 lista | 400 filtros inválidos | filtros: minPrecio, maxPrecio, activo |
| GET | `/productos/:id` | 200 item | 404 no encontrado | |
| POST | `/productos` | 201 creado | 422 validación | header Location con URL del recurso |
| PUT | `/productos/:id` | 200/201 | 422 validación | reemplazo completo; **idempotente** |
| PATCH | `/productos/:id` | 200 actualizado | 404/422 | parcial (solo claves válidas) |
| DELETE | `/productos/:id` | 204 sin contenido | 404 no encontrado | **idempotente** |
| GET | `/health` | 200 status | - | estado del servidor y métricas |
| GET | `/stats` | 200 estadísticas | - | análisis detallado del inventario |
| POST | `/reset` | 200 success | - | restaura datos iniciales |

## 🔄 Ejemplos de Uso

### Listar productos
```bash
curl http://localhost:3000/productos
```

### Filtrar productos
```bash
curl "http://localhost:3000/productos?minPrecio=10&maxPrecio=50&activo=true"
```

### Crear producto
```bash
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Regla","precio":12.5,"stock":20,"activo":true}'
```

### Actualizar producto (completo)
```bash
curl -X PUT http://localhost:3000/productos/{ID} \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Regla metálica","precio":18,"stock":25,"activo":true}'
```

### Actualizar producto (parcial)
```bash
curl -X PATCH http://localhost:3000/productos/{ID} \
  -H "Content-Type: application/json" \
  -d '{"precio":19.5}'
```

### Eliminar producto
```bash
curl -X DELETE http://localhost:3000/productos/{ID}
```

## ⚡ Idempotencia

- **PUT y DELETE son idempotentes**: Ejecutar la misma operación múltiples veces produce el mismo resultado
- **POST NO es idempotente**: Cada POST crea un nuevo recurso con ID único

## 🧪 Pruebas Automatizadas

El proyecto incluye un script de pruebas que verifica todos los endpoints:

```bash
npm test
```

Este script prueba:
- ✅ Listado de productos
- ✅ Filtros de búsqueda  
- ✅ Creación con validaciones
- ✅ Obtención por ID
- ✅ Actualización completa y parcial
- ✅ Eliminación
- ✅ Manejo de errores
- ✅ Upsert con PUT

## ✨ Características Técnicas

- **Persistencia**: En memoria (se reinicia con datos de prueba)
- **Interfaz web**: Página de inicio interactiva con pruebas en vivo
- **Validaciones robustas**: Mensajes descriptivos y límites apropiados
- **Logging completo**: Registro con timestamps de todas las peticiones
- **Headers**: Content-Type y Location apropiados
- **Códigos HTTP**: 200, 201, 204, 400, 404, 422, 500
- **CORS**: Habilitado para desarrollo
- **UUID**: IDs únicos generados automáticamente
- **Monitoreo**: Endpoints de salud y estadísticas
- **Utilidades**: Reset de datos y métricas en tiempo real

## 🎯 Mejoras Implementadas

### 📱 Experiencia de Usuario
- **Página de inicio visual** con documentación interactiva
- **Pruebas en vivo** desde el navegador
- **Estadísticas en tiempo real** del inventario
- **Mensajes de error descriptivos** y amigables

### 🔧 Funcionalidades Técnicas
- **Logging detallado** con timestamps e IPs
- **Monitoreo de salud** con métricas del sistema
- **Análisis de inventario** con estadísticas avanzadas
- **Validaciones mejoradas** con límites y sanitización
- **8 productos de ejemplo** para testing completo

### 🚀 Usabilidad
- **Interfaz web completa** - No necesitas Postman para probar
- **Scripts de prueba mejorados** con más casos de uso
- **Documentación interactiva** con ejemplos en vivo
- **Feedback visual** del estado del servidor

---

*Proyecto completamente funcional con experiencia de usuario mejorada. Todos los requisitos implementados sin complicaciones.* ✅

codigo corre: node index.js