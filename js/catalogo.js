/* ============================================================
   Mai — Catálogo de servicios y técnicos
   ============================================================
   ESTE ES EL ARCHIVO QUE EDITAS EN GITHUB para actualizar
   precios, servicios y técnicos. No necesitas tocar nada más.

   CÓMO EDITAR PRECIOS:
   - Cada servicio tiene "precio": es el texto que ve el cliente.
   - Los precios SIEMPRE van como aproximado: "alrededor de $X"
     o "alrededor de $X–$Y". Nunca precio fijo.
   - Cambia solo el texto entre comillas y guarda (commit).

   CÓMO AGREGAR UN TÉCNICO:
   - Copia un bloque de la lista TECNICOS y cambia nombre,
     oficio (debe coincidir con el "id" del oficio), zona y foto.
   - La foto va en la carpeta assets/ (ej. assets/tecnico-juan.jpg)
     y aquí escribes foto: "assets/tecnico-juan.jpg".
   - Si foto queda "" se muestra un espacio en blanco elegante.

   CÓMO AGREGAR UN SERVICIO:
   - Copia una línea de "servicios" dentro del oficio y cambia
     nombre, precio y nota.
   ============================================================ */

const WHATSAPP_MAI = "522212526337"; // Número de Mai con lada de país

const TECNICOS = [
  {
    nombre: "Elioth",
    oficio: "tablaroca", // id del oficio
    zona: "Puebla",
    foto: "", // <- aquí va la ruta de su foto cuando la suba
    descripcion: "Muros y divisiones de tablaroca con acabado tradicional."
  }
  // Agrega más técnicos copiando el bloque de arriba.
];

const OFICIOS = [
  {
    id: "plomeria",
    nombre: "Plomería",
    sinonimos: "plomero fuga destape drenaje llave mezcladora wc baño boiler calentador agua tuberia",
    servicios: [
      { nombre: "Destape de drenaje", precio: "alrededor de $650–$1,200", nota: "Mano de obra, según registro y grasa." },
      { nombre: "Reparación de fuga visible", precio: "alrededor de $500–$900", nota: "Con foto se afina la cotización." },
      { nombre: "Cambio de mezcladora o llave", precio: "alrededor de $400–$650", nota: "Mano de obra; la pieza va aparte." },
      { nombre: "Instalación o cambio de WC", precio: "alrededor de $700–$1,000", nota: "Mano de obra; el WC va aparte." },
      { nombre: "Cambio de flotador, sapito o herrajes", precio: "alrededor de $400", nota: "Mano de obra; herraje aparte." },
      { nombre: "Instalación de calentador / boiler", precio: "alrededor de $800–$1,500", nota: "Según tipo; equipo aparte." },
      { nombre: "Visita de diagnóstico", precio: "alrededor de $200–$300", nota: "Descontable si aceptas el trabajo." }
    ]
  },
  {
    id: "electricidad",
    nombre: "Electricidad",
    sinonimos: "electricista luz contacto apagador lampara ventilador corto breaker centro de carga",
    servicios: [
      { nombre: "Cambio de contacto o apagador", precio: "alrededor de $250–$450 por punto", nota: "Mano de obra; la pieza va aparte." },
      { nombre: "Instalación de lámpara", precio: "alrededor de $300–$600", nota: "Mano de obra; lámpara aparte." },
      { nombre: "Instalación de ventilador de techo", precio: "alrededor de $500–$800", nota: "Mano de obra; equipo aparte." },
      { nombre: "Revisión de corto o falla", precio: "alrededor de $300–$500", nota: "Descontable si Mai hace la reparación." },
      { nombre: "Centro de carga / breaker", precio: "alrededor de $1,800 en adelante", nota: "Cotización con foto." },
      { nombre: "Visita de diagnóstico", precio: "alrededor de $200–$300", nota: "Descontable si aceptas el trabajo." }
    ]
  },
  {
    id: "tablaroca",
    nombre: "Tablaroca",
    sinonimos: "tabla roca muro division plafon cajillo drywall",
    servicios: [
      { nombre: "Muro de tablaroca dos caras, acabado tradicional", precio: "alrededor de $140/m²", nota: "Mano de obra; material aparte." },
      { nombre: "Muro de tablaroca una cara, acabado tradicional", precio: "alrededor de $140/m²", nota: "Mano de obra; material aparte." },
      { nombre: "Plafón de tablaroca", precio: "alrededor de $180–$220/m²", nota: "Mano de obra; material aparte." },
      { nombre: "Tablaroca con material incluido", precio: "alrededor de $380/m² en adelante", nota: "Paquete según medidas y acabado." }
    ]
  },
  {
    id: "pintura",
    nombre: "Pintura",
    sinonimos: "pintor pintar pared recamara fachada",
    servicios: [
      { nombre: "Pintura interior, mano de obra", precio: "alrededor de $45–$65/m²", nota: "Sin pintura; resane menor según alcance." },
      { nombre: "Pintura con material incluido", precio: "alrededor de $110–$160/m²", nota: "Según tipo de pintura." },
      { nombre: "Recámara completa", precio: "alrededor de $1,500 en adelante", nota: "Dos manos y resane menor." }
    ]
  },
  {
    id: "cerrajeria",
    nombre: "Cerrajería",
    sinonimos: "cerrajero chapa llave puerta apertura cilindro cerradura auto",
    servicios: [
      { nombre: "Apertura de puerta sin daño", precio: "alrededor de $400–$650", nota: "Horario normal, a domicilio." },
      { nombre: "Apertura nocturna o urgencia", precio: "alrededor de $700–$1,100", nota: "Según hora y zona." },
      { nombre: "Cambio de chapa o cilindro", precio: "alrededor de $600–$1,100", nota: "Según la chapa; material básico según caso." },
      { nombre: "Apertura de auto", precio: "alrededor de $500–$900", nota: "Sin daño, a domicilio." }
    ]
  },
  {
    id: "aire-acondicionado",
    nombre: "Aire acondicionado",
    sinonimos: "minisplit clima aire acondicionado gas refrigeracion",
    servicios: [
      { nombre: "Mantenimiento y limpieza de minisplit", precio: "alrededor de $600–$900 por equipo", nota: "Gas y refacciones aparte." },
      { nombre: "Instalación de minisplit 1 tonelada", precio: "alrededor de $1,500–$2,500", nota: "Instalación básica; equipo y kit aparte." },
      { nombre: "Recarga de gas", precio: "alrededor de $900 en adelante", nota: "Primero se busca la fuga." },
      { nombre: "Diagnóstico / visita", precio: "alrededor de $300–$450", nota: "Descontable si aceptas el trabajo." }
    ]
  },
  {
    id: "albanileria",
    nombre: "Albañilería",
    sinonimos: "albanil aplanado resane humedad barda muro block firme",
    servicios: [
      { nombre: "Aplanado rústico o fino", precio: "alrededor de $130–$180/m²", nota: "Mano de obra sin material." },
      { nombre: "Resane de humedad", precio: "alrededor de $800 en adelante", nota: "Con foto se afina la cotización." },
      { nombre: "Barda o muro de block", precio: "alrededor de $150–$200/m²", nota: "Mano de obra; material aparte." },
      { nombre: "Firme / contrapiso", precio: "cotización por m²", nota: "Según superficie y espesor." }
    ]
  },
  {
    id: "impermeabilizacion",
    nombre: "Impermeabilización",
    sinonimos: "impermeabilizar azotea gotera techo acrilico prefabricado",
    servicios: [
      { nombre: "Impermeabilización, mano de obra", precio: "alrededor de $45–$65/m²", nota: "Sin material." },
      { nombre: "Acrílico con material incluido", precio: "alrededor de $160–$190/m²", nota: "Con garantía escrita." },
      { nombre: "Prefabricado con material incluido", precio: "alrededor de $190–$240/m²", nota: "Estándar; premium se cotiza aparte." },
      { nombre: "Reparación de gotera", precio: "cotización por m² de azotea", nota: "Tras foto o visita." }
    ]
  },
  {
    id: "pisos",
    nombre: "Pisos",
    sinonimos: "loseta ceramica porcelanato laminado vinilico duela zoclo piso",
    servicios: [
      { nombre: "Loseta / cerámica", precio: "alrededor de $170–$210/m²", nota: "Mano de obra." },
      { nombre: "Porcelanato", precio: "alrededor de $200–$240/m²", nota: "Mano de obra." },
      { nombre: "Piso laminado", precio: "alrededor de $110–$150/m²", nota: "Mano de obra." },
      { nombre: "Piso vinílico", precio: "alrededor de $110–$160/m²", nota: "Mano de obra." },
      { nombre: "Duela / madera", precio: "alrededor de $300/m² en adelante", nota: "Cotización según material." },
      { nombre: "Zoclo", precio: "alrededor de $80–$100 por metro lineal", nota: "Mano de obra." }
    ]
  },
  {
    id: "carpinteria",
    nombre: "Carpintería",
    sinonimos: "carpintero puerta closet cocina madera mueble",
    servicios: [
      { nombre: "Reparación o ajuste de puerta", precio: "alrededor de $450–$800", nota: "Mano de obra." },
      { nombre: "Instalación de puerta", precio: "alrededor de $800–$1,400", nota: "Solo mano de obra; puerta aparte." },
      { nombre: "Puerta tambor instalada", precio: "alrededor de $2,500 en adelante", nota: "Material e instalación." },
      { nombre: "Clóset a medida", precio: "alrededor de $8,500 en adelante", nota: "Cotización por proyecto." },
      { nombre: "Cocina integral", precio: "cotización por proyecto", nota: "Según medidas y materiales." }
    ]
  },
  {
    id: "herreria",
    nombre: "Herrería",
    sinonimos: "herrero porton reja proteccion barandal soldadura",
    servicios: [
      { nombre: "Portón sencillo", precio: "alrededor de $1,600/m² en adelante", nota: "Fabricación e instalación." },
      { nombre: "Reja o protección de ventana", precio: "cotización por pieza y medida", nota: "Material e instalación." },
      { nombre: "Barandal sencillo", precio: "alrededor de $1,000 por metro lineal en adelante", nota: "Material e instalación." },
      { nombre: "Soldadura o reparación a domicilio", precio: "alrededor de $600 en adelante", nota: "Por visita de reparación menor." }
    ]
  },
  {
    id: "limpieza",
    nombre: "Limpieza",
    sinonimos: "limpiar casa departamento profunda sala tapiceria",
    servicios: [
      { nombre: "Limpieza estándar casa o departamento", precio: "alrededor de $400–$700 por visita", nota: "Según tamaño." },
      { nombre: "Limpieza profunda", precio: "alrededor de $800–$1,500", nota: "Según tamaño y estado." },
      { nombre: "Limpieza por hora", precio: "alrededor de $150/hora", nota: "Mínimo 3–4 horas." },
      { nombre: "Lavado de sala", precio: "alrededor de $550 en adelante", nota: "Servicio con equipo y productos." }
    ]
  },
  {
    id: "fumigacion",
    nombre: "Fumigación",
    sinonimos: "fumigar cucarachas plaga termitas insectos",
    servicios: [
      { nombre: "Fumigación casa o departamento", precio: "alrededor de $550–$900", nota: "Según tamaño y plaga." },
      { nombre: "Fumigación contra cucarachas", precio: "alrededor de $650–$950", nota: "Refuerzo se cotiza según caso." },
      { nombre: "Inspección de termitas", precio: "alrededor de $300", nota: "Descontable si aceptas el tratamiento." }
    ]
  },
  {
    id: "mudanzas",
    nombre: "Mudanzas y fletes",
    sinonimos: "mudanza flete camioneta traslado mover",
    servicios: [
      { nombre: "Flete local chico", precio: "alrededor de $600–$1,200 por viaje", nota: "Camioneta y chofer; cargadores según caso." },
      { nombre: "Mudanza departamento", precio: "cotización por volumen y distancia", nota: "Transporte y cargadores." },
      { nombre: "Mudanza casa completa", precio: "cotización por proyecto", nota: "Embalaje aparte." },
      { nombre: "Flete por hora con ayudante", precio: "alrededor de $450–$700/hora", nota: "Chofer y ayudante." }
    ]
  },
  {
    id: "vidrieria",
    nombre: "Vidriería y aluminio",
    sinonimos: "vidrio ventana aluminio cancel bano mosquitero cristal",
    servicios: [
      { nombre: "Cambio de vidrio sencillo", precio: "cotización por medida", nota: "Material y mano de obra." },
      { nombre: "Ventana de aluminio", precio: "cotización por medida", nota: "Material e instalación." },
      { nombre: "Cancel de baño", precio: "alrededor de $3,200 en adelante", nota: "Acrílico instalado; templado se cotiza." },
      { nombre: "Mosquitero", precio: "alrededor de $750 en adelante por pieza", nota: "Material e instalación." },
      { nombre: "Reparación de ventana corrediza", precio: "alrededor de $500–$800", nota: "Por visita; piezas según caso." }
    ]
  }
];
