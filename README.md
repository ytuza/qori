# Qoriwin

Front‑end minimalista para **Qoriwin**, construido con [React](https://react.dev/), [Vite](https://vitejs.dev/) y [Tailwind CSS](https://tailwindcss.com/). Este proyecto proporciona un flujo básico de autenticación (registro/inicio de sesión), una página con la lista de sorteos disponibles, gestión de suscripciones y un contexto global para manejar el estado del usuario. Las rutas están protegidas utilizando React Router DOM 6 y carga perezosa.

## Modelo de Negocio

Qoriwin utiliza un modelo de suscripción mensual donde los usuarios pagan una cuota para participar en todos los sorteos disponibles:

- **Mensual**: S/ 5 por mes
- **Trimestral**: S/ 12 por 3 meses (20% descuento)
- **Anual**: S/ 40 por 12 meses (33% descuento)

## Requisitos

* Node.js ≥ 18
* npm (u otro gestor de paquetes compatible)

## Instalación

1. **Clona o descarga** este repositorio.
2. Accede a la carpeta del proyecto:

   ```bash
   cd qoriwin
   ```

3. **Instala las dependencias**:

   ```bash
   npm install
   ```

4. Copia el archivo `.env.example` a `.env` y ajusta la URL de tu API si es necesario:

   ```bash
   cp .env.example .env
   # VITE_API_URL=http://localhost:8000
   ```

## Scripts disponibles

* `npm run dev` – Inicia el servidor de desarrollo en modo hot‑reload.
* `npm run build` – Genera una versión optimizada para producción.
* `npm run preview` – Previsualiza la versión de producción generada con `build`.
* `npm run lint` – Ejecuta ESLint sobre los archivos del directorio `src`.

## Estructura del proyecto

```
qoriwin/
│  package.json         # definiciones de scripts y dependencias
│  vite.config.js       # configuración de Vite con plugin React
│  tailwind.config.js   # configuración de Tailwind y paths a analizar
│  postcss.config.js    # configuración de PostCSS
│  .env.example         # variables de entorno de ejemplo
│
├─ public/
│    index.html         # plantilla HTML principal
│
└─ src/
    ├─ main.jsx         # punto de entrada; monta React y Router
    ├─ App.jsx          # define las rutas y wrappers de contexto
    ├─ index.css        # importa Tailwind y estilos globales
    ├─ context/
    │    AuthContext.jsx       # contexto para autenticación
    ├─ hooks/
    │    useAuth.js            # hook de acceso al contexto de auth
    │    useDraws.js           # obtiene la lista de sorteos desde la API
    ├─ components/
    │    PrivateRoute.jsx      # protege rutas privadas
    │    Loader.jsx            # componente de carga simple
    │    CardDraw.jsx          # tarjeta reutilizable para sorteos
    ├─ pages/
    │    Home.jsx              # página pública: lista de sorteos y hero section
    │    Dashboard.jsx         # página protegida: dashboard del usuario
    │    Subscription.jsx      # página protegida: gestión de suscripciones
    │    Login.jsx             # formulario de inicio de sesión
    │    Register.jsx          # formulario de registro/suscripción
    │    NotFound.jsx          # página 404
    ├─ services/
    │    authService.js        # funciones para autenticarse (simuladas)
    │    drawService.js        # funciones para obtener sorteos (simuladas)
    └─ utils/
         config.js             # exporta URL de la API a partir de variables de entorno
```

## Funcionalidades

### 🏠 **Página Principal (Pública)**
- Hero section con llamadas a la acción
- Vista previa de sorteos disponibles
- Información de precios y planes
- Acceso sin necesidad de autenticación

### 🔐 **Sistema de Autenticación**
- Registro de usuarios con suscripción
- Inicio de sesión
- Gestión de sesiones con localStorage
- Rutas protegidas

### 💳 **Gestión de Suscripciones**
- Vista del estado actual de suscripción
- Planes: Mensual, Trimestral y Anual
- Opciones para cambiar o cancelar plan
- FAQ sobre suscripciones

### 🎯 **Sorteos**
- Lista de sorteos con imágenes
- Participación limitada a suscriptores
- Información detallada de premios y fechas
- Interfaz responsive

### 📊 **Dashboard del Usuario**
- Estadísticas personalizadas
- Vista de suscripción activa
- Acceso rápido a sorteos
- Historial de participaciones (próximamente)

## Integración con Django REST

Esta interfaz está pensada para consumir un backend desarrollado en Django REST Framework. Se proponen los siguientes puntos de integración:

### Endpoints sugeridos

* `POST /api/auth/register/` – Crea un nuevo usuario y suscripción
* `POST /api/auth/login/` – Autentica al usuario y devuelve token JWT
* `GET /api/draws/` – Devuelve la lista de sorteos próximos
* `GET /api/subscription/` – Información de suscripción del usuario
* `POST /api/subscription/` – Crear o actualizar suscripción
* `DELETE /api/subscription/` – Cancelar suscripción
* `POST /api/draws/{id}/participate/` – Registrar participación en sorteo

### Serializers y vistas

Define un `UserSerializer` para serializar información del usuario y suscripción. Para los sorteos, crea un `DrawSerializer` con campos `id`, `title`, `image`, `prize`, `draw_date`. Implementa un `SubscriptionSerializer` para manejar planes y estados de suscripción. Asegúrate de habilitar [CORS](https://pypi.org/project/django-cors-headers/) para permitir llamadas desde `http://localhost:5173`.

## Características de Diseño

* **Diseño moderno** con glassmorphism y gradientes
* **Animaciones fluidas** y efectos hover
* **Tipografía escalable** con gradientes de texto
* **Responsive design** para todos los dispositivos
* **Efectos visuales** como blur y sombras
* **Paleta de colores** azul-púrpura consistente

## Notas de desarrollo

* **Modo desarrollo:** Actualmente la autenticación y suscripciones están simuladas para permitir testing sin backend
* **Tailwind CSS:** Estilos basados en utilidades con animaciones personalizadas
* **Carga perezosa:** Páginas cargadas de forma asíncrona con React.lazy
* **Protección de rutas:** Verificación de autenticación para páginas sensibles
* **Estado global:** Gestión de autenticación y usuario con Context API

## Próximas mejoras sugeridas

* Integración completa con pasarela de pagos
* Sistema de notificaciones en tiempo real
* Historial detallado de participaciones
* Sistema de referidos con beneficios
* Aplicación móvil nativa
* Sorteos en vivo con streaming
* Gamificación y logros de usuario

¡Disfruta construyendo Qoriwin!