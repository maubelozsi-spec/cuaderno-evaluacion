// ============================================================
// Cuaderno de evaluación · equivalencias SdA → programa de refuerzo.
//
// Cada regla relaciona contenidos de los exámenes de las SdA
// (js/pruebas.js o los cambiados en «Exámenes») con contenidos del
// programa de refuerzo (js/refuerzo-datos.js: l1-l19, m1-m38).
//
// Se compara el TEXTO del contenido (sin tildes ni mayúsculas), no su
// identificador: así sirven también para las SdA provisionales del 2.º y
// 3.º trimestre cuando se ajusten, si el contenido se sigue llamando
// parecido. La primera regla que encaja es la que vale: las concretas
// (decimales, fracciones) van antes que las generales (sumas, restas).
// Una regla con lista vacía significa «sin equivalente en el programa».
//
// El docente puede cambiar cualquier equivalencia en la app (Refuerzo →
// «Tabla de equivalencias»); su cambio se guarda en el cuaderno y tiene
// prioridad sobre esta tabla.
//
// La lectura (pestaña Lengua · lectura) también aporta datos:
// PPM → l1, prosodia → l2, comprensión → l5 (ver CE_EQUIV_LECTURA).
// ============================================================

const CE_EQUIV = {
  lengua: [
    // Comprensión escrita
    [/comprension lectora/, ["l4", "l5"]],
    [/comprension: que necesita|localizar la fecha|ordenar los pasos|cuento \(inventado\) o noticia|como empieza una leyenda/, ["l5"]],
    [/asociar dibujo y palabra|discriminar una palabra/, ["l3"]],
    [/discontinuos|anuncio|cartel|comic|no verbal|sin palabras/, ["l6"]],
    // Comprensión oral
    [/comprension oral/, ["l15"]],
    // Ortografía y acentuación
    [/tildes de los hiatos/, ["l12"]],
    [/dictado de palabras|letra a letra/, ["l11", "l13"]],
    [/dictado/, ["l11", "l12"]],
    [/silaba|agudas|llanas|esdrujulas|acentuacion|diptongo|hiato|con tilde|dos vocales juntas/, ["l12"]],
    [/^ortografia$/, ["l11", "l12"]],
    [/palabras con b y con v|^b o v$/, ["l11"]],
    // Puntuación y otras letras (y/ll, cc): no están en el programa.
    [/punto|dos puntos|parentesis|comillas|con y y con ll|^ll o y$|palabras con cc|^cc o c$/, []],
    // Gramática: nombres, adjetivos y verbos (l14). Las demás clases de
    // palabras y la sintaxis no están en el programa.
    // Expresión oral: muletillas, gestos, velocidad (l17); antes que «verbal»
    [/muletilla|gestos|exposicion oral|al hablar|registro formal/, ["l17"]],
    [/analisis morfologico/, ["l14"]],
    [/pronombre|el o ella|determinante|articulo|el o la|demostrativo|cerca o lejos|posesivo|numeral|cardinal|ordinal|primero|indefinido|muchos o pocos|adverbio|rapido o despacio|preposicion|con o sin|conjuncion|sujeto|quien lo hace|quien hace la accion|voz activa|enunciado|interjeccion|signos de interrogacion/, []],
    [/verbo|verbal|infinitivo|imperativo|gerundio|participio|conjugacion|formas simples|pasado y (al )?futuro|ayer o manana|uno o muchos/, ["l14"]],
    [/sustantivo|\bnombres?\b|nombra una cosa|adjetivo|como es\b|rico o riquisimo|genero y numero|masculino y femenino/, ["l14"]],
    // Vocabulario: el programa solo recoge el uso del diccionario.
    [/vocabulario|sinonimo|antonimo|contrari|prefijo|sufijo|famili|campo semantico|no es una fruta|compuest|hecha de dos|gentilicio|de donde es|polisem|homofon|dos significados/, ["l7"]],
    // Textos
    [/descripcion/, ["l16"]],
    [/teatr|titeres/, ["l2", "l17"]],
    [/debate|dialogo/, ["l8", "l17"]],
    [/cuento y la novela|narracion|diario/, ["l8"]],
    [/expositivo/, ["l4", "l9"]],
    [/texto predictivo|argumentativo|instructivo|reportaje|noticia|leyenda|titular/, ["l4"]],
    [/poesia|haiku|poema: (palabras que riman|contar)/, ["l2"]],
    [/recursos poeticos|metafora|comparacion|hiperbole|personificacion|lenguas de espana|literario|refranes|fuentes|fuente fiable|comunicacion|habla y quien escucha|con que hablamos|saludo y su lengua/, []],
  ],
  mates: [
    // Tiempo, estadística y probabilidad (antes que «comparar» o «unidades»)
    [/reloj|leer la hora/, ["m24"]],
    [/sumar y restar tiempos|operar con tiempo/, ["m26"]],
    [/unidades de tiempo|expresiones complejas de tiempo/, ["m25"]],
    [/porcentajes en un diagrama/, ["m19", "m36"]],
    [/media aritmetica/, ["m38"]],
    [/diagrama de barras|grafico/, ["m36"]],
    [/seguro, posible|probabilidad/, []],
    // Medida (antes que fracciones y decimales: «fracciones y decimales en las medidas»)
    [/unidad de medida|unidades de (longitud|capacidad|masa)|en las medidas|ordenar medidas|longitud y capacidad|masa y superficie/, ["m23"]],
    [/superficie|\barea\b/, ["m31"]],
    [/perimetro/, ["m29", "m31"]],
    [/area de poligonos/, ["m31"]],
    // Porcentajes, decimales y fracciones (antes que las operaciones generales)
    [/porcentaj|porcentual/, ["m19"]],
    [/fraccion decimal/, ["m2", "m7"]],
    [/decimales: leer|leer y escribir (numeros )?decimales|descomponer decimales/, ["m2"]],
    [/ordenar decimales/, ["m4"]],
    [/(suma|resta) de numeros decimales|(sumas|restas) con decimales/, ["m9"]],
    [/multiplicar decimales|multiplicaciones con decimales/, ["m10", "m14"]],
    [/dividir (un )?decimal/, ["m14"]],
    [/fraccion de (una cantidad|un numero)/, ["m18"]],
    [/(suma|resta|sumar y restar) (de )?fracciones|operaciones combinadas con fracciones/, ["m15"]],
    [/divisiones y su fraccion/, ["m11", "m13", "m7"]],
    [/fraccion/, ["m7"]],
    // Geometría
    [/\bangulos?\b|esquina recta/, ["m30"]],
    [/simetria|figuras planas/, ["m29"]],
    [/linea recta/, ["m28"]],
    [/cuerpos|poliedros|desarrollos? planos?/, ["m33"]],
    [/coordenadas|traslacion|giros|orientacion/, []],
    // Números naturales
    [/leer y escribir numeros|contar y escribir numeros|decenas y unidades/, ["m1"]],
    [/descomposicion y valor de posicion/, ["m1", "m3"]],
    [/comparar|recta numerica|redondeo|aproximacion/, ["m3"]],
    [/multiplos|de 2 en 2|numeros pares/, ["m5"]],
    [/divisores|primos|divisibilidad|multiplo y divisor|verdadero o falso|propiedades|jerarquia/, []],
    // Operaciones con naturales
    [/sumas|restas/, ["m8"]],
    [/multiplicaciones|grupos iguales/, ["m12"]],
    [/divisiones|repartir/, ["m11", "m13"]],
    // Problemas
    [/problemas con dinero/, ["m21", "m27"]],
    [/problema|descartar con pistas/, ["m21"]],
  ],
};

