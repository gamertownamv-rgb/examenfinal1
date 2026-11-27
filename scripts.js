/* =========================================================
   Mirada Perú — lógica del portal
   Autor: Victor Santiago Javier Moncada
   Curso: Diseño Web · Profesor: Jhonny Brown

   Bloques:
   1. Datos de las noticias
   2. Utilidades
   3. Render de tarjetas y barra lateral
   4. Filtrado por categoría y búsqueda
   5. Modal de nota completa
   6. Animación de aparición
   7. Extras de interfaz (fecha, newsletter, volver arriba)
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1. DATOS
   Arreglo de objetos: cada noticia es una ficha con id,
   categoría, título, resumen, cuerpo por párrafos e imagen.
   --------------------------------------------------------- */
const NOTICIAS = [
  {
    id: 1,
    categoria: 'economia',
    titulo: 'El PBI peruano creció 3.1% en el tercer trimestre y el MEF sostiene su proyección anual',
    resumen: 'El INEI reportó el avance del consumo privado y de la inversión. Analistas advierten que el ritmo depende de la demanda externa.',
    autor: 'Redacción Economía',
    fecha: '2026-11-26',
    imagen: 'https://ohlalima.com/wp-content/uploads/2026/02/AdobeStock_671171644_Editorial_Use_Only-1-edited-scaled.jpeg',
    alt: 'Torres de oficinas del distrito financiero de San Isidro, en Lima',
    cuerpo: [
      'La actividad económica peruana registró una variación de 3.1% en el tercer trimestre de 2026 respecto del mismo periodo del año anterior, según el informe técnico difundido por el Instituto Nacional de Estadística e Informática (INEI). El resultado estuvo impulsado por el consumo de los hogares y por la inversión privada en construcción y servicios.',
      'El Ministerio de Economía y Finanzas mantuvo su proyección de crecimiento en 3.1% para el cierre del año y descartó ajustes al Marco Macroeconómico Multianual. Desde el sector privado, la Confederación Nacional de Instituciones Empresariales Privadas señaló que la cifra es "consistente pero frágil", y pidió acelerar la ejecución de proyectos de infraestructura paralizados.',
      'Los rubros de mayor expansión fueron alojamiento y restaurantes, transporte y comercio. En contraste, la manufactura no primaria y la pesca de consumo humano directo mostraron retrocesos asociados a la estacionalidad y a la disponibilidad de recurso. Los analistas coinciden en que el desempeño del último trimestre dependerá del precio del cobre y del volumen de exportaciones no tradicionales.'
    ]
  },
  {
    id: 2,
    categoria: 'turismo',
    titulo: 'Machu Picchu se encamina a cerrar 2026 con 1.3 millones de visitantes',
    resumen: 'La ciudadela recupera niveles previos a la pandemia. La Dirección Desconcentrada de Cultura de Cusco ajusta aforos y horarios de ingreso.',
    autor: 'Redacción Turismo',
    fecha: '2026-11-26',
    imagen: 'https://cdn.mos.cms.futurecdn.net/WFJBpzs4J5x3uvbeKdnm3i-1200-80.jpg',
    alt: 'Vista panorámica de las ruinas y terrazas de Machu Picchu entre montañas',
    cuerpo: [
      'El flujo de visitantes a Machu Picchu acumula un crecimiento sostenido y proyecta cerrar el año por encima de 1.3 millones de personas, un nivel que no se registraba desde antes de la pandemia. La Dirección Desconcentrada de Cultura de Cusco confirmó que el aforo diario se mantiene en 5,600 ingresos repartidos en tres turnos.',
      'El incremento convive con una discusión abierta sobre conservación. Especialistas en patrimonio advierten que la presión sobre el camino inca y sobre el sector urbano de Aguas Calientes exige reforzar el monitoreo de humedad y de carga en las terrazas. La entidad cultural anunció la instalación de sensores adicionales en los sectores más transitados.',
      'En paralelo, operadores locales impulsan el turismo comunitario en el Valle Sagrado para redistribuir el flujo. Los gremios de agencias piden, además, ampliar la plataforma de venta anticipada de boletos y ordenar el transporte ferroviario, hoy saturado en las horas punta de la temporada alta.'
    ]
  },
  {
    id: 3,
    categoria: 'deportes',
    titulo: 'Sport Huancayo recibe a Universitario en un duelo que puede mover la tabla',
    resumen: 'El cuadro local apela a los 3,200 metros de altura. La visita reserva titulares pensando en la fecha doble.',
    autor: 'Redacción Deportes',
    fecha: '2026-11-25',
    imagen: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/5NFTXD3EVRHLFD2OWJJCOVBAZA.jpg',
    alt: 'Tribunas llenas de hinchas en un estadio peruano',
    cuerpo: [
      'Sport Huancayo y Universitario abren la jornada en el estadio IPD de Huancayo, a 3,200 metros sobre el nivel del mar. El cuadro local llega con la necesidad de sumar para no desprenderse del grupo que pelea por un cupo a torneo internacional, mientras la visita busca sostener su posición en la parte alta.',
      'El técnico huancaíno confirmó un once con mayoría de jugadores acostumbrados a la altura y apeló al desgaste del rival. En Universitario, el comando técnico decidió rotar a tres titulares habituales por acumulación de minutos, con la mira puesta en el partido de mitad de semana.',
      'La preventa de entradas se agotó en menos de 48 horas para las tribunas oriente y occidente. El árbitro designado por la Comisión Nacional de Árbitros dirigirá su tercer partido entre ambos clubes en la temporada, y el operativo policial contempla 350 efectivos en los exteriores del recinto.'
    ]
  },
  {
    id: 4,
    categoria: 'tecnologia',
    titulo: 'Perú Tech Week 2026 cierra con 40 startups y compromisos de inversión',
    resumen: 'El encuentro reunió a fondos regionales y a equipos de fintech, agrotech y logística. ProInnóvate anunció una línea de cofinanciamiento.',
    autor: 'Redacción Tecnología',
    fecha: '2026-11-25',
    imagen: 'https://src.n-ix.com/uploads/2024/03/27/f3691b3f-e5d8-4a21-98f6-d610b7651a7f.webp',
    alt: 'Equipo de desarrolladores trabajando en una oficina de tecnología',
    cuerpo: [
      'La cuarta edición de Perú Tech Week cerró en Lima con la participación de 40 startups seleccionadas en las verticales de fintech, agrotech, logística y salud digital. Durante tres días, los equipos sostuvieron rondas cerradas con fondos de capital semilla de Chile, Colombia, México y Estados Unidos.',
      'ProInnóvate anunció una línea de cofinanciamiento de hasta 140 UIT por proyecto para emprendimientos en etapa temprana, con énfasis en soluciones aplicadas a la pequeña agricultura y a la cadena logística. La entidad precisó que la convocatoria se abrirá en diciembre y tendrá ventanilla regional en Arequipa, Trujillo y Cusco.',
      'Organizadores y participantes coincidieron en que el principal cuello de botella sigue siendo el acceso a talento técnico. Varias empresas señalaron dificultades para cubrir plazas de desarrollo backend y de ciencia de datos, y plantearon convenios con institutos para formar cuadros en provincias.'
    ]
  },
  {
    id: 5,
    categoria: 'gastronomia',
    titulo: 'Mistura 2026 regresa a Lima con récord de cocineros regionales',
    resumen: 'La feria convocará a 22 regiones y más de 400 puestos. La organización espera 300 mil asistentes en el circuito de la Costa Verde.',
    autor: 'Redacción Gastronomía',
    fecha: '2026-11-24',
    imagen: 'https://es.cravingsjournal.com/wp-content/uploads/2018/08/ceviche-con-leche-de-tigre-2.jpg',
    alt: 'Plato de ceviche peruano con leche de tigre',
    cuerpo: [
      'La feria gastronómica Mistura confirmó su edición 2026 en el circuito de playas de la Costa Verde, con la participación de cocineros de 22 regiones del país. La organización informó que se acreditaron más de 400 puestos, entre cocinas regionales, huertas y panaderías artesanales.',
      'Por primera vez, el programa incluye un pabellón dedicado a la cocina amazónica con presencia de comunidades de Loreto, Ucayali y San Martín. La Sociedad Peruana de Gastronomía (Apega) explicó que la decisión busca visibilizar insumos poco difundidos y cerrar brechas de precio para los productores de la selva.',
      'El municipio de Lima coordinó un plan de transporte con rutas especiales desde cinco puntos de la ciudad. Los organizadores estiman 300 mil asistentes en los cuatro días y calculan un movimiento económico superior a los 60 millones de soles, con impacto directo en cerca de 3,000 familias.'
    ]
  },
  {
    id: 6,
    categoria: 'politica',
    titulo: 'Congreso debate la creación de la Cámara de Diputados en una sesión maratónica',
    resumen: 'La reforma constitucional plantea un Senado de 47 miembros y una Cámara de 130. Las bancadas anticipan posiciones divididas.',
    autor: 'Redacción Política',
    fecha: '2026-11-24',
    imagen: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Palacio_Legislativo_of_Peru.jpg',
    alt: 'Fachada del Palacio Legislativo del Perú, sede del Congreso en Lima',
    cuerpo: [
      'El Pleno del Congreso inició el debate del dictamen que propone restablecer el sistema bicameral, con un Senado de 47 integrantes y una Cámara de Diputados de 130. La sesión se extendió por más de nueve horas y quedó marcada por intervenciones cruzadas entre las bancadas.',
      'Los promotores de la reforma sostienen que la doble instancia mejora la calidad de las leyes y permite una representación territorial más fina. Los sectores críticos advierten un aumento del gasto parlamentario y señalan el riesgo de duplicar funciones, además de la falta de una segunda vuelta para la elección de senadores.',
      'El texto requiere 87 votos para su aprobación en primera legislatura y debería ratificarse en la siguiente. De aprobarse, la norma entraría en vigor para el proceso electoral de 2027, con la reorganización de circunscripciones a cargo del Jurado Nacional de Elecciones.'
    ]
  },
  {
    id: 7,
    categoria: 'actualidad',
    titulo: 'El Metropolitano incorpora 150 buses eléctricos a su flota',
    resumen: 'La medida cubre el 12% del servicio troncal. La estación de carga opera en Chimpu Ocllo y el sistema atiende a 700 mil usuarios diarios.',
    autor: 'Redacción Actualidad',
    fecha: '2026-11-23',
    imagen: 'https://transportesostenible.com.pe/wp-content/uploads/2025/01/Metropolitano-buses-electricos.jpg',
    alt: 'Buses del sistema Metropolitano de Lima estacionados en un patio de maniobras',
    cuerpo: [
      'El sistema Metropolitano sumó 150 buses eléctricos a su flota troncal, equivalentes al 12% de las unidades en circulación. Las unidades operan desde el patio de Chimpu Ocllo, donde se instaló una estación de carga con 45 puntos de conexión.',
      'La incorporación forma parte del plan de renovación del sistema, que atiende a cerca de 700 mil usuarios por día. Voceros de la operadora indicaron que el costo por kilómetro de los eléctricos es un 40% menor al de los buses a diésel, aunque reconocieron que la autonomía obliga a programar recargas en turnos cortos.',
      'Usuarios de la ruta troncal reportaron mejoras en el nivel de ruido dentro de las unidades, mientras los gremios de transportistas pidieron un cronograma público de renovación para no concentrar la inversión en un solo operador.'
    ]
  },
  {
    id: 8,
    categoria: 'economia',
    titulo: 'Cobre y agroexportación sostienen el empleo formal en el sur andino',
    resumen: 'El empleo formal creció 2.4% en Apurímac y Arequipa. La brecha salarial entre mina y campo sigue siendo amplia.',
    autor: 'Redacción Economía',
    fecha: '2026-11-23',
    imagen: 'https://i.natgeofe.com/n/7888b2d3-43b5-41e8-b6a6-babb6d6af7de/01perumine_16x9.jpg?w=1200',
    alt: 'Operación minera a gran altitud en los Andes peruanos',
    cuerpo: [
      'El empleo formal en Apurímac y Arequipa creció 2.4% interanual, impulsado por la actividad minera y por la campaña de agroexportación de palta y arándano. Las cifras provienen del registro de planillas y contrastan con el estancamiento del empleo formal en el resto de la macrorregión sur.',
      'El canon minero sostiene buena parte de la inversión pública distrital, aunque los gobiernos locales reportan retrasos en la ejecución. Consultores advierten que la dependencia de dos actividades concentra el riesgo: una caída del precio del cobre impactaría de inmediato en los puestos de trabajo indirectos.',
      'La brecha salarial entre el sector extractivo y la agricultura se mantiene amplia, con remuneraciones que en mina superan en más del doble a las del campo. Organizaciones de productores piden asistencia técnica y acceso a crédito para elevar la productividad sin depender del empleo minero.'
    ]
  },
  {
    id: 9,
    categoria: 'turismo',
    titulo: 'Amplían frecuencias de tren a Machu Picchu para la temporada alta',
    resumen: 'Los operadores suman seis salidas diarias desde Ollantaytambo. La venta anticipada se abre con control nominal por boleto.',
    autor: 'Redacción Turismo',
    fecha: '2026-11-22',
    imagen: 'https://www.boletomachupicchu.com/gutblt/wp-content/uploads/2024/12/turistas-estacion-tren-ollantaytambo-full.jpg',
    alt: 'Turistas esperando el tren en la estación de Ollantaytambo, camino a Machu Picchu',
    cuerpo: [
      'Los concesionarios ferroviarios que cubren la ruta a Machu Picchu añadieron seis frecuencias diarias desde Ollantaytambo para la temporada alta. La medida busca absorber la demanda acumulada y reducir la reventa informal de boletos.',
      'La venta anticipada se abrirá con control nominal: cada boleto quedará asociado al documento del pasajero y solo podrá transferirse hasta 48 horas antes del viaje. La autoridad de transporte precisó que el aforo de la vía férrea se mantiene sin cambios.',
      'Guías de turismo valoraron la ampliación, aunque señalaron que el tramo Ollantaytambo–Aguas Calientes opera al límite de su capacidad. Recomendaron a los visitantes comprar con al menos tres semanas de anticipación y confirmar el horario de ingreso a la ciudadela.'
    ]
  },
  {
    id: 10,
    categoria: 'actualidad',
    titulo: 'Comunidades shipibo refuerzan la vigilancia de sus territorios en Ucayali',
    resumen: 'Catorce comunidades incorporaron drones y alertas satelitales. El monitoreo detectó focos de tala en la cuenca del río Callería.',
    autor: 'Redacción Actualidad',
    fecha: '2026-11-22',
    imagen: 'https://images.squarespace-cdn.com/content/v1/55f702a4e4b0794fbe24736b/1589222711343-UKQAEO1SS44288TBL2YT/Amazon+Rainforest+-+Meandering+River.jpg',
    alt: 'Río serpenteante en la selva amazónica peruana',
    cuerpo: [
      'Catorce comunidades shipibo de la región Ucayali pusieron en marcha un sistema comunitario de vigilancia territorial con drones de alcance medio y alertas satelitales de pérdida de cobertura forestal. El monitoreo se coordina desde tres casetas equipadas con paneles solares.',
      'En las primeras semanas de operación, las brigadas detectaron focos de tala en la cuenca del río Callería y reportaron los puntos a la autoridad forestal regional. Los dirigentes precisaron que los registros incluyen coordenadas y fotografías georreferenciadas para sustentar las denuncias.',
      'El modelo se apoya en jóvenes de las propias comunidades capacitados en pilotaje y lectura de imágenes. Las organizaciones indígenas piden que la fiscalía ambiental acelere la evaluación de los casos y que se reconozca el costo operativo del monitoreo en el presupuesto regional.'
    ]
  },
  {
    id: 11,
    categoria: 'deportes',
    titulo: 'Perú arranca la Copa Panamericana de Vóley con triunfo en sets corridos',
    resumen: 'La selección se impuso 3-0 en su debut y jugará la segunda fecha el jueves. El equipo alternó a juveniles en el tercer set.',
    autor: 'Redacción Deportes',
    fecha: '2026-11-21',
    imagen: 'https://f.rpp-noticias.io/2026/07/31/263126_1892359.jpg?width=1020&quality=80',
    alt: 'Jugadoras de la selección peruana de vóley celebrando un punto',
    cuerpo: [
      'La selección peruana de vóley debutó en la Copa Panamericana con una victoria en sets corridos, con parciales de 25-19, 25-17 y 25-21. El equipo dominó el bloqueo y sostuvo una recepción estable durante los dos primeros sets.',
      'En el tercer parcial, el comando técnico dio minutos a dos juveniles que ingresaron desde el banco y cerraron el partido con tres puntos consecutivos. La entrenadora destacó el rendimiento del grupo y adelantó que la rotación se mantendrá según el desgaste físico.',
      'Perú jugará la segunda fecha el jueves ante un rival de mayor exigencia física. El torneo reparte cupos al premundial y se disputa con formato de todos contra todos en grupos de cuatro equipos.'
    ]
  }
];

