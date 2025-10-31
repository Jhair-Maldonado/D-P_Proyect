# ⚡️ SupraLine Frontend

Interfaz moderna desarrollada con **React + Vite**, diseñada para ofrecer una experiencia rápida, escalable y optimizada.
Este proyecto forma parte del ecosistema **D-P_Proyect**, centrado en el desarrollo de soluciones web dinámicas y modulares.

---

## 🚀 Tecnologías principales

| Tecnología                            | Descripción                                                       |
| ------------------------------------- | ----------------------------------------------------------------- |
| [React](https://reactjs.org/)         | Librería para construir interfaces de usuario.                    |
| [Vite](https://vitejs.dev/)           | Herramienta de desarrollo rápida para React.                      |
| [Material UI (MUI)](https://mui.com/) | Librería de componentes de diseño moderno y accesible para React. |
| [Axios](https://axios-http.com/)      | Cliente HTTP para realizar peticiones a APIs.                     |
| [Node.js](https://nodejs.org/)        | Entorno de ejecución para manejar dependencias y scripts.         |

---

## 🛠️ Instalación y configuración

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/Jhair-Maldonado/D-P_Proyect.git
cd D-P_Proyect/supraLine-frontend
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

> O usa `yarn` o `pnpm` si prefieres.

### 3️⃣ Ejecutar en modo desarrollo

```bash
npm run dev
```

Luego abre [http://localhost:5173](http://localhost:5173) para ver el proyecto en el navegador.

---

## 📁 Estructura del proyecto

```bash
supraLine-frontend/
├── public/              # Recursos estáticos
├── src/
│   ├── assets/          # Imágenes, íconos, estilos globales
│   ├── components/      # Componentes reutilizables de la UI
│   ├── pages/           # Páginas principales del sitio
│   ├── hooks/           # Hooks personalizados
│   ├── context/         # Contextos globales (Auth, Tema, etc.)
│   ├── services/        # Peticiones HTTP con Axios
│   ├── theme/           # Configuraciones de MUI (colores, tipografías)
│   ├── App.jsx          # Componente raíz
│   └── main.jsx         # Punto de entrada principal
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🌐 Scripts disponibles

| Comando           | Descripción                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo    |
| `npm run build`   | Compila el proyecto para producción |
| `npm run preview` | Previsualiza la versión compilada   |

---

## 📦 Dependencias principales

```json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "react-router-dom": "^6.x",
    "@mui/material": "^6.x",
    "@emotion/react": "^11.x",
    "@emotion/styled": "^11.x",
    "axios": "^1.x"
  },
  "devDependencies": {
    "vite": "^5.x",
    "@vitejs/plugin-react": "^4.x"
  }
}
```

---

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas!
Si deseas colaborar:

1. Crea una rama a partir de `dev`

   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```
2. Realiza tus cambios y haz commit:

   ```bash
   git commit -m "feat: agrega nueva funcionalidad"
   ```
3. Sube tu rama y abre un **Pull Request** hacia `dev`.

---

## 🧠 Buenas prácticas

* Usa commits descriptivos (por ejemplo, *feat: agrega formulario de registro*).
* Mantén el código limpio y reutilizable.
* Utiliza ramas separadas para cada nueva característica.

---

## 📜 Licencia

Este proyecto está bajo la licencia **MIT**.
Consulta el archivo [`LICENSE`](LICENSE) para más detalles.

---

## ✨ Autor

**👨‍💻 Jhair Maldonado**
📧 [Tu correo o contacto opcional]
🌐 [Tu portafolio o LinkedIn opcional]
🗂️ [https://github.com/Jhair-Maldonado](https://github.com/Jhair-Maldonado)

---

> *“El código limpio es como el arte: invisible para el usuario, pero evidente para el desarrollador.”*