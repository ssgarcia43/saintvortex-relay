# 🚀 SaintVortex Relay Server

Servidor relay para SaintVortex VPN que actúa como fallback cuando el hole punching P2P falla.

## 🎯 ¿Qué hace?

Cuando dos peers no pueden conectarse directamente (NAT simétrico, firewall restrictivo, etc.), el servidor relay actúa como intermediario:

```
Peer A <---> Relay Server <---> Peer B
```

## ✨ Características

- ✅ Fallback automático cuando P2P falla
- ✅ Registro de peers por IP virtual
- ✅ Reenvío de paquetes entre peers
- ✅ Keepalive para mantener conexiones
- ✅ Limpieza automática de peers inactivos
- ✅ Logs detallados

## 📦 DESPLIEGUE RÁPIDO

### ⚡ OPCIÓN 1: Render.com (RECOMENDADO - 5 minutos)

```bash
# 1. Ejecutar script automatizado
cd relay-server
powershell -ExecutionPolicy Bypass -File deploy-to-render.ps1

# 2. Seguir instrucciones en pantalla
# 3. Listo!
```

**📖 Guías detalladas:**
- `GUIA_VISUAL_RENDER.md` - Paso a paso con capturas
- `DEPLOY_INSTRUCTIONS.md` - Instrucciones completas

### 🧪 OPCIÓN 2: Prueba Local

```bash
cd relay-server
node server.js
```

El servidor escuchará en el puerto 51821 (UDP).

## 🔧 Protocolo

### Tipos de mensajes:

1. **REGISTER (0x01)**: Cliente se registra con su IP virtual
   ```
   [0x01][16 bytes IP virtual]
   ```

2. **ACK (0x02)**: Servidor confirma registro
   ```
   [0x02]
   ```

3. **RELAY (0x03)**: Enviar datos a otro peer
   ```
   [0x03][16 bytes IP virtual destino][datos]
   ```

4. **KEEPALIVE (0x04)**: Mantener conexión activa
   ```
   [0x04][16 bytes IP virtual]
   ```

## ✅ Verificar que funciona

```bash
# Opción 1: PowerShell
Test-NetConnection -ComputerName TU-URL.onrender.com -Port 51821

# Opción 2: Node.js
node test-relay.js TU-URL.onrender.com 51821
```

## 📊 Monitoreo

El servidor imprime logs de todas las operaciones:

```
🚀 Servidor Relay iniciado en puerto 51821
📡 Esperando conexiones...
[REGISTER] 10.147.1.100 desde 203.0.113.45:54321
[RELAY] 10.147.1.100 → 10.147.1.101 (1024 bytes)
[KEEPALIVE] 10.147.1.100
```

## 🔒 Seguridad

- El servidor NO inspecciona el contenido de los paquetes
- Solo reenvía datos entre peers registrados
- Limpia peers inactivos después de 2 minutos
- No almacena datos persistentes

## ⚡ Rendimiento

- Soporta miles de conexiones simultáneas
- Latencia adicional: ~20-50ms
- Ancho de banda: depende del hosting

## 🆘 Troubleshooting

**No puedo conectar al relay:**
- Verifica que el servicio esté "Live" en Render
- Prueba con `test-relay.js`
- Revisa logs en Render Dashboard

**El servicio se duerme:**
- Normal en plan Free de Render
- Despierta automáticamente en ~30 segundos
- Para 24/7, upgrade a plan Starter ($7/mes)

**Build failed en Render:**
- Verifica que `package.json` esté correcto
- Revisa logs de build
- Asegúrate que `server.js` no tenga errores

## 📄 Licencia

MIT