/* ---------------------------------------------------------
   2. UTILIDADES Y ESTADO
   --------------------------------------------------------- */
const grilla = document.getElementById('grillaNoticias');
const listaCategorias = document.getElementById('listaCategorias');
const listaLeidas = document.getElementById('listaLeidas');
const tituloSeccion = document.getElementById('tituloSeccion');
const contadorNotas = document.getElementById('contadorNotas');
const estadoVacio = document.getElementById('estadoVacio');
const formBusqueda = document.getElementById('formBusqueda');
const campoBusqueda = document.getElementById('campoBusqueda');
const btnLimpiarBusqueda = document.getElementById('btnLimpiarBusqueda');
const btnVolverPortada = document.getElementById('btnVolverPortada');
const modalElemento = document.getElementById('modalNoticia');
const modalBootstrap = new bootstrap.Modal(modalElemento);

let categoriaActual = 'portada';
let terminoBusqueda = '';

/** Devuelve el nombre visible de una categoría a partir de su clave. */
function nombreCategoria(clave) {
  const nombres = {
    portada: 'Portada',
    turismo: 'Turismo',
    economia: 'Economía',
    deportes: 'Deportes',
    tecnologia: 'Tecnología',
    gastronomia: 'Gastronomía',
    politica: 'Política',
    actualidad: 'Actualidad'
  };
  return nombres[clave] || clave;
}

