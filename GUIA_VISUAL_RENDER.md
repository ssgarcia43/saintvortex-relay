# 📸 GUÍA VISUAL: DESPLEGAR EN RENDER.COM

## PASO 1: CREAR CUENTA
```
1. Abre: https://render.com
2. Click "Get Started"
3. Elige "Sign up with GitHub" (recomendado)
   O usa Google/Email
4. Confirma tu email
```

---

## PASO 2: SUBIR CÓDIGO A GITHUB

### Opción A: Crear nuevo repositorio en GitHub
```
1. Ve a https://github.com/new
2. Nombre: saintvortex-relay
3. Público o Privado (ambos funcionan)
4. NO agregues README, .gitignore ni licencia
5. Click "Create repository"
```

### Opción B: Usar GitHub Desktop (más fácil)
```
1. Descarga GitHub Desktop: https://desktop.github.com
2. Instala y conecta tu cuenta
3. File → Add Local Repository
4. Selecciona la carpeta relay-server/
5. Click "Publish repository"
6. Marca "Keep this code private" si quieres
7. Click "Publish Repository"
```

### Opción C: Línea de comandos
```bash
cd relay-server
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/saintvortex-relay.git
git push -u origin main
```

---

## PASO 3: CONECTAR RENDER CON GITHUB

```
1. En Render Dashboard: https://dashboard.render.com
2. Click botón azul "New +"
3. Selecciona "Web Service"
4. Si es primera vez, click "Connect GitHub"
5. Autoriza Render en GitHub
6. Selecciona "All repositories" o solo "saintvortex-relay"
7. Click "Install"
```

---

## PASO 4: CONFIGURAR WEB SERVICE

```
Render detectará tu repositorio automáticamente:

┌─────────────────────────────────────────┐
│ Create a new Web Service                │
├─────────────────────────────────────────┤
│ Name: saintvortex-relay                 │
│ Region: Oregon (US West) ← cualquiera   │
│ Branch: main                            │
│ Root Directory: (dejar vacío)           │
│ Environment: Node                       │
│ Build Command: npm install              │
│ Start Command: node server.js           │
│ Plan: Free                              │
└─────────────────────────────────────────┘

Click "Create Web Service"
```

---

## PASO 5: ESPERAR DESPLIEGUE

Verás logs en tiempo real:
```
==> Cloning from https://github.com/...
==> Checking out commit abc123...
==> Running build command 'npm install'...
    added 0 packages
==> Build successful 🎉
==> Starting service with 'node server.js'...
    🚀 Servidor Relay iniciado en puerto 51821
    📡 Esperando conexiones...
==> Your service is live 🎉
```

**Tiempo estimado: 2-3 minutos**

---

## PASO 6: OBTENER URL

```
En la parte superior verás:

┌──────────────────────────────────────────────┐
│ saintvortex-relay                            │
│ https://saintvortex-relay.onrender.com      │
│ ● Live                                       │
└──────────────────────────────────────────────┘

COPIA ESTA URL (sin https://)
Ejemplo: saintvortex-relay.onrender.com
```

---

## PASO 7: ACTUALIZAR CÓDIGO VB.NET

Edita: `SaintVortex.Core/Config/RelayConfig.vb`

**ANTES:**
```vb
New RelayServerInfo("saintvortex-relay.onrender.com", 51821, "Render.com (Gratis)")
```

**DESPUÉS:**
```vb
New RelayServerInfo("TU-URL-AQUI.onrender.com", 51821, "Render.com (Gratis)")
```

---

## PASO 8: RECOMPILAR

```powershell
# En PowerShell desde la raíz del proyecto:
$msbuild = "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe"
& $msbuild SaintVortexVPN.sln /p:Configuration=Release /t:Rebuild
```

---

## PASO 9: PROBAR CONEXIÓN

### Opción A: Desde PowerShell
```powershell
Test-NetConnection -ComputerName TU-URL.onrender.com -Port 51821
```

Debe mostrar:
```
TcpTestSucceeded : True
```

### Opción B: Con Node.js
```bash
cd relay-server
node test-relay.js TU-URL.onrender.com 51821
```

Debe mostrar:
```
✅ SERVIDOR RELAY FUNCIONANDO
🎉 El servidor relay está listo para usar!
```

---

## ✅ LISTO!

Ahora SaintVortex:
1. ✅ Intenta P2P primero
2. ✅ Si falla, usa tu servidor relay automáticamente
3. ✅ Funciona con cualquier NAT

---

## 🔧 CONFIGURACIÓN AVANZADA (OPCIONAL)

### Ver logs en tiempo real:
```
1. En Render Dashboard
2. Click en tu servicio
3. Tab "Logs"
4. Verás todas las conexiones
```

### Agregar variables de entorno:
```
1. Tab "Environment"
2. Add Environment Variable
3. Key: DEBUG, Value: true
4. Save Changes
```

### Actualizar código:
```bash
# Simplemente haz push a GitHub:
git add .
git commit -m "Actualización"
git push

# Render redespliega automáticamente
```

---

## ⚠️ IMPORTANTE: PLAN FREE

El plan Free de Render:
- ✅ 750 horas/mes gratis
- ✅ Suficiente para uso personal
- ⚠️ Se duerme después de 15 min sin uso
- ⚠️ Despierta en ~30 seg al recibir tráfico

**Para producción (24/7):**
- Upgrade a plan Starter: $7/mes
- Nunca se duerme
- Mejor rendimiento

---

## 🆘 PROBLEMAS COMUNES

### "Build failed"
- Verifica que package.json esté correcto
- Revisa logs de build en Render
- Asegúrate que server.js no tenga errores

### "Service unavailable"
- Espera 2-3 minutos después del deploy
- Refresca la página
- Revisa logs por errores

### "Cannot connect from VB.NET"
- Verifica la URL (sin https://)
- Prueba con test-relay.js primero
- Revisa firewall de Windows

### "Service keeps sleeping"
- Normal en plan Free
- Upgrade a Starter para 24/7
- O acepta 30 seg de delay al despertar

---

## 📞 SOPORTE

- Render Docs: https://render.com/docs
- Render Community: https://community.render.com
- GitHub Issues: (tu repo)
