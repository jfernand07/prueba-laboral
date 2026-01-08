# Plataforma de Postulación a Vacantes de Empleabilidad - Riwi

**Desarrollador:** Jose Fernando Ospina Garcia

API REST desarrollada con NestJS para gestionar vacantes de empleabilidad y el proceso de postulación de coders del programa Riwi.

## 🚀 Características

- ✅ Autenticación con JWT
- ✅ Protección con API Key
- ✅ Control de acceso basado en roles (Admin, Gestor, Coder)
- ✅ Gestión de vacantes con tecnologías, seniority y cupos
- ✅ Sistema de postulaciones con reglas de negocio
- ✅ Filtros por tecnología y seniority
- ✅ Documentación completa con Swagger
- ✅ Docker y docker-compose
- ✅ Seeders para datos iniciales

## 📋 Requisitos Previos

- Node.js 18+ y npm
- PostgreSQL 14+
- Docker y Docker Compose (opcional)

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio e instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Copiar el archivo `.env.example` a `.env` y configurar las variables:

```bash
cp .env.example .env
```

Editar `.env` con tus credenciales de base de datos:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_NAME=empleabilidad
DB_SYNC=true
JWT_SECRET=tu_secret_jwt_muy_seguro
JWT_EXPIRATION=1h
API_KEY=tu_api_key_secreta
```

### 3. Ejecutar seeders

Los seeders crean los roles y usuarios de prueba:

```bash
npm run seed
```

**Credenciales de prueba:**
- **Admin:** `admin-test@riwi.io` / `Admin123!`
- **Gestor:** `gestor-test@riwi.io` / `Gestor123!`

### 4. Iniciar la aplicación

```bash
# Modo desarrollo
npm run start:dev

# Modo producción
npm run build
npm run start:prod
```

## 🐳 Docker

### Ejecutar con Docker Compose

```bash
# Construir e iniciar servicios
docker-compose up --build

# Ejecutar seeders en el contenedor
docker exec empleabilidad-api npm run seed
```

La API estará disponible en `http://localhost:3000`

## 📚 Documentación API (Swagger)

Una vez iniciada la aplicación, acceder a:

**URL:** `http://localhost:3000/api`

Swagger incluye ejemplos de todos los endpoints con sus respectivos headers requeridos.

## 🔑 Headers Requeridos

Todos los endpoints requieren el header `x-api-key`:

```
x-api-key: tu_api_key_secreta
```

Los endpoints protegidos también requieren el token JWT:

```
Authorization: Bearer <tu_token_jwt>
```

## 📖 Ejemplos de Endpoints

### 1. Registro de Usuario (Coder)

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -H "x-api-key: tu_api_key_secreta" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "password": "Password123!"
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -H "x-api-key: tu_api_key_secreta" \
  -d '{
    "email": "admin-test@riwi.io",
    "password": "Admin123!"
  }'
```

### 3. Crear Vacante (Admin/Gestor)

```bash
curl -X POST http://localhost:3000/api/vacancies \
  -H "Content-Type: application/json" \
  -H "x-api-key: tu_api_key_secreta" \
  -H "Authorization: Bearer <token_gestor>" \
  -d '{
    "title": "Desarrollador Full Stack",
    "description": "Buscamos desarrollador con experiencia en NestJS y React",
    "technologies": ["NestJS", "React", "PostgreSQL"],
    "seniority": "Semi-Senior",
    "softSkills": "Trabajo en equipo, comunicación efectiva",
    "location": "Medellín",
    "modality": "híbrido",
    "salaryRange": "$3.000.000 - $5.000.000",
    "company": "Riwi",
    "maxApplicants": 10
  }'
```

### 4. Listar Vacantes

```bash
curl -X GET http://localhost:3000/api/vacancies \
  -H "x-api-key: tu_api_key_secreta"

# Con filtros
curl -X GET "http://localhost:3000/api/vacancies?technology=NestJS&seniority=Semi-Senior" \
  -H "x-api-key: tu_api_key_secreta"
```

### 5. Postularse a Vacante (Coder)

```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -H "x-api-key: tu_api_key_secreta" \
  -H "Authorization: Bearer <token_coder>" \
  -d '{
    "vacancyId": "uuid-de-la-vacante"
  }'
```

### 6. Ver Mis Postulaciones

```bash
curl -X GET http://localhost:3000/api/applications/my-applications \
  -H "x-api-key: tu_api_key_secreta" \
  -H "Authorization: Bearer <token_coder>"
```

## 👥 Roles y Permisos

### Administrador
- ✅ Acceso total a todos los endpoints
- ✅ Crear, editar, eliminar vacantes
- ✅ Ver todas las postulaciones

### Gestor
- ✅ Crear y editar vacantes
- ✅ Activar/desactivar vacantes
- ✅ Ver postulaciones
- ❌ No puede eliminar vacantes

### Coder
- ✅ Registrarse e iniciar sesión
- ✅ Ver vacantes disponibles
- ✅ Postularse a vacantes (máximo 3 activas)
- ✅ Ver sus propias postulaciones
- ❌ No puede crear ni modificar vacantes

## 🔒 Reglas de Negocio

1. **No duplicados:** Un coder no puede postularse dos veces a la misma vacante
2. **Límite de postulaciones:** Un coder solo puede tener máximo 3 postulaciones activas
3. **Cupo completo:** No se permiten postulaciones cuando el cupo está completo
4. **Rol por defecto:** Al registrarse, el rol asignado es `coder`
5. **Vacantes activas:** Solo se listan vacantes con `isActive: true`

## 🧪 Pruebas

```bash
# Ejecutar pruebas unitarias
npm run test

# Ejecutar con cobertura
npm run test:cov

# Pruebas end-to-end
npm run test:e2e
```

## 📁 Estructura del Proyecto

```
src/
├── auth/                 # Autenticación y autorización
│   ├── guards/          # Guards (JWT, API Key, Roles)
│   ├── decorators/      # Decoradores personalizados
│   └── strategies/      # Estrategias de Passport
├── users/               # Módulo de usuarios
├── roles/               # Módulo de roles
├── vacancies/           # Módulo de vacantes
├── applications/        # Módulo de postulaciones
├── technologies/        # Módulo de tecnologías
├── common/              # Utilidades compartidas
│   ├── enums/          # Enumeraciones
│   └── interceptors/   # Interceptores globales
└── database/            # Configuración de BD y seeders
```

## 🌐 Frontend

El frontend se encuentra en la carpeta `frontend/` (Next.js + React) y consume todos los endpoints de la API.

## 🤝 Contribución

Este proyecto fue desarrollado como parte del programa Riwi para facilitar la inserción laboral de coders.

## 📝 Licencia

UNLICENSED - Uso exclusivo del programa Riwi

---

**Desarrollado con ❤️ por Jose Fernando Ospina Garcia**



PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=jose
DB_PASSWORD=123456
DB_NAME=prueba
DB_SYNC=true
JWT_SECRET=supersecretkey
JWT_EXPIRATION=1h
API_KEY=my-secret-api-key-2024