// Versión: 9th_Design v5.55 (contents para Sample - 17 platos - New order and descriptions - Centralized Content & Menu Data with Better Smoke Control
window.MENU_CONFIG = {
  // Configuración general del establecimiento
  restaurante: "9th_Design",
  moneda: "€",
  totalPlatos: 17,

  // Listado maestro de platos gastronómicos y modelos 3D asociados
  platos: [
    {
      id: "01",
      nombre: "Presa ibérica con setas",
      precio: "18",
      archivoGLB: "Plato_01.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 16, // ancho en cm (si se omite, usa 20)
      humoAlto: 12,  // alto en cm  (si se omite, usa 14)
      descripcion: "Corte glaseado a baja temperatura sobre base de trompetas de la muerte y jugo reducido, con lascas de Idiazábal y láminas de rábano encurtido."
    },
    {
      id: "02",
      nombre: "Ensalada caprese",
      precio: "18",
      archivoGLB: "Plato_02.glb",
      humo: false, // Plato caliente: con humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Láminas de tomate maduro, aguacate y mozzarella fresca napolitana aderezadas con aceite de oliva virgen extra y jamón ibérico de bellota."
    },
    {
      id: "03",
      nombre: "Tataki de atún rojo",
      precio: "18",
      archivoGLB: "Plato_03.glb",
      humo: false, // Plato caliente: con humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Lomo de atún rojo del Estrecho ligeramente sellado a la plancha con salsa de ajo y trufa, emulsión de wasabi y reducción de soja."
    },
    {
      id: "04",
      nombre: "Quiche rústica con tartar",
      precio: "18",
      archivoGLB: "Plato_04.glb",
      humo: false,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Porción de quiche casera acompañada de tartar de campo con aros de cebolla morada y perlas de mozzarella, tostadas de pan de centeno, verduritas y aceite de hierbas."
    },
    {
      id: "05",
      nombre: "Ebi roll de salmón",
      precio: "18",
      archivoGLB: "Plato_05.glb",
      humo: false,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Rollo de langostino en tempura recubierto de salmón flambeado con salsa dulce de soja y un toque de mayonesa japonesa."
    },
    {
      id: "06",
      nombre: "Confit de pato con verduras",
      precio: "18",
      archivoGLB: "Plato_06.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Muslos de pato confitados sobre un fondo reducido de frutos rojos y Oporto, con verduras de temporada asadas y un toque de romero."
    },
    {
      id: "07",
      nombre: "Ostra ponzu al horno",
      precio: "18",
      archivoGLB: "Plato_07.glb",
      humo: true,
      humoAncho: 17, // ancho en cm (si se omite, usa 20)
      humoAlto: 12,  // alto en cm  (si se omite, usa 14)
      descripcion: "Ostra grande gratinada al horno con cebolleta fresca y salsa al estilo ponzu: vinagreta japonesa tradicional de yuzu, soja, algas kombu y vinagre de arroz."
    },
    {
      id: "08",
      nombre: "Crema de bogavante",
      precio: "18",
      archivoGLB: "Plato_08.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Crema fina tradicional de bogavante con reducción de marisco y un toque de brandy, con croutons crujientes, crema agria, cebollino y hierbas aromáticas."
    },
    {
      id: "09",
      nombre: "Sushi rolls de autor",
      precio: "18",
      archivoGLB: "Plato_09.glb",
      humo: false,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Selección de sushi de aguacate y queso payoyo con cobertura de atún de almadraba y salmón flambeados, aderezados con reducción de salsa de soja y hebras de parmesano."
    },
    {
      id: "10",
      nombre: "Vermicelli con vieira",
      precio: "18",
      archivoGLB: "Plato_10.glb",
      humo: true,
      humoAncho: 16, // ancho en cm (si se omite, usa 20)
      humoAlto: 12,  // alto en cm  (si se omite, usa 14)
      descripcion: "Pasta vermicelli con un medallón de vieira y crema de nata, terminada con salsa de coral de vieira y reducción de tomate deshidratado."
    },
    {
      id: "11",
      nombre: "Pollo asado de corral",
      precio: "18",
      archivoGLB: "Plato_11.glb",
      humo: true,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Medio pollo asado a baja temperatura con piel crujiente y servido sobre crema de almendras, caldo de ave y un toque de vino blanco."
    },
    {
      id: "12",
      nombre: "Tartar de langostinos",
      precio: "18",
      archivoGLB: "Plato_12.glb",
      humo: false,
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Tartar de langostinos de Sanlúcar marinados sobre una base de finas rodajas de pepino fresco, coronado con caviar Osetra y un sutil aderezo de cebollino y lima."
    },
    {
      id: "13",
      nombre: "Presa ibérica con setas",
      precio: "18",
      archivoGLB: "Plato_13.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Corte glaseado a baja temperatura sobre base de trompetas de la muerte y jugo reducido, con lascas de Idiazábal y láminas de rábano encurtido."
    },
    {
      id: "14",
      nombre: "Presa ibérica con setas",
      precio: "18",
      archivoGLB: "Plato_14.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Corte glaseado a baja temperatura sobre base de trompetas de la muerte y jugo reducido, con lascas de Idiazábal y láminas de rábano encurtido."
    },
    {
      id: "15",
      nombre: "Presa ibérica con setas",
      precio: "18",
      archivoGLB: "Plato_15.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Corte glaseado a baja temperatura sobre base de trompetas de la muerte y jugo reducido, con lascas de Idiazábal y láminas de rábano encurtido."
    },
    {
      id: "16",
      nombre: "Presa ibérica con setas",
      precio: "18",
      archivoGLB: "Plato_16.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Corte glaseado a baja temperatura sobre base de trompetas de la muerte y jugo reducido, con lascas de Idiazábal y láminas de rábano encurtido."
    },
    {
      id: "17",
      nombre: "Presa ibérica con setas",
      precio: "18",
      archivoGLB: "Plato_17.glb",
      humo: true, // Plato frío: sin humo
      humoAncho: 20, // ancho en cm (si se omite, usa 20)
      humoAlto: 14,  // alto en cm  (si se omite, usa 14)
      descripcion: "Corte glaseado a baja temperatura sobre base de trompetas de la muerte y jugo reducido, con lascas de Idiazábal y láminas de rábano encurtido."
    }
  ]
};
