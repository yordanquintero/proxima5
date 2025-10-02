# 🚀 INSTALACIÓN AUTOMÁTICA - Sistema Gift Cards Proxima5

## Para subir a REPLIT (Recomendado)

### 1. Crear nuevo Repl
- Ve a https://replit.com
- Click "Create Repl"
- Selecciona "Import from GitHub" o "Blank Repl"
- Nombra tu proyecto: "gift-cards-proxima5"

### 2. Subir archivos
- Extrae `copia-proxima5.tar.gz`
- Sube TODOS los archivos al Repl
- O usa: Import from ZIP

### 3. Configuración automática
El proyecto ya incluye:
✅ `.replit` - Configuración completa
✅ `replit.nix` - Dependencias del sistema
✅ `package.json` - Dependencias Node.js
✅ Base de datos PostgreSQL configurada
✅ Variables de entorno predefinidas

### 4. Configurar variables Telegram
En Replit, ve a "Secrets" y agrega:
```
TELEGRAM_BOT_TOKEN=tu_token_del_bot
TELEGRAM_CHAT_ID=tu_chat_id
```

### 5. ¡Listo!
- Click "Run"
- El sistema se instala automáticamente
- Accede en tu URL de Replit

---

## Para subir a SERVIDOR PROPIO

### 1. Requisitos del servidor
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm postgresql git

# Crear usuario de base de datos
sudo -u postgres createuser --interactive
sudo -u postgres createdb gift_cards_db
```

### 2. Instalación
```bash
# Extraer archivos
tar -xzf copia-proxima5.tar.gz
cd [carpeta-extraida]

# Instalar dependencias
npm install

# Configurar base de datos
cp .env.example .env
# Editar .env con tus datos

# Inicializar DB
npm run db:push

# Iniciar aplicación
npm run dev    # Desarrollo
npm start      # Producción
```

### 3. Variables de entorno (.env)
```bash
# Base de datos
DATABASE_URL=postgresql://usuario:password@localhost:5432/gift_cards_db
PGHOST=localhost
PGPORT=5432
PGUSER=tu_usuario
PGPASSWORD=tu_password
PGDATABASE=gift_cards_db

# Telegram
TELEGRAM_BOT_TOKEN=tu_token_completo
TELEGRAM_CHAT_ID=tu_chat_id

# Servidor
NODE_ENV=production
PORT=5000
```

### 4. Configurar como servicio (opcional)
```bash
# Crear archivo de servicio
sudo nano /etc/systemd/system/gift-cards.service

# Contenido:
[Unit]
Description=Gift Cards Proxima5
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/ruta/completa/al/proyecto
Environment=NODE_ENV=production
ExecStart=/usr/bin/npm start
Restart=on-failure

[Install]
WantedBy=multi-user.target

# Activar servicio
sudo systemctl enable gift-cards
sudo systemctl start gift-cards
```

---

## ✅ QUE INCLUYE ESTE BACKUP COMPLETO

### Sistema completo funcionando:
- ✅ Formulario con validación (número, mes, año, CVV)
- ✅ Tabs visuales: "Check Balance" y "Register Card"
- ✅ Envío automático a Telegram formato "joker - proxima5"
- ✅ Base de datos PostgreSQL con historial completo
- ✅ Panel de administración (/card)
- ✅ Descarga de datos en JSON
- ✅ Prevención de duplicados
- ✅ Configuración completa de Replit

### Archivos incluidos:
- ✅ Todo el código fuente (client/, server/, shared/)
- ✅ Configuraciones (.replit, replit.nix, package.json)
- ✅ Base de datos (schema, migraciones)
- ✅ Variables de entorno (ejemplo)
- ✅ Documentación completa
- ✅ Guías de instalación

### URLs del sistema:
- `/` - Formulario principal
- `/card` - Panel de administración
- `/sent-cards` - Historial de tarjetas
- `/download/backup` - Descarga backup

---

## 🆘 SOPORTE RÁPIDO

### Si algo no funciona:

1. **Replit**: Solo click "Run" y debería funcionar automáticamente
2. **Servidor**: Verificar que PostgreSQL esté corriendo
3. **Telegram**: Verificar tokens en variables de entorno
4. **Base de datos**: Ejecutar `npm run db:push --force`

### Comandos útiles:
```bash
npm run dev          # Modo desarrollo
npm run build        # Compilar para producción
npm start            # Modo producción
npm run db:push      # Sincronizar base de datos
```

**¡Tu sistema está 100% completo y listo para funcionar!**