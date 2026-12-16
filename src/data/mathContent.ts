export type CourseOption =
  | '1.º ESO'
  | '2.º ESO'
  | '3.º ESO'
  | '4.º ESO'
  | '1.º Bachillerato'
  | '2.º Bachillerato'
  | 'Otro / Consulta';

export type HelpTypeOption =
  | 'Refuerzo escolar'
  | 'Recuperar una evaluación'
  | 'Mejorar calificaciones'
  | 'Preparar exámenes'
  | 'Preparación de acceso a la universidad'
  | 'Otra consulta';

export interface ServiceStage {
  id: 'eso' | 'bachillerato';
  title: string;
  shortLabel: string;
  description: string;
  courses: CourseOption[];
  topics: string[];
  formulaPreview: string;
}

export const SERVICE_STAGES: ServiceStage[] = [
  {
    id: 'eso',
    title: 'Matemáticas ESO',
    shortLabel: 'Educación Secundaria Obligatoria',
    description:
      'Construimos una base sólida en cálculo, razonamiento lógico y resolución de problemas para superar cada evaluación con confianza.',
    courses: ['1.º ESO', '2.º ESO', '3.º ESO', '4.º ESO'],
    topics: [
      'Aritmética y operaciones',
      'Fracciones y proporcionalidad',
      'Álgebra y ecuaciones',
      'Sistemas de ecuaciones',
      'Funciones',
      'Geometría',
      'Estadística y probabilidad',
    ],
    formulaPreview: 'ax² + bx + c = 0  →  x = (−b ± √(b² − 4ac)) / 2a',
  },
  {
    id: 'bachillerato',
    title: 'Matemáticas Bachillerato',
    shortLabel: 'Bachillerato Científico y Ciencias Sociales',
    description:
      'Dominio riguroso del análisis matemático, álgebra lineal y geometría con enfoque práctico en exámenes y pruebas de acceso universitario.',
    courses: ['1.º Bachillerato', '2.º Bachillerato'],
    topics: [
      'Álgebra',
      'Trigonometría',
      'Funciones y límites',
      'Derivadas y aplicaciones',
      'Integrales',
      'Geometría analítica',
      'Probabilidad y estadística',
      'Preparación de pruebas de acceso a la universidad en los contenidos correspondientes',
    ],
    formulaPreview: 'f′(x) = lim (h → 0) [f(x + h) − f(x)] / h',
  },
];

export interface GoalCardItem {
  id: string;
  title: string;
  description: string;
  helpOption: HelpTypeOption;
}

export const GOAL_ITEMS: GoalCardItem[] = [
  {
    id: 'refuerzo',
    title: 'Refuerzo escolar',
    description:
      'Comprender los contenidos diarios de clase, resolver dudas al instante y consolidar las bases matemáticas.',
    helpOption: 'Refuerzo escolar',
  },
  {
    id: 'recuperacion',
    title: 'Recuperación de evaluaciones',
    description:
      'Organizar un plan de trabajo específico para preparar exámenes de recuperación y superar asignaturas pendientes.',
    helpOption: 'Recuperar una evaluación',
  },
  {
    id: 'mejora',
    title: 'Mejora de calificaciones',
    description:
      'Afianzar la técnica de resolución, evitar errores frecuentes y afrontar cada prueba escrita con seguridad.',
    helpOption: 'Mejorar calificaciones',
  },
  {
    id: 'examenes',
    title: 'Preparación de exámenes',
    description:
      'Practicar ejercicios reales, dominar los procedimientos paso a paso y aprender a estructurar la respuesta en problemas complejos.',
    helpOption: 'Preparar exámenes',
  },
];

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01.',
    title: 'Evaluamos tu nivel y detectamos las dificultades',
    description:
      'Analizamos qué conceptos previos están claros y dónde se producen los bloqueos para trazar un plan realista desde el primer día.',
  },
  {
    number: '02.',
    title: 'Explicamos los contenidos de forma clara y estructurada',
    description:
      'Traducimos la teoría abstracta a ideas comprensibles, conectando cada concepto con su utilidad práctica.',
  },
  {
    number: '03.',
    title: 'Trabajamos ejemplos prácticos paso a paso',
    description:
      'Resolvemos ejercicios modelo en la pizarra digital justificando cada paso del procedimiento sin dar saltos lógicos.',
  },
  {
    number: '04.',
    title: 'Practicamos ejercicios de dificultad progresiva',
    description:
      'El alumno resuelve activamente problemas graduados desde el nivel base hasta ejercicios tipo examen.',
  },
  {
    number: '05.',
    title: 'Corregimos errores y reforzamos los puntos débiles',
    description:
      'Revisamos los fallos de cálculo o planteamiento en el momento para transformarlos en aprendizaje duradero.',
  },
  {
    number: '06.',
    title: 'Realizamos seguimiento de la evolución del alumno',
    description:
      'Adaptamos el ritmo de las sesiones al calendario escolar del estudiante y mantenemos informadas a las familias.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  '13 años de experiencia docente impartiendo clases de Matemáticas.',
  'Formación universitaria en Ingeniería Mecánica, con sólido dominio técnico.',
  'Máster de Formación del Profesorado, especialidad Matemáticas.',
  'Atención 100 % individualizada y adaptada al ritmo de aprendizaje.',
  'Flexibilidad horaria para compatibilizar con institutos y extraescolares.',
  'Clases online desde cualquier lugar, con máxima comodidad y puntualidad.',
  'Seguimiento personalizado antes de cada examen y evaluación.',
  'Material adaptado exactamente a los contenidos y nivel del centro educativo.',
];

