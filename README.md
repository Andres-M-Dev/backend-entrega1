# Anime Figures API

API REST para gestionar figuras de anime y carritos de compra. 

## Requisitos

- Node.js v14 o superior
- npm

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Modo producción
npm start

# Modo desarrollo
npm run dev
```

El servidor queda escuchando en `http://localhost:8080`.

## Endpoints

### Productos `/api/products`

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Lista todos los productos |
| GET | `/api/products/:pid` | Obtiene un producto por id |
| POST | `/api/products` | Crea un nuevo producto |
| PUT | `/api/products/:pid` | Actualiza un producto |
| DELETE | `/api/products/:pid` | Elimina un producto |

#### Ejemplo body para POST/PUT

```json
{
    "title": "Figura Goku Ultra Instinto",
    "description": "Figura de colección escala 1/6",
    "code": "DBZ-GKU-010",
    "price": 89.99,
    "status": true,
    "stock": 15,
    "category": "Dragon Ball",
    "thumbnails": ["https://example.com/imagen.jpg"]
}
```

### Carritos `/api/carts`

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/carts` | Crea un nuevo carrito |
| GET | `/api/carts/:cid` | Lista los productos del carrito |
| POST | `/api/carts/:cid/product/:pid` | Agrega un producto al carrito |

## Persistencia

La información se almacena en archivos JSON dentro de la carpeta `data/`:

- `data/products.json` — productos
- `data/carts.json` — carritos
