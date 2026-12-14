# Ejemplo REACT (MEI-SI-2026, semana 4)


Proyecto de ejemplo sencillo que muestra:

- Creación de SPA con **React** y **Vite**.
- Componentes con **clases** (obsoleto) vs. componentes con **funciones** 
- Navegación entre páginas con **React Router**.
- Acceso a una API REST pública (`https://jsonplaceholder.typicode.com/`) con **Axios**.
- Uso de componentes de interfaz de **PrimeReact** (Menubar, Card, DataTable, etc.). [**Importante:** se usa la versión 10.9.9 (última open source)]

## 1. Requisitos previos

- Node.js (versión LTS recomendada).
- npm (incluido con Node.js).

## 2. Creación del proyecto con Vite (desde cero)

#### Crear esquema del proyecto

```sh
npm create vite@latest ejemplo-react-26 -- --template react

cd ejemplo-react-26

npm install
```

#### Instalar dependencias extra

```sh
npm install react-router-dom axios 
npm install primereact@10.9.9 primeicons primeflex
```

**Importante:** Se hace uso de la versión 10.9.9 de PrimeReact.

- A partir de la versión 11 no tiene licencia _open source_ (sí permite una licencia sin ánimo de lucro)
- Detalles en [documentación PrimeReact 10.9.9](https://v10.primereact.org/installation/)

#### Elementos añadidos/modificado sobre plantilla Vite

- Modificar `src/main.jsx`: añadir carga de estilos de Primefaces, establecer contexto de `App` (con `<PrimeReactProvider` y <BrowserRouter>)
- Modificar `src/index.css`: reemplaza estilos de Vite por CSS mínimo para no interferir con los estilos de Primefaces
- Modificar `src/App.jsx`: define contexto general de las vistas (menú común) y rutas de la aplicación con `<Router>` de **React Router**
- Añadir carpeta `src/api`: métodos que encapsulan el acceso al API de JsonPlaceHolder con Axios
- Añadir carpeta `src/componentes`: componentes utilizados


## 3. Descarga desde github y ejecución (en modo desarrollo)

#### Descarga (clone)

```sh
git clone https://github.com/ESEI-MEI-SI/ejemplo-react-26.git
```
#### Instalación de dependencias

```sh
cd ejemplo-react-25
npm install
```
Esto instalará React, React Router, Axios, PrimeReact, PrimeIcons y PrimeFlex, además de Vite.

#### Ejecución (en modo desarrollo)
```sh
npm run dev
```
La aplicación queda disponible en (http://localhost:5173/)


#### (Extra) Generar la versión de producción

```bash
npm run build
```
Genera la versión optimizada en la carpeta `dist/`.


```bash
npm run preview
```
Previsualiza el resultado de producción

## 4. Estructura y funcionamiento del proyecto

Estructura principal:

```text
ejemplo-react-26
├── index.html
├── node_modules
├── package.json
├── public
├── README.md
├── src
│   ├── api
│   │   ├── clienteAxios.js
│   │   ├── servicioPosts.js
│   │   └── servicioUsuarios.js
│   ├── App.css
│   ├── App.jsx
│   ├── assets
│   ├── componentes
│   │   ├── ContadorClase.jsx
│   │   ├── ContadorFuncion.jsx
│   │   ├── PaginaInicio.jsx
│   │   └── post
│   │       ├── PostDetalle.jsx
│   │       └── PostListado.jsx
│   ├── index.css
│   └── main.jsx
└── vite.config.js
```

### 4.1. `main.jsx`

- Punto de entrada de la aplicación.
- Envuelve la aplicación en `BrowserRouter` para activar React Router y en `PrimeReactProvider` para tener acceso a la configuración global de PrimeReact
- Importa estilos de PrimeReact, PrimeIcons, PrimeFlex y los estilos propios (`index.css`).

### 4.2. `App.jsx`

- Define el menú principal usando `Menubar` de PrimeReact.
- Declara las rutas con `Routes` y `Route` y las vincula a sus componentes/pages:
  - `/` → `PaginaInicio`
  - `/contador-clase` → `ContadorClase`
  - `/contador-funcion` → `ContadorFuncion`
  - `/posts` → `PostListado`
  - `/posts:id` → `PostDetalle`

### 4.3. Carpeta `api/`

- Contiene la lógica de acceso a la API REST (capa de servicios) usando Axios

#### `clienteAxios.js`
- Crea una instancia de Axios con `baseURL` apuntando a `https://jsonplaceholder.typicode.com`.
- Esta instancia se reutiliza en toda la aplicación.

#### `servicioPosts.js`
- Exporta funciones asíncronas de acceso a los recursos de tipo Post
   - `obtenerPosts()`: petición GET a `/posts` y devuelve el array de posts
   - `obtenerPostPorId(id)`: petición GET a `/posts/:id` y devuelve el post indicado

#### `servicioUsuarios.js`
- Exporta funciones asíncronas de acceso a los recursos de tipo Usuario
   - `obtenerUsuarioPorId(id)`: petición GET a `/users/:id` y devuelve el usuario indicado

### 4.4. Carpeta `componentes/`

- Componentes reutilizables

#### `ContadorClase.jsx`
- Muestra un contador implementado como **clase** que extiende `React.Component`.
- Usa estado interno (`this.state`) y métodos `incrementar` / `decrementar`.
- Utiliza componentes `Card` y `Button` de PrimeReact.

#### `ContadorFuncion.jsx`
- Muestra un contador implementado como **función** usando el hook `useState`.
- Funciones `incrementar` / `decrementar` se encargan de actualizar el estado.
- También utiliza `Card` y `Button` de PrimeReact.

#### `PaginaInicio.jsx`

- Página de bienvenida que explica qué incluye el proyecto.

### 4.5. Carpeta `componentes/post/`

Los componentes relacionados con la gestión y visualización de publicaciones están organizados en esta subcarpeta:

#### `PostListado.jsx`
- **Propósito**: Muestra un listado completo de todas los posts disponibles.
- **Funcionalidad**:
  - Utiliza `useEffect` para cargar los posts al montar el componente.
  - Llama a `obtenerPosts()` del servicio de API para obtener los datos.
  - Gestiona estados de carga (`cargando`), error y datos (`posts`).
  - Implementa navegación al detalle usando `useNavigate()` de React Router.
- **Interfaz**:
  - Muestra un `ProgressSpinner` durante la carga.
  - Muestra un `Message` de error si falla la petición.
  - Presenta una `DataTable` de PrimeReact con columnas para ID, ID de usuario y título.
  - Incluye un botón de acción "Ver detalle" en cada fila que navega a `/posts/:id`.

#### `PostDetalle.jsx`
- **Propósito**: Muestra el detalle completo de un post específico junto con información de su autor.
- **Funcionalidad**:
  - Utiliza `useParams()` para obtener el `id` del post desde la URL.
  - Realiza dos llamadas asíncronas secuenciales:
    1. `obtenerPostPorId(id)` para cargar los datos del post.
    2. `obtenerUsuarioPorId(userId)` para cargar la información del autor del post.
  - Gestiona estados de carga independientes para el post y el usuario.
  - Implementa cancelación de efectos para evitar actualizaciones en componentes desmontados.
- **Interfaz**:
  - Muestra un `ProgressSpinner` mientras se cargan los datos.
  - Muestra un `Message` de error si falla alguna petición.
  - Presenta un `Card` de PrimeReact con:
    - Título del post como encabezado.
    - Cuerpo completo del post.
    - Información del autor (nombre, email, teléfono, sitio web).
  - Incluye un `Button` "Volver al listado" que navega de regreso a `/posts`.
