DROP TABLE IF EXISTS domain;
DROP TABLE IF EXISTS hosting_plan;
DROP TABLE IF EXISTS client;

CREATE TABLE client (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre     VARCHAR(120) NOT NULL,
    email      VARCHAR(200) NOT NULL UNIQUE,
    telefono   VARCHAR(30)  NOT NULL
);

CREATE TABLE hosting_plan (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100)   NOT NULL,
    precio      DECIMAL(10, 2) NOT NULL,
    espacio_gb  INT            NOT NULL,
    activo      BOOLEAN        NOT NULL DEFAULT TRUE
);

CREATE TABLE domain (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre_dominio   VARCHAR(255) NOT NULL UNIQUE,
    fecha_registro   DATE         NOT NULL,
    fecha_expiracion DATE         NOT NULL,
    client_id        BIGINT       NOT NULL,
    hosting_plan_id  BIGINT       NOT NULL,
    CONSTRAINT fk_domain_client       FOREIGN KEY (client_id)       REFERENCES client(id),
    CONSTRAINT fk_domain_hosting_plan FOREIGN KEY (hosting_plan_id) REFERENCES hosting_plan(id)
);
