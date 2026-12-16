// Configuración del ministerio. Para un cliente nuevo, edita SOLO este archivo
// (y carga su repertorio en lista_canciones.js). Hecho por Muse.
const CONFIG = {
  // Identidad
  nombreMinisterio: "Cantoral del Ministerio", // nombre completo, ej. "Cantoral San José"
  nombreCorto: "Mi Ministerio",                // nombre corto del ministerio
  slug: "mi-ministerio",                       // identificador sin espacios (caché local)
  ciudad: "",                                  // ej. "Mérida, Yucatán"
  lema: "",                                    // frase de la pantalla de inicio (opcional)
  logo: "",                                    // ej. "img/logo.png" (vacío = sin logo)
  logoBlanco: "",                              // logo para el encabezado (opcional)
  favicon: "",                                 // ej. "img/logo.ico" (opcional)
  urlPublica: "",                              // URL del sitio publicado (para el botón mágico de aportar.html)

  // Tema: "liturgico" cambia solo (morado en Adviento/Cuaresma, dorado en
  // Navidad/Pascua, azul el resto del año). O fijo: "azul" | "morado" | "dorado".
  tema: "azul", // azul | rojo | amarillo | verde | naranja | morado | dorado (fijo)
  colores: { // Paleta personalizada (opcional; deja "" para usar la del tema)
    primario: "", acento: "", fondo: "", tarjeta: "", texto: "", acordes: ""
  },

  // Enlaces opcionales: si quedan vacíos, su tarjeta no aparece en el inicio.
  calendarioUrl: "",  // feed de eventos (Google Apps Script que devuelve JSON)
  misalUrl: "",       // PDF del misal mensual
  misalEtiqueta: "Misal del mes",
  driveUrl: "",       // carpeta de archivos internos
  afinadorUrl: "",    // afinador u otra herramienta

  // Aportaciones y estadísticas (opcionales)
  whatsappAdmin: "",  // número con código de país, solo dígitos, ej. "5219990000000"
  goatcounter: "",    // código de GoatCounter, ej. "miministerio"

  // Apartados litúrgicos del filtro y de la página de aportaciones.
  categorias: [
    { valor: "entrada", etiqueta: "Entrada" },
    { valor: "piedad", etiqueta: "Piedad" },
    { valor: "aspersion", etiqueta: "Aspersión" },
    { valor: "gloria", etiqueta: "Gloria" },
    { valor: "salmo", etiqueta: "Salmo" },
    { valor: "aleluya", etiqueta: "Aleluya" },
    { valor: "ofrendas", etiqueta: "Ofrendas" },
    { valor: "ofertorio", etiqueta: "Ofertorio" },
    { valor: "santo", etiqueta: "Santo" },
    { valor: "doxologia", etiqueta: "Doxología" },
    { valor: "padrenuestro", etiqueta: "Padre Nuestro" },
    { valor: "cordero", etiqueta: "Cordero" },
    { valor: "comunion", etiqueta: "Comunión" },
    { valor: "reflexion", etiqueta: "Reflexión" },
    { valor: "salida", etiqueta: "Salida" },
    { valor: "adoracion", etiqueta: "Adoración" },
    { valor: "espiritusanto", etiqueta: "Espíritu Santo" },
    { valor: "marianos", etiqueta: "Marianos" },
    { valor: "navidad", etiqueta: "Navidad" },
    { valor: "alabanza", etiqueta: "Alabanza" },
    { valor: "pasion", etiqueta: "La Pasión" },
    { valor: "jmj", etiqueta: "Himnos JMJ" },
    { valor: "boda", etiqueta: "Boda" },
    { valor: "ministerio", etiqueta: "Del ministerio" }
  ]
};