/** Formatea una fecha ISO como "26 nov 2026". */
function formatearFecha(iso) {
  const fecha = new Date(iso + 'T12:00:00');
  return fecha.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });
}

/** Quita acentos y pasa a minúsculas para comparar texto. */
function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/* ---------------------------------------------------------
   3. RENDER
   --------------------------------------------------------- */

/** Crea el HTML de una tarjeta de noticia. */
function tarjetaHTML(noticia) {
  return `
    <div class="col-sm-6">
      <article class="nota revelar" data-categoria="${noticia.categoria}">
        <div class="nota__media">
          <img src="${noticia.imagen}" alt="${noticia.alt}" loading="lazy" />
          <span class="etiqueta">${nombreCategoria(noticia.categoria)}</span>
        </div>
        <div class="nota__cuerpo">
          <p class="nota__meta">${formatearFecha(noticia.fecha)} · ${noticia.autor}</p>
          <h3 class="nota__titulo">
            <a href="#contenido" data-abrir="${noticia.id}">${noticia.titulo}</a>
          </h3>
          <p class="nota__resumen">${noticia.resumen}</p>
          <div class="nota__pie">
            <button class="btn" data-abrir="${noticia.id}">
              Leer más <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

/** Pinta las tarjetas que cumplen el filtro actual. */
function renderNoticias(lista) {
  grilla.innerHTML = lista.map(tarjetaHTML).join('');

  // Contador y estado vacío
  const total = lista.length;
  contadorNotas.textContent = total === 1 ? '1 nota' : `${total} notas`;
  estadoVacio.hidden = total > 0;
  grilla.hidden = total === 0;

  // Animación de aparición escalonada
  observarTarjetas();
}

/** Pinta la lista de "Lo más leído" en orden aleatorio estable. */
function renderLeidas() {
  const seleccion = [...NOTICIAS].sort((a, b) => b.id - a.id).slice(0, 5);
  listaLeidas.innerHTML = seleccion
    .map(n => `<li><button data-abrir="${n.id}">${n.titulo}</button></li>`)
    .join('');
}

/** Actualiza los contadores de cada categoría de la barra lateral. */
function renderContadores() {
  document.querySelectorAll('[data-num]').forEach(el => {
    const clave = el.dataset.num;
    el.textContent = clave === 'portada' ? NOTICIAS.length : NOTICIAS.filter(n => n.categoria === clave).length;
  });
}

/* ---------------------------------------------------------
   4. FILTRADO Y BÚSQUEDA
   --------------------------------------------------------- */

/** Aplica categoría + término de búsqueda y vuelve a pintar. */
function aplicarFiltros() {
  const termino = normalizar(terminoBusqueda.trim());

  const resultado = NOTICIAS.filter(noticia => {
    const coincideCategoria = categoriaActual === 'portada' || noticia.categoria === categoriaActual;
    const coincideTexto = termino === '' ||
      normalizar(noticia.titulo).includes(termino) ||
      normalizar(noticia.resumen).includes(termino);
    return coincideCategoria && coincideTexto;
  });

  tituloSeccion.textContent = termino
    ? `Resultados para "${terminoBusqueda.trim()}"`
    : (categoriaActual === 'portada' ? 'Última hora' : nombreCategoria(categoriaActual));

  renderNoticias(resultado);
  marcarActivos();
}

/** Resalta la categoría activa en el menú y en la barra lateral. */
function marcarActivos() {
  document.querySelectorAll('[data-categoria]').forEach(el => {
    const esBoton = el.classList.contains('cat') || el.classList.contains('nav-link');
    if (!esBoton) return;
    el.classList.toggle('activo', el.dataset.categoria === categoriaActual);
  });
}

/** Cambia de categoría y desplaza la vista a la grilla. */
function cambiarCategoria(clave) {
  categoriaActual = clave;
  aplicarFiltros();
  document.getElementById('contenido').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Clic en enlaces del menú, lista lateral y logo
document.addEventListener('click', evento => {
  const disparador = evento.target.closest('[data-categoria]');
  if (disparador) {
    evento.preventDefault();
    cambiarCategoria(disparador.dataset.categoria);
    // Cierra el menú móvil si está abierto
    const menu = document.getElementById('menuPrincipal');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  }
});

// Envío del buscador
formBusqueda.addEventListener('submit', evento => {
  evento.preventDefault();
  terminoBusqueda = campoBusqueda.value;
  btnLimpiarBusqueda.hidden = terminoBusqueda.trim() === '';
  aplicarFiltros();
});

// Limpiar búsqueda
btnLimpiarBusqueda.addEventListener('click', () => {
  campoBusqueda.value = '';
  terminoBusqueda = '';
  btnLimpiarBusqueda.hidden = true;
  aplicarFiltros();
});

// Botón del estado vacío
btnVolverPortada.addEventListener('click', () => {
  campoBusqueda.value = '';
  terminoBusqueda = '';
  btnLimpiarBusqueda.hidden = true;
  cambiarCategoria('portada');
});

/* ---------------------------------------------------------
   5. MODAL DE NOTA COMPLETA
   --------------------------------------------------------- */

/** Abre el modal con el contenido íntegro de la noticia. */
function abrirNoticia(id) {
  const noticia = NOTICIAS.find(n => n.id === Number(id));
  if (!noticia) return;

  document.getElementById('modalCategoria').textContent = nombreCategoria(noticia.categoria);
  document.getElementById('modalTitulo').textContent = noticia.titulo;
  document.getElementById('modalMeta').textContent = `${formatearFecha(noticia.fecha)} · ${noticia.autor}`;

  const imagen = document.getElementById('modalImagen');
  imagen.src = noticia.imagen;
  imagen.alt = noticia.alt;

  document.getElementById('modalCuerpo').innerHTML =
    noticia.cuerpo.map(parrafo => `<p>${parrafo}</p>`).join('');

  modalBootstrap.show();
}

// Delegación de clics para cualquier botón o enlace con data-abrir
document.addEventListener('click', evento => {
  const disparador = evento.target.closest('[data-abrir]');
  if (disparador) {
    evento.preventDefault();
    abrirNoticia(disparador.dataset.abrir);
  }
});

/* ---------------------------------------------------------
   6. ANIMACIÓN DE APARICIÓN AL HACER SCROLL
   --------------------------------------------------------- */
let observador = null;

function observarTarjetas() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.revelar').forEach(el => el.classList.add('visible'));
    return;
  }

  if (!observador) {
    observador = new IntersectionObserver(entradas => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.15 });
  }

  document.querySelectorAll('.revelar').forEach(el => observador.observe(el));
}

/* ---------------------------------------------------------
   7. EXTRAS DE INTERFAZ
   --------------------------------------------------------- */

// Fecha de la barra superior
document.getElementById('fechaHoy').textContent = new Date().toLocaleDateString('es-PE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

// Newsletter (validación simple, sin backend)
document.getElementById('formNewsletter').addEventListener('submit', evento => {
  evento.preventDefault();
  const correo = document.getElementById('correoNewsletter');
  const aviso = document.getElementById('avisoNewsletter');

  if (!correo.checkValidity()) {
    aviso.textContent = 'Ingresa un correo válido.';
    return;
  }
  aviso.textContent = `Listo, enviaremos el resumen a ${correo.value}.`;
  correo.value = '';
});

// Volver arriba
document.getElementById('btnArriba').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Marca la etiqueta del carrusel con el pulso
document.querySelector('.bloque-carrusel .etiqueta')?.classList.add('etiqueta--nueva');

/* ---------------------------------------------------------
   ARRANQUE
   --------------------------------------------------------- */
renderLeidas();
renderContadores();
aplicarFiltros();