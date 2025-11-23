# Frontend Test – Configuración y Ejecución

## ✅ Requisitos previos
- **Node.js**: Versión LTS (recomendado v20.x o superior)
- **npm**: Versión 10.x o superior
- **Git** instalado

---

## ✅ Instalación del entorno
1. Clona el repositorio:
   ```bash
   git clone <URL_DEL_REPO>
   cd <NOMBRE_DEL_PROYECTO>
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

---

## ✅ Scripts disponibles
- **Modo desarrollo**:
  ```bash
  npm start
  ```
- **Compilación para producción**:
  ```bash
  npm run build
  ```
- **Tests unitarios**:
  ```bash
  npm test
  ```
- **Linting**:
  ```bash
  npm run lint
  ```

---

## ✅ Arquitectura del proyecto
El proyecto sigue una estructura orientada a **features** con conceptos de arquitectura hexagonal:

```
src/
 ├── app/           # Configuración global, rutas
 ├── features/
 │    ├── product-list/
 │    │    ├── models/      # Interfaces y tipos
 │    │    ├── services/    # Lógica de negocio y API
 │    │    ├── components/  # UI específica
 │    │    └── pages/       # Vistas
 │    ├── product-details/
 │    │    ├── models/
 │    │    ├── services/
 │    │    ├── components/
 │    │    └── pages/
 ├── shared/        # Componentes comunes (Header, SearchBar)
 ├───── cache/      # Lógica de cache en cliente
 ├───── cart/      # Lógica del carrito de compras
 ├── tests/         # Tests unitarios y de integración
 └── index.tsx      # Punto de entrada
```

---

## ✅ Tecnologías utilizadas
- **React + TypeScript**
- **Webpack** (configuración manual)
- **CSS nativo** (sin librerías externas)
- **Jest** para tests unitarios
- **React Testing Library** para pruebas de componentes

---

## ✅ Funcionalidades principales
- **PLP (Product List Page)**:
  - Listado de productos desde API
  - Filtrado en tiempo real por marca/modelo
  - Diseño responsive (máx. 4 productos por fila)
- **PDP (Product Details Page)**:
  - Detalles del producto con imagen y atributos
  - Selectores de color y almacenamiento
  - Botón “Añadir al carrito” con actualización del contador en el header
- **Cache en cliente**:
  - Persistencia en `localStorage` con expiración de 1 hora

---

## ✅ API Endpoints
- **Listado de productos**: `GET /api/product`
- **Detalle de producto**: `GET /api/product/:id`
- **Añadir al carrito**: `POST /api/cart`
  ```json
  {
    "id": "0001",
    "colorCode": 1,
    "storageCode": 2
  }
  ```

---

## ✅ Cómo ejecutar los tests
```bash
npm test
```
Para pruebas E2E (opcional), se recomienda **Cypress**.

---

## ✅ Versiones mínimas
- Node.js: `>= 20.x`
- npm: `>= 10.x`
