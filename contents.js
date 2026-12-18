// Versión: 9th_Design v6.09 (shadows control)
window.MENU_CONFIG = {
  // Configuración general del establecimiento
  restaurante: "9th_Design",
  moneda: "€",
  totalPlatos: 16,

  // Listado maestro de platos gastronómicos y modelos 3D asociados
  platos: [
    {
      id: "01",
      nombre: "Pizza Pomodorini",
      precio: "18",
      archivoGLB: "Plato_01.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 22, // ancho en cm (si se omite, usa 20)
      humoAlto: 16,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "02",
      nombre: "Ensalada César",
      precio: "18",
      archivoGLB: "Plato_02.glb",
      humo: false, // Plato caliente: con humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "03",
      nombre: "Pasta Bolognese",
      precio: "18",
      archivoGLB: "Plato_03.glb",
      humo: true, // Plato caliente: con humo
      humoAncho: 18, // ancho en cm (si se omite, usa 20)
      humoAlto: 12,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 0.8,
      sombraCalado: 1.5,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "04",
      nombre: "Ramen de Wanton",
      precio: "18",
      archivoGLB: "Plato_04.glb",
      humo: true,
      humoAncho: 18, // ancho en cm (si se omite, usa 20)
      humoAlto: 12,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 0.7,
      sombraCalado: 2.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "05",
      nombre: "Cheeseburger de Buey",
      precio: "18",
      archivoGLB: "Plato_05.glb",
      humo: false,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "06",
      nombre: "Ensalada Caprese",
      precio: "18",
      archivoGLB: "Plato_06.glb",
      humo: false, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "07",
      nombre: "Chicken Roll",
      precio: "18",
      archivoGLB: "Plato_07.glb",
      humo: true,
      humoAncho: 21, // ancho en cm (si se omite, usa 20)
      humoAlto: 15,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "08",
      nombre: "Pizza Capricciosa",
      precio: "18",
      archivoGLB: "Plato_08.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 22, // ancho en cm (si se omite, usa 20)
      humoAlto: 16,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "09",
      nombre: "Yakiudon",
      precio: "18",
      archivoGLB: "Plato_09.glb",
      humo: true,
      humoAncho: 19, // ancho en cm (si se omite, usa 20)
      humoAlto: 12,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 0.7,
      sombraCalado: 2.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "10",
      nombre: "Pasta Carbonara",
      precio: "18",
      archivoGLB: "Plato_10.glb",
      humo: true,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "11",
      nombre: "Pizza Familiar",
      precio: "18",
      archivoGLB: "Plato_11.glb",
      humo: true,
      humoAncho: 25, // ancho en cm (si se omite, usa 20)
      humoAlto: 17,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "12",
      nombre: "Sushi de salmón y langostino",
      precio: "18",
      archivoGLB: "Plato_12.glb",
      humo: false,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "13",
      nombre: "Burrata Napolitana",
      precio: "18",
      archivoGLB: "Plato_13.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 0.8,
      sombraCalado: 1.7,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "14",
      nombre: "Nachos con Aguacate",
      precio: "18",
      archivoGLB: "Plato_14.glb",
      humo: false, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "15",
      nombre: "Pollo con Almendras",
      precio: "18",
      archivoGLB: "Plato_15.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 18, // ancho en cm (si se omite, usa 20)
      humoAlto: 12,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    },
    {
      id: "16",
      nombre: "Tarta de Queso y Lotus",
      precio: "18",
      archivoGLB: "Plato_16.glb",
      humo: false, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      sombraOpacidad: 1.0,
      sombraCalado: 1.0,
      descripcion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sit amet porttitor risus. Interdum et malesuada fames ac ante ipsum primis in faucibus."
    }
  ]
};