// Nombres cortos de los contenidos del programa, para chips y tablas.
const CE_REF_CORTO = {
  l1: "Velocidad lectora (120 p/m)", l2: "Lectura expresiva", l3: "Proceso lector", l4: "Ideas principales",
  l5: "Preguntas literales, inferidas y críticas", l6: "Símbolos, carteles, planos", l7: "Uso del diccionario",
  l8: "Composición escrita (8-9 líneas)", l9: "Esquemas y resúmenes", l10: "Mensajes con TIC",
  l11: "b, v y h", l12: "Reglas de acentuación", l13: "Limpieza y presentación", l14: "Nombres, adjetivos y verbos",
  l15: "Comprensión oral", l16: "Descripción oral", l17: "Pronunciación y entonación", l18: "Explicar un texto oralmente",
  l19: "Expresar emociones",
  m1: "Naturales: leer y escribir", m2: "Decimales: leer y escribir", m3: "Naturales: comparar y ordenar",
  m4: "Decimales: comparar y ordenar", m5: "Series progresivas", m6: "Series regresivas", m7: "Fracciones: leer y representar",
  m8: "Sumas y restas (naturales)", m9: "Sumas y restas (decimales)", m10: "Multiplicar decimales",
  m11: "Dividir entre 2 cifras", m12: "Multiplicaciones (naturales)", m13: "Dividir entre 3 cifras",
  m14: "Multiplicar y dividir decimales", m15: "Operaciones con fracciones", m16: "Doble, triple y tercio",
  m17: "× y : por 10, 100, 1000", m18: "Fracción de un número", m19: "Tanto por ciento", m20: "Potencias y raíces",
  m21: "Problemas (hasta 2 operaciones)", m22: "Inventar problemas", m23: "Longitud, capacidad y masa",
  m24: "Leer el reloj", m25: "Unidades de tiempo", m26: "Operar con tiempo", m27: "Dinero",
  m28: "Paralelas y perpendiculares", m29: "Nociones geométricas y perímetro", m30: "Ángulos",
  m31: "Áreas y perímetros", m32: "Circunferencia", m33: "Cuerpos geométricos", m34: "Tablas de datos",
  m35: "Hacer gráficos", m36: "Interpretar gráficos", m37: "TIC para datos", m38: "Media aritmética",
};

// Datos de la pestaña Lengua · lectura que cuentan como evidencia.
// «controla / en proceso / falla» con los mismos cortes que usa el
// programa (120 p/m) y el registro de lectura (≤103: intervención).
const CE_EQUIV_LECTURA = [
  { ref: "l1", campo: "ppm", etq: "PPM", estado: function (v) { return v >= 120 ? 0 : v >= 104 ? 1 : 2; } },
  { ref: "l2", campo: "pro", etq: "Prosodia", estado: function (v) { return v >= 4 ? 0 : v >= 3 ? 1 : 2; } },
  { ref: "l5", campo: "com", etq: "Comprensión", estado: function (v) { return v >= 7 ? 0 : v >= 5 ? 1 : 2; } },
];
