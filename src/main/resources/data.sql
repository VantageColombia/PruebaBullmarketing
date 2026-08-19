-- Clients
INSERT INTO client (nombre, email, telefono) VALUES
    ('Juan Pérez',    'juan.perez@email.com',    '3001234567'),
    ('María López',   'maria.lopez@email.com',   '3109876543'),
    ('Carlos Gómez',  'carlos.gomez@email.com',  '3205556789');

-- Hosting Plans
INSERT INTO hosting_plan (nombre, precio, espacio_gb, activo) VALUES
    ('Básico',       29900.00,  10,  TRUE),
    ('Profesional', 59900.00,  50,  TRUE),
    ('Empresarial', 99900.00, 200,  TRUE),
    ('Descontinuado', 9900.00,  5,  FALSE);

-- Domains
INSERT INTO domain (nombre_dominio, fecha_registro, fecha_expiracion, client_id, hosting_plan_id) VALUES
    ('juanperez.com',     '2024-01-15', '2027-01-15', 1, 1),
    ('marialopez.co',     '2024-03-10', '2027-03-10', 2, 2),
    ('carlosgomez.net',   '2023-06-20', '2026-06-20', 3, 3);
