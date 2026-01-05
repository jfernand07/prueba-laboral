# Plataforma de Postulación a Vacantes de Empleabilidad - Riwi

**Desarrollador:** Jose Fernando Ospina Garcia

Plataforma completa para gestionar vacantes de empleabilidad y el proceso de postulación de coders del programa Riwi.

## 📁 Estructura del Proyecto

```
prueba-empleabilidad/
├── backend/          # API REST con NestJS
└── frontend/         # Aplicación web con Next.js (por implementar)
```

## 🚀 Backend (NestJS)

El backend está completamente implementado con todas las funcionalidades requeridas.

### Características
- ✅ Autenticación JWT + API Key
- ✅ Control de acceso por roles (Admin, Gestor, Coder)
- ✅ Gestión de vacantes con filtros
- ✅ Sistema de postulaciones con reglas de negocio
- ✅ Documentación Swagger completa
- ✅ Docker y docker-compose

### Iniciar Backend

```bash
cd backend
npm install
cp .env.example .env
# Configurar .env con tus credenciales
npm run seed
npm run start:dev
```

**Documentación completa:** Ver [backend/README.md](./backend/README.md)

**Swagger:** `http://localhost:3000/api`

### Credenciales de Prueba
- **Admin:** `admin-test@riwi.io` / `Admin123!`
- **Gestor:** `gestor-test@riwi.io` / `Gestor123!`

## 🌐 Frontend (Next.js)

El frontend se implementará en la carpeta `frontend/` con Next.js y React.

### Características Planeadas
- Páginas de login y registro
- Lista y detalle de vacantes
- Sistema de postulaciones
- Dashboard para Admin/Gestor
- Consumo de API con promesas

## 🐳 Docker

Para ejecutar todo el proyecto con Docker:

```
cd backend
docker-compose up --build
```
The application will be available at:
- **Frontend:** http://localhost:3001
- **Backend:** http://localhost:3000
- **Swagger:** http://localhost:3000/api

## 📚 Documentación

- **Backend:** [backend/README.md](./backend/README.md)
- **Frontend:** [frontend/README.md](./frontend/README.md)
- **API Docs:** `http://localhost:3000/api` (Swagger)
- **Web App:** `http://localhost:3001`

## 🔑 Variables de Entorno

Cada carpeta tiene su propio `.env.example`:
- `backend/.env.example` - Configuración del backend

## 👥 Roles y Permisos

### Administrador
- Acceso total al sistema
- Gestión completa de vacantes

### Gestor
- Crear y editar vacantes
- Ver postulaciones
- Activar/desactivar vacantes

### Coder
- Registrarse e iniciar sesión
- Ver vacantes disponibles
- Postularse a vacantes (máximo 3 activas)

## 🔒 Reglas de Negocio

1. Un coder no puede postularse dos veces a la misma vacante
2. Máximo 3 postulaciones activas por coder
3. No se permiten postulaciones cuando el cupo está completo
4. Rol por defecto al registrarse: `coder`

## 📝 Licencia

UNLICENSED - Uso exclusivo del programa Riwi

---

**Desarrollado con ❤️ por Jose Fernando Ospina Garcia**
