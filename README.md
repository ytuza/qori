# SorteosLatam

Front‑end minimalista para **SorteosLatam**, construido con [React](https://react.dev/), [Vite](https://vitejs.dev/) y [Tailwind CSS](https://tailwindcss.com/). Este proyecto proporciona un flujo básico de autenticación (registro/inicio de sesión), una página con la lista de sorteos disponibles y un contexto global para manejar el estado del usuario. Las rutas están protegidas utilizando React Router DOM 6 y carga perezosa.

## Requisitos

* Node.js ≥ 18
* npm (u otro gestor de paquetes compatible)

## Instalación

1. **Clona o descarga** este repositorio.
2. Accede a la carpeta del proyecto:

   ```bash
   cd sorteoslatam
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

* `npm run dev` – Inicia el servidor de desarrollo en modo hot‑reload.
* `npm run build` – Genera una versión optimizada para producción.
* `npm run preview` – Previsualiza la versión de producción generada con `build`.
* `npm run lint` – Ejecuta ESLint sobre los archivos del directorio `src`.

## Estructura del proyecto

```
sorteoslatam/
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
    │    Home.jsx              # página protegida: lista de sorteos y cabecera
    │    Login.jsx             # formulario de inicio de sesión con validación básica
    │    Register.jsx          # formulario de registro
    │    NotFound.jsx          # página 404
    ├─ services/
    │    authService.js        # funciones para autenticarse en la API
    │    drawService.js        # funciones para obtener sorteos
    └─ utils/
         config.js             # exporta URL de la API a partir de variables de entorno
```

## Integración con Django REST

Esta interfaz está pensada para consumir un backend desarrollado en Django REST Framework. Se proponen los siguientes puntos de integración:

### Endpoints sugeridos

* `POST /api/auth/register/` – Crea un nuevo usuario y devuelve un token JWT y datos del usuario.
* `POST /api/auth/login/` – Autentica al usuario y devuelve un token JWT y datos del usuario.
* `GET /api/draws/` – Devuelve la lista de sorteos próximos en formato JSON:

  ```json
  [
    {
      "id": 1,
      "title": "Sorteo de smartphone",
      "image": "https://ejemplo.com/static/img/iphone.jpg",
      "prize": "iPhone 15 Pro",
      "drawDate": "2025-08-31T18:00:00Z"
    },
    {
      "id": 2,
      "title": "Moto deportiva",
      "image": "https://ejemplo.com/static/img/moto.jpg",
      "prize": "Honda CBR 600",
      "drawDate": "2025-09-15T18:00:00Z"
    }
  ]
  ```

Puedes extender el backend con más endpoints (p. ej. `POST /api/draws/{id}/enter/` para registrar la participación de un usuario). Utiliza [Django REST Framework](https://www.django-rest-framework.org/) y [djangorestframework‑simplejwt](https://django-rest-framework-simplejwt.readthedocs.io/en/latest/) para manejar autenticación con JWT.

### Serializers y vistas

Define un `UserSerializer` para serializar información del usuario (id, email). Para los sorteos, crea un `DrawSerializer` con campos `id`, `title`, `image`, `prize`, `draw_date` y vincúlalo a un `Draw` model en tu base de datos. Asegúrate de habilitar [CORS](https://pypi.org/project/django-cors-headers/) para permitir llamadas desde `http://localhost:5173` (puerto de Vite).

## Notas de desarrollo

* **Tailwind CSS:** los estilos se basan en utilidades; se pueden personalizar en `tailwind.config.js`. El archivo `index.css` importa las directivas de Tailwind.
* **Carga perezosa:** `React.lazy` se usa para cargar las páginas de forma asíncrona. Durante la carga se muestra el componente `<Loader />`.
* **Protección de rutas:** `PrivateRoute` comprueba si hay un `token` en el contexto y redirige a `/login` si el usuario no está autenticado.
* **Contexto de Auth:** la información del usuario y el token se guardan en `localStorage` para persistir la sesión. Las funciones `login`, `register` y `logout` gestionan la navegación y el almacenamiento.
* **Hooks personalizables:** `useDraws` consulta la lista de sorteos. Puedes agregar más hooks (p. ej. para registrar la participación en un sorteo) según vayas ampliando el backend.

## Próximas mejoras sugeridas

* Añadir un **sistema de referidos** que genere enlaces únicos para cada usuario y otorgue entradas extra a quienes compartan.
* Implementar **contadores regresivos** en las tarjetas de los sorteos para mostrar cuánto falta hasta el cierre de inscripción.
* Mostrar **barras de progreso** o número de participantes para crear urgencia y transparencia.
* Habilitar notificaciones en tiempo real (p. ej. mediante WebSockets) cuando se abra un sorteo nuevo o cuando se anuncie un ganador.
* Incluir páginas de detalle de sorteo con descripción extendida, reglas y premios adicionales.
* Diseñar un “modo oscuro” opcional y mejorar la accesibilidad (navegación con teclado, etiquetas ARIA).

¡Disfruta construyendo SorteosLatam!