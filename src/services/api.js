// Simular API calls
const API_BASE_URL = "https://api.supraline.com";

export const fetchProducts = async () => {
  // Simular fetch de productos
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nombre: "Auriculares Bluetooth", precio: 120, descripcion: "Auriculares inalámbricos de alta calidad", img: "/assets/auriculares.png" },
        { id: 2, nombre: "Smartwatch", precio: 180, descripcion: "Reloj inteligente con múltiples funciones", img: "/assets/reloj.png" },
      ]);
    }, 1000);
  });
};

export const fetchProductById = async (id) => {
  // Simular fetch de producto por ID
  const products = await fetchProducts();
  return products.find((p) => p.id === parseInt(id));
};

export const loginUser = async (email, password) => {
  // Simular login
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === "user@example.com" && password === "password") {
        resolve({ id: 1, email, name: "Usuario Ejemplo" });
      } else {
        reject(new Error("Credenciales inválidas"));
      }
    }, 1000);
  });
};

export const registerUser = async (userData) => {
  // Simular registro
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: Date.now(), ...userData });
    }, 1000);
  });
};
