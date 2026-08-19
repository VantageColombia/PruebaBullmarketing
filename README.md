# Hosting API — Spring Boot 3.x / Java 17

API REST para gestión de clientes, planes de hosting y dominios con H2 en memoria.

---

## Requisitos

| Herramienta | Versión mínima |
|---|---|
| Java | 17 |
| Maven | 3.8+ |

---

## Ejecución

```bash
# Clonar / entrar al proyecto
cd hosting-api

# Compilar y ejecutar
mvn spring-boot:run

# O empaquetar y correr el JAR
mvn clean package -DskipTests
java -jar target/api-1.0.0.jar
```

La API queda disponible en: `http://localhost:8080`  
Consola H2: `http://localhost:8080/h2-console`  
- JDBC URL: `jdbc:h2:mem:hostingdb`  
- Usuario: `sa` | Contraseña: *(vacía)*

---

## Estructura del Proyecto

```
src/main/java/com/hosting/api/
├── HostingApiApplication.java
├── controller/
│   ├── ClientController.java
│   ├── HostingPlanController.java
│   └── DomainController.java
├── service/
│   ├── ClientService.java
│   ├── HostingPlanService.java
│   └── DomainService.java
├── repository/
│   ├── ClientRepository.java
│   ├── HostingPlanRepository.java
│   └── DomainRepository.java
├── entity/
│   ├── Client.java
│   ├── HostingPlan.java
│   └── Domain.java
├── dto/
│   ├── ClientDTO.java
│   ├── HostingPlanDTO.java
│   └── DomainDTO.java
└── exception/
    ├── BusinessException.java
    ├── ResourceNotFoundException.java
    └── GlobalExceptionHandler.java
```

---

## Endpoints y ejemplos cURL

### 🔵 Clients — `/api/v1/clients`

#### Listar todos
```bash
curl -s http://localhost:8080/api/v1/clients | jq
```

#### Obtener por ID
```bash
curl -s http://localhost:8080/api/v1/clients/1 | jq
```

#### Crear cliente
```bash
curl -s -X POST http://localhost:8080/api/v1/clients \
  -H "Content-Type: application/json" \
  -d '{
    "nombre":   "Ana Torres",
    "email":    "ana.torres@email.com",
    "telefono": "3001112233"
  }' | jq
```

#### Actualizar cliente
```bash
curl -s -X PUT http://localhost:8080/api/v1/clients/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre":   "Juan Pérez Actualizado",
    "email":    "juan.perez@email.com",
    "telefono": "3009998877"
  }' | jq
```

#### Eliminar cliente
```bash
curl -s -X DELETE http://localhost:8080/api/v1/clients/1
```

---

### 🟢 Hosting Plans — `/api/v1/hosting-plans`

#### Listar todos los planes
```bash
curl -s http://localhost:8080/api/v1/hosting-plans | jq
```

#### Listar solo planes activos
```bash
curl -s http://localhost:8080/api/v1/hosting-plans/active | jq
```

#### Obtener por ID
```bash
curl -s http://localhost:8080/api/v1/hosting-plans/2 | jq
```

#### Crear plan
```bash
curl -s -X POST http://localhost:8080/api/v1/hosting-plans \
  -H "Content-Type: application/json" \
  -d '{
    "nombre":    "Premium",
    "precio":    149900.00,
    "espacioGB": 500,
    "activo":    true
  }' | jq
```

#### Actualizar plan
```bash
curl -s -X PUT http://localhost:8080/api/v1/hosting-plans/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre":    "Básico Mejorado",
    "precio":    39900.00,
    "espacioGB": 20,
    "activo":    true
  }' | jq
```

#### Eliminar plan
```bash
curl -s -X DELETE http://localhost:8080/api/v1/hosting-plans/4
```

---

### 🟠 Domains — `/api/v1/domains`

#### Listar todos los dominios
```bash
curl -s http://localhost:8080/api/v1/domains | jq
```

#### Obtener por ID
```bash
curl -s http://localhost:8080/api/v1/domains/1 | jq
```

#### Dominios de un cliente
```bash
curl -s http://localhost:8080/api/v1/domains/client/1 | jq
```

#### Crear dominio (con plan activo)
```bash
curl -s -X POST http://localhost:8080/api/v1/domains \
  -H "Content-Type: application/json" \
  -d '{
    "nombreDominio":   "minuevositio.com",
    "fechaRegistro":   "2025-01-01",
    "fechaExpiracion": "2028-01-01",
    "clienteId":       1,
    "hostingPlanId":   2
  }' | jq
```

#### ❌ Error: plan inactivo (ID=4 tiene activo=false)
```bash
curl -s -X POST http://localhost:8080/api/v1/domains \
  -H "Content-Type: application/json" \
  -d '{
    "nombreDominio":   "dominio-invalido.com",
    "fechaRegistro":   "2025-01-01",
    "fechaExpiracion": "2028-01-01",
    "clienteId":       1,
    "hostingPlanId":   4
  }' | jq
# → 422 Unprocessable Entity: "No se puede asignar el plan de hosting..."
```

#### ❌ Error: fecha de expiración en el pasado
```bash
curl -s -X POST http://localhost:8080/api/v1/domains \
  -H "Content-Type: application/json" \
  -d '{
    "nombreDominio":   "pasado.com",
    "fechaRegistro":   "2020-01-01",
    "fechaExpiracion": "2021-01-01",
    "clienteId":       1,
    "hostingPlanId":   1
  }' | jq
# → 400 Bad Request: "La fecha de expiración debe ser una fecha futura"
```

#### Actualizar dominio
```bash
curl -s -X PUT http://localhost:8080/api/v1/domains/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombreDominio":   "juanperez.com",
    "fechaRegistro":   "2024-01-15",
    "fechaExpiracion": "2028-01-15",
    "clienteId":       1,
    "hostingPlanId":   2
  }' | jq
```

#### Eliminar dominio
```bash
curl -s -X DELETE http://localhost:8080/api/v1/domains/3
```

---

## Estructura de errores (respuesta estándar)

```json
{
  "timestamp": "2025-08-18T10:30:00",
  "status":    422,
  "error":     "Unprocessable Entity",
  "message":   "No se puede asignar el plan de hosting 'Descontinuado' porque se encuentra inactivo.",
  "path":      "/api/v1/domains",
  "fieldErrors": null
}
```

Para errores de validación (`400`), `fieldErrors` contiene el detalle campo a campo:
```json
{
  "fieldErrors": {
    "email":    "El email no tiene un formato válido",
    "telefono": "El teléfono no tiene un formato válido"
  }
}
```

---

## Reglas de Negocio

| Regla | HTTP | Descripción |
|---|---|---|
| Plan inactivo | 422 | No se puede asignar un `HostingPlan` con `activo = false` |
| Fecha expiración pasada | 400 | `fechaExpiracion` debe ser futura (`@Future`) |
| Email duplicado | 422 | Dos clientes no pueden compartir email |
| Dominio duplicado | 422 | El nombre de dominio debe ser único |
