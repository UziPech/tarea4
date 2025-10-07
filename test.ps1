# Script de pruebas para API de Productos
# Ejecutar con: powershell -ExecutionPolicy Bypass -File test.ps1

Write-Host "🧪 Iniciando pruebas de la API de Productos" -ForegroundColor Green
Write-Host "Asegurate de que el servidor esté corriendo en http://localhost:3000" -ForegroundColor Yellow
Write-Host ""

$baseUrl = "http://localhost:3000"

# Función para hacer una pausa y mostrar separador
function Show-Separator {
    param([string]$title)
    Write-Host ""
    Write-Host "=" * 60 -ForegroundColor Cyan
    Write-Host $title -ForegroundColor Cyan
    Write-Host "=" * 60 -ForegroundColor Cyan
    Start-Sleep -Seconds 1
}

Show-Separator "TEST 1: GET /productos - Listar todos los productos"
curl.exe -s "$baseUrl/productos" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 2: GET /productos con filtros"
Write-Host "Filtro por precio mínimo (>=20):" -ForegroundColor Yellow
curl.exe -s "$baseUrl/productos?minPrecio=20" | ConvertFrom-Json | ConvertTo-Json -Depth 3
Write-Host ""
Write-Host "Filtro por activo=true:" -ForegroundColor Yellow
curl.exe -s "$baseUrl/productos?activo=true" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 3: POST /productos - Crear nuevo producto"
$nuevoProducto = @{
    nombre = "Regla"
    precio = 12.5
    stock = 20
    activo = $true
} | ConvertTo-Json

Write-Host "Enviando: $nuevoProducto" -ForegroundColor Yellow
$response = curl.exe -s -X POST "$baseUrl/productos" -H "Content-Type: application/json" -d $nuevoProducto
$productoCreado = $response | ConvertFrom-Json
$productoCreado | ConvertTo-Json -Depth 3

# Guardar ID para pruebas siguientes
$productId = $productoCreado.id
Write-Host "ID del producto creado: $productId" -ForegroundColor Green

Show-Separator "TEST 4: GET /productos/:id - Obtener producto específico"
curl.exe -s "$baseUrl/productos/$productId" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 5: PUT /productos/:id - Reemplazar producto completo"
$productoActualizado = @{
    nombre = "Regla Metálica"
    precio = 18.0
    stock = 25
    activo = $true
} | ConvertTo-Json

Write-Host "Enviando: $productoActualizado" -ForegroundColor Yellow
curl.exe -s -X PUT "$baseUrl/productos/$productId" -H "Content-Type: application/json" -d $productoActualizado | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 6: PATCH /productos/:id - Actualización parcial"
$patchData = @{
    precio = 19.5
    stock = 30
} | ConvertTo-Json

Write-Host "Enviando: $patchData" -ForegroundColor Yellow
curl.exe -s -X PATCH "$baseUrl/productos/$productId" -H "Content-Type: application/json" -d $patchData | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 7: Validaciones - Errores esperados"
Write-Host "POST con datos inválidos (precio negativo):" -ForegroundColor Yellow
$datosInvalidos = @{
    nombre = "Producto Inválido"
    precio = -5
    stock = 10
    activo = $true
} | ConvertTo-Json

curl.exe -s -X POST "$baseUrl/productos" -H "Content-Type: application/json" -d $datosInvalidos | ConvertFrom-Json | ConvertTo-Json -Depth 3

Write-Host ""
Write-Host "GET producto inexistente:" -ForegroundColor Yellow
curl.exe -s "$baseUrl/productos/id-inexistente" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 8: DELETE /productos/:id - Eliminar producto"
Write-Host "Eliminando producto ID: $productId" -ForegroundColor Yellow
$deleteResponse = curl.exe -s -w "%{http_code}" -X DELETE "$baseUrl/productos/$productId"
Write-Host "Código de respuesta: $deleteResponse" -ForegroundColor Green

Write-Host ""
Write-Host "Verificando que el producto fue eliminado:" -ForegroundColor Yellow
curl.exe -s "$baseUrl/productos/$productId" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 9: PUT upsert - Crear producto con ID específico"
$nuevoId = "12345678-1234-1234-1234-123456789012"
$productoUpsert = @{
    nombre = "Producto Upsert"
    precio = 25.0
    stock = 15
    activo = $true
} | ConvertTo-Json

Write-Host "Creando producto con ID específico: $nuevoId" -ForegroundColor Yellow
$upsertResponse = curl.exe -s -w "%{http_code}" -X PUT "$baseUrl/productos/$nuevoId" -H "Content-Type: application/json" -d $productoUpsert
Write-Host "Respuesta completa: $upsertResponse" -ForegroundColor Green

Show-Separator "TEST 10: Endpoints de utilidad"
Write-Host "Estado de salud de la API:" -ForegroundColor Yellow
curl.exe -s "$baseUrl/health" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Write-Host ""
Write-Host "Estadísticas del inventario:" -ForegroundColor Yellow
curl.exe -s "$baseUrl/stats" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 11: Reset de datos"
Write-Host "Restaurando datos iniciales:" -ForegroundColor Yellow
curl.exe -s -X POST "$baseUrl/reset" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Show-Separator "TEST 12: Estado final - Listar todos los productos"
curl.exe -s "$baseUrl/productos" | ConvertFrom-Json | ConvertTo-Json -Depth 3

Write-Host ""
Write-Host "🎉 Pruebas completadas!" -ForegroundColor Green
Write-Host "✨ Nuevas características agregadas:" -ForegroundColor Cyan
Write-Host "  • 📱 Página de inicio interactiva en http://localhost:3000" -ForegroundColor White
Write-Host "  • 📊 Endpoint /health para monitoreo" -ForegroundColor White  
Write-Host "  • 📈 Endpoint /stats con estadísticas detalladas" -ForegroundColor White
Write-Host "  • 🔄 Endpoint /reset para restaurar datos" -ForegroundColor White
Write-Host "  • 📝 Logging mejorado de todas las peticiones" -ForegroundColor White
Write-Host "  • ✅ Validaciones más descriptivas y robustas" -ForegroundColor White
Write-Host "  • 🗃️  8 productos de ejemplo (vs 3 anteriores)" -ForegroundColor White
Write-Host ""
Write-Host "Revisa los resultados arriba para verificar que todo funciona correctamente." -ForegroundColor Yellow