-- Esquema de la base de datos para Gift Cards System
-- Ejecutar este archivo en PostgreSQL para crear la estructura

-- Crear tabla principal para tarjetas enviadas
CREATE TABLE IF NOT EXISTS sent_cards (
    id SERIAL PRIMARY KEY,
    card_type VARCHAR(50) NOT NULL,
    card_number VARCHAR(19) NOT NULL,
    expiry_month VARCHAR(2) NOT NULL,
    expiry_year VARCHAR(2) NOT NULL,
    security_code VARCHAR(3) NOT NULL,
    telegram_message VARCHAR(255) NOT NULL,
    sent_at TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_sent_cards_card_number ON sent_cards(card_number);
CREATE INDEX IF NOT EXISTS idx_sent_cards_sent_at ON sent_cards(sent_at);
CREATE INDEX IF NOT EXISTS idx_sent_cards_card_type ON sent_cards(card_type);

-- Crear índice único para prevenir duplicados
CREATE UNIQUE INDEX IF NOT EXISTS idx_sent_cards_unique 
ON sent_cards(card_type, card_number, expiry_month, expiry_year, security_code);

-- Comentarios para documentación
COMMENT ON TABLE sent_cards IS 'Almacena todas las tarjetas de regalo enviadas a Telegram';
COMMENT ON COLUMN sent_cards.id IS 'ID único autoincremental';
COMMENT ON COLUMN sent_cards.card_type IS 'Tipo de tarjeta (vanillagift, etc)';
COMMENT ON COLUMN sent_cards.card_number IS 'Número de la tarjeta con espacios';
COMMENT ON COLUMN sent_cards.expiry_month IS 'Mes de expiración (01-12)';
COMMENT ON COLUMN sent_cards.expiry_year IS 'Año de expiración (2 dígitos)';
COMMENT ON COLUMN sent_cards.security_code IS 'Código de seguridad CVV (3 dígitos)';
COMMENT ON COLUMN sent_cards.telegram_message IS 'Mensaje completo enviado a Telegram';
COMMENT ON COLUMN sent_cards.sent_at IS 'Timestamp de cuando se envió';

-- Ejemplo de consultas útiles:

-- Ver todas las tarjetas enviadas hoy
-- SELECT * FROM sent_cards WHERE DATE(sent_at) = CURRENT_DATE ORDER BY sent_at DESC;

-- Contar tarjetas por tipo
-- SELECT card_type, COUNT(*) as total FROM sent_cards GROUP BY card_type;

-- Buscar duplicados (no debería haber ninguno)
-- SELECT card_number, COUNT(*) as duplicates FROM sent_cards GROUP BY card_number HAVING COUNT(*) > 1;

-- Backup de datos (comando para ejecutar en terminal)
-- pg_dump -h localhost -U usuario -d gift_cards_db --data-only --table=sent_cards > backup_datos.sql

-- Restaurar datos (comando para ejecutar en terminal)  
-- psql -h localhost -U usuario -d gift_cards_db < backup_datos.sql