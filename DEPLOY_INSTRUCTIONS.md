# 🚀 DESPLEGAR SERVIDOR RELAY EN RENDER.COM

## PASOS RÁPIDOS (5 minutos):

### 1. CREAR CUENTA EN RENDER.COM
- Ve a https://render.com
- Crea cuenta gratis (con GitHub, Google o email)
- No necesitas tarjeta de crédito

### 2. SUBIR CÓDIGO A GITHUB
```bash
# Desde la carpeta relay-server/
git init
git add .
git commit -m "SaintVortex Relay Server"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/saintvortex-relay.git
git push -u origin main
```

### 3. CREAR WEB SERVICE EN RENDER
1. En Render Dashboard, click "New +"
2. Selecciona "Web Service"
3. Conecta tu repositorio de GitHub
4. Configuración:
   - **Name**: saintvortex-relay
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free

5. Click "Create Web Service"

### 4. ESPERAR DESPLIEGUE (2-3 minutos)
- Render compilará y desplegará automáticamente
- Verás logs en tiempo real
- Cuando diga "Your service is live", está listo

### 5. OBTENER URL
- Render te dará una URL como: `saintvortex-relay.onrender.com`
- Copia esta URL

### 6. ACTUALIZAR CÓDIGO VB.NET
Edita `SaintVortex.Core/Config/RelayConfig.vb`:
```vb
New RelayServerInfo("TU-URL.onrender.com", 51821, "Render.com (Gratis)")
```

### 7. RECOMPILAR Y LISTO
```bash
msbuild SaintVortexVPN.sln /p:Configuration=Release
```

---

## ALTERNATIVA: RAILWAY.APP

Si prefieres Railway:

1. Ve a https://railway.app
2. Conecta GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Selecciona el repo
5. Railway detecta Node.js automáticamente
6. Agrega variable: `PORT=51821`
7. Deploy automático

URL será: `saintvortex-relay.up.railway.app`

---

## VERIFICAR QUE FUNCIONA

Prueba con PowerShell:
```powershell
Test-NetConnection -ComputerName TU-URL.onrender.com -Port 51821
```

O con Node.js:
```bash
node test-relay.js TU-URL.onrender.com 51821
```

---

## NOTAS IMPORTANTES

- **Plan Free de Render**: 
  - 750 horas/mes gratis
  - Se duerme después de 15 min sin uso
  - Despierta automáticamente al recibir tráfico
  - Suficiente para pruebas y uso personal

- **Escalabilidad**:
  - Para producción, considera plan Starter ($7/mes)
  - Soporta miles de conexiones simultáneas
  - Sin límite de ancho de banda

- **Logs**:
  - Ver logs en tiempo real en Render Dashboard
  - Útil para debugging

---

## TROUBLESHOOTING

**Error: "Port already in use"**
- Render asigna puerto automáticamente
- Usa `process.env.PORT || 51821` en server.js

**Error: "Cannot connect"**
- Verifica que el servicio esté "Live" en Render
- Revisa logs por errores
- Prueba con `curl https://TU-URL.onrender.com`

**Servicio se duerme**
- Normal en plan Free
- Despierta en ~30 segundos al recibir tráfico
- O usa plan Starter para mantenerlo activo 24/7

---

## ¿NECESITAS AYUDA?

1. Revisa logs en Render Dashboard
2. Verifica que server.js esté correcto
3. Prueba localmente primero: `node server.js`
4. Contacta soporte de Render (muy rápidos)