export const ONLINE_ADVANTAGES = [
  {
    title: 'Sin desplazamientos',
    description: 'Aprovecha cada minuto de la tarde sin perder tiempo en trayectos ni esperas.',
  },
  {
    title: 'Desde casa y con total comodidad',
    description: 'Un entorno tranquilo y familiar ayuda al estudiante a concentrarse mejor.',
  },
  {
    title: 'Pizarra digital interactiva',
    description: 'Escribimos fórmulas, gráficas y desarrollos en tiempo real como en una pizarra real.',
  },
  {
    title: 'Explicaciones en directo',
    description: 'Interacción constante cara a cara para preguntar cualquier duda al instante.',
  },
  {
    title: 'Material digital',
    description: 'Apuntes, resúmenes de fórmulas y ejercicios resueltos disponibles después de la clase.',
  },
  {
    title: 'Flexibilidad horaria',
    description: 'Organizamos las sesiones según la disponibilidad del alumno y las fechas de examen.',
  },
];

export const COURSE_OPTIONS: CourseOption[] = [
  '1.º ESO',
  '2.º ESO',
  '3.º ESO',
  '4.º ESO',
  '1.º Bachillerato',
  '2.º Bachillerato',
  'Otro / Consulta',
];

export const HELP_TYPE_OPTIONS: HelpTypeOption[] = [
  'Refuerzo escolar',
  'Recuperar una evaluación',
  'Mejorar calificaciones',
  'Preparar exámenes',
  'Preparación de acceso a la universidad',
  'Otra consulta',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Las clases son presenciales?',
    answer:
      'No, todas nuestras clases son 100 % online en directo. Trabajamos por videollamada con pizarra digital compartida y material en PDF, lo que permite una interacción directa entre profesor y alumno sin desplazamientos.',
  },
  {
    question: '¿Qué cursos impartís?',
    answer:
      'Impartimos clases particulares de Matemáticas para todos los cursos de ESO (1.º, 2.º, 3.º y 4.º) y Bachillerato (1.º y 2.º), incluyendo la preparación de los contenidos correspondientes para las pruebas de acceso a la universidad.',
  },
  {
    question: '¿Cómo funciona la primera clase gratuita?',
    answer:
      'Es una sesión inicial completamente gratuita y sin compromiso. En ella conocemos al estudiante, valoramos su nivel actual, identificamos las dificultades concretas en la asignatura y te explicamos nuestro plan de trabajo.',
  },
  {
    question: '¿Necesito instalar algún programa?',
    answer:
      'No necesitas instalar programas complejos. Solo hace falta un ordenador o tablet con conexión estable a internet, navegador actualizado y micrófono. Si el alumno dispone de tableta gráfica o lápiz táctil es un plus, aunque no es imprescindible.',
  },
  {
    question: '¿Puedo recibir clases durante las vacaciones?',
    answer:
      'Sí. Ofrecemos clases tanto durante el curso escolar como en periodos vacacionales (Navidad, Semana Santa y verano) para preparar recuperaciones, repasar el curso terminado o adelantar contenidos del siguiente.',
  },
  {
    question: '¿Cómo se realiza el seguimiento del alumno?',
    answer:
      'Trabajamos sobre el temario y los ejercicios propios del centro educativo del estudiante. Revisamos su evolución clase a clase, detectamos errores recurrentes antes de los exámenes y mantenemos comunicación directa con las familias.',
  },
  {
    question: '¿Cómo puedo contratar las clases?',
    answer:
      'El primer paso es rellenar el formulario de contacto o escribirnos para reservar tu primera clase gratuita. Tras la sesión de prueba, acordamos el horario y la frecuencia semanal que mejor se adapte a vuestras necesidades.',
  },
];
