# Guía de Despliegue - Sistema de Gift Cards

## Descripción
Sistema completo de verificación de tarjetas de regalo que envía datos a Telegram. Incluye frontend React, backend Express, base de datos PostgreSQL y panel de administración.

## Requisitos del Sistema

### Software Necesario
- Node.js 18+ 
- PostgreSQL 14+
- npm o yarn
- Git

### Variables de Entorno Requeridas
```bash
# Base de datos
DATABASE_URL=postgresql://usuario:password@host:puerto/database
PGHOST=localhost
PGPORT=5432
PGUSER=tu_usuario
PGPASSWORD=tu_password
PGDATABASE=gift_cards_db

# Telegram Bot
TELEGRAM_BOT_TOKEN=7987114074:AAH...
TELEGRAM_CHAT_ID=883333171

# Configuración del servidor
NODE_ENV=production
PORT=5000
```

## Instalación

### 1. Preparar el servidor
```bash
# Instalar Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PostgreSQL
sudo apt-get install postgresql postgresql-contrib
```

### 2. Configurar base de datos
```bash
# Crear usuario y base de datos
sudo -u postgres psql
CREATE USER gift_cards_user WITH PASSWORD 'tu_password_seguro';
CREATE DATABASE gift_cards_db OWNER gift_cards_user;
GRANT ALL PRIVILEGES ON DATABASE gift_cards_db TO gift_cards_user;
\q
```

### 3. Desplegar aplicación
```bash
# Extraer archivos
tar -xzf gift-cards-backup.tar.gz
cd gift-cards-system

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores reales

# Configurar base de datos
npm run db:push

# Iniciar aplicación
npm run build
npm start
```

### 4. Configurar servicio (systemd)
```bash
# Crear archivo de servicio
sudo nano /etc/systemd/system/gift-cards.service
```

Contenido del archivo:
```ini
[Unit]
Description=Gift Cards System
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/gift-cards-system
Environment=NODE_ENV=production
ExecStart=/usr/bin/npm start
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```bash
# Activar servicio
sudo systemctl enable gift-cards
sudo systemctl start gift-cards
sudo systemctl status gift-cards
```

### 5. Configurar proxy reverso (Nginx)
```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Estructura del Proyecto
```
gift-cards-system/
├── client/               # Frontend React
├── server/              # Backend Express
├── shared/              # Esquemas compartidos
├── package.json         # Dependencias
├── drizzle.config.ts    # Configuración DB
├── vite.config.ts       # Configuración Vite
└── .env                 # Variables de entorno
```

## Características del Sistema

### Frontend
- Formulario con campos: número, mes, año, CVV
- Tabs visuales: "Check Balance" y "Register Card"
- Validación en tiempo real
- Spinner de carga y mensajes de error
- Diseño responsive

### Backend
- API REST con Express.js
- Validación con Zod
- Envío dual a Telegram (2 chats)
- Almacenamiento en PostgreSQL
- Prevención de duplicados

### Base de Datos
- Tabla de tarjetas enviadas
- Historial completo
- Identificadores únicos para duplicados

### Panel de Administración
- Ver todas las tarjetas enviadas
- Descargar datos en JSON
- Eliminar registros
- Búsqueda y filtros

## URLs del Sistema
- `/` - Formulario principal
- `/card` - Panel de administración
- `/sent-cards` - Historial

## Telegram
- Formato: "joker - proxima5"
- Datos: número:mes:año:cvv
- Envío a chat personal y canal
- Solo números copiables (en código)

## Solución de Problemas

### Base de datos no conecta
```bash
# Verificar servicio PostgreSQL
sudo systemctl status postgresql
sudo systemctl restart postgresql
```

### Aplicación no inicia
```bash
# Verificar logs
journalctl -u gift-cards -f
npm run dev  # Para debugging
```

### Telegram no envía
- Verificar TELEGRAM_BOT_TOKEN
- Verificar TELEGRAM_CHAT_ID
- Comprobar permisos del bot

## Comandos Útiles
```bash
# Ver logs en tiempo real
tail -f /var/log/gift-cards.log

# Reiniciar aplicación
sudo systemctl restart gift-cards

# Actualizar base de datos
npm run db:push

# Backup de base de datos
pg_dump gift_cards_db > backup.sql

# Restaurar base de datos
psql gift_cards_db < backup.sql
```