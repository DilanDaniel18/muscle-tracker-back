import { DataSource } from 'typeorm';
import {
  ExerciseEquipment,
  ExerciseMetricType,
  ExerciseMovementCategory,
  MuscleGroup,
} from './exercise.entity.js';

interface SeedExercise {
  id: string;
  name: string;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: ExerciseEquipment;
  metricType: ExerciseMetricType;
  category: ExerciseMovementCategory;
  instructions: string;
}

export const DEFAULT_EXERCISES: SeedExercise[] = [
  // PECHO
  {
    id: 'ex-press-banca-barra',
    name: 'Press de banca con barra',
    primaryMuscle: 'pecho',
    secondaryMuscles: ['triceps', 'hombros'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Retrae las escápulas, baja la barra de forma controlada hasta la línea media del pecho y empuja sin bloquear de golpe los codos.',
  },
  {
    id: 'ex-press-banca-mancuernas',
    name: 'Press de banca con mancuernas',
    primaryMuscle: 'pecho',
    secondaryMuscles: ['triceps', 'hombros'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Desciende las mancuernas con codos a ~45° del torso hasta sentir estiramiento en el pectoral y sube en un arco suave.',
  },
  {
    id: 'ex-press-inclinado-mancuernas',
    name: 'Press inclinado con mancuernas',
    primaryMuscle: 'pecho',
    secondaryMuscles: ['hombros', 'triceps'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Con el banco a 30°, empuja hacia arriba enfocando la tensión en la porción clavicular (superior) del pecho.',
  },
  {
    id: 'ex-aperturas-polea',
    name: 'Cruces en polea',
    primaryMuscle: 'pecho',
    secondaryMuscles: ['hombros'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Mantén una ligera flexión en los codos y junta las manos frente al pecho apretando un segundo en la contracción.',
  },
  {
    id: 'ex-fondos-pecho',
    name: 'Fondos en paralelas',
    primaryMuscle: 'pecho',
    secondaryMuscles: ['triceps', 'hombros'],
    equipment: 'bodyweight',
    metricType: 'bodyweight_reps',
    category: 'push',
    instructions:
      'Inclina ligeramente el torso hacia adelante para priorizar el pecho, baja controlado hasta 90° y empuja hacia arriba.',
  },
  {
    id: 'ex-flexiones',
    name: 'Flexiones de pecho',
    primaryMuscle: 'pecho',
    secondaryMuscles: ['triceps', 'hombros', 'abdomen'],
    equipment: 'bodyweight',
    metricType: 'bodyweight_reps',
    category: 'push',
    instructions:
      'Conserva el cuerpo alineado con glúteos y abdomen activos, baja el pecho cerca del suelo y extiende con control.',
  },
  {
    id: 'ex-press-pecho-maquina',
    name: 'Press de pecho en máquina',
    primaryMuscle: 'pecho',
    secondaryMuscles: ['triceps', 'hombros'],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Ajusta el asiento a la altura media del pecho, apoya bien la espalda y empuja manteniendo tensión constante.',
  },

  // DORSALES
  {
    id: 'ex-dominadas',
    name: 'Dominadas pronas',
    primaryMuscle: 'dorsales',
    secondaryMuscles: ['biceps', 'trapecio', 'antebrazos'],
    equipment: 'bodyweight',
    metricType: 'bodyweight_reps',
    category: 'pull',
    instructions:
      'Cuelga con el agarre algo más ancho que los hombros y lleva el pecho hacia la barra bajando escápulas al iniciar el tirón.',
  },
  {
    id: 'ex-jalon-pecho',
    name: 'Jalón al pecho en polea',
    primaryMuscle: 'dorsales',
    secondaryMuscles: ['biceps', 'trapecio', 'antebrazos'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Tira de la barra hacia la parte superior del pecho llevando los codos hacia abajo y atrás sin balancear la espalda.',
  },
  {
    id: 'ex-remo-barra',
    name: 'Remo con barra',
    primaryMuscle: 'dorsales',
    secondaryMuscles: ['trapecio', 'biceps', 'lumbares', 'antebrazos'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Inclina el torso a ~45° con la espalda neutra y lleva la barra hacia la cadera apretando la espalda alta.',
  },
  {
    id: 'ex-remo-mancuerna',
    name: 'Remo unilateral con mancuerna',
    primaryMuscle: 'dorsales',
    secondaryMuscles: ['biceps', 'trapecio', 'antebrazos'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Apoya una mano en el banco, tira de la mancuerna hacia la cadera en arco y evita rotar el tronco.',
  },
  {
    id: 'ex-remo-polea-baja',
    name: 'Remo sentado en polea baja',
    primaryMuscle: 'dorsales',
    secondaryMuscles: ['trapecio', 'biceps', 'lumbares'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Mantén el pecho erguido, lleva el agarre al abdomen bajo y junta las escápulas al final del recorrido.',
  },
  {
    id: 'ex-pullover-polea',
    name: 'Pullover con brazos rectos en polea',
    primaryMuscle: 'dorsales',
    secondaryMuscles: ['triceps', 'abdomen'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Con codos casi extendidos, empuja la cuerda hacia los muslos aislando la extensión de hombro en los dorsales.',
  },

  // HOMBROS
  {
    id: 'ex-press-militar-barra',
    name: 'Press militar con barra',
    primaryMuscle: 'hombros',
    secondaryMuscles: ['triceps', 'trapecio', 'abdomen'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'De pie con glúteos y abdomen firmes, empuja la barra en línea recta sobre la cabeza sin hiperextender la zona lumbar.',
  },
  {
    id: 'ex-press-hombros-mancuernas',
    name: 'Press de hombros con mancuernas',
    primaryMuscle: 'hombros',
    secondaryMuscles: ['triceps', 'trapecio'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Sentado con respaldo firme, sube las mancuernas desde la altura de las orejas manteniendo las muñecas neutras.',
  },
  {
    id: 'ex-elevaciones-laterales',
    name: 'Elevaciones laterales con mancuernas',
    primaryMuscle: 'hombros',
    secondaryMuscles: ['trapecio'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Eleva los brazos ligeramente por delante del plano escapular hasta la altura de los hombros sin usar impulso.',
  },
  {
    id: 'ex-elevaciones-laterales-polea',
    name: 'Elevaciones laterales en polea',
    primaryMuscle: 'hombros',
    secondaryMuscles: ['trapecio'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Con la polea baja cruzada, abduce el brazo con tensión constante durante todo el rango de movimiento.',
  },
  {
    id: 'ex-face-pull',
    name: 'Face pull en polea',
    primaryMuscle: 'hombros',
    secondaryMuscles: ['trapecio', 'dorsales'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Tira de la cuerda hacia la frente separando las manos y rotando externamente los hombros.',
  },

  // TRAPECIO
  {
    id: 'ex-encogimientos-mancuernas',
    name: 'Encogimientos con mancuernas',
    primaryMuscle: 'trapecio',
    secondaryMuscles: ['antebrazos'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Eleva los hombros recto hacia las orejas, pausa un segundo arriba y baja controlado sin girar los hombros.',
  },
  {
    id: 'ex-encogimientos-barra',
    name: 'Encogimientos con barra',
    primaryMuscle: 'trapecio',
    secondaryMuscles: ['antebrazos'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Mantén los brazos estirados y realiza un encogimiento vertical limpio enfocando el trapecio superior.',
  },
  {
    id: 'ex-remo-alto-polea',
    name: 'Remo al mentón en polea',
    primaryMuscle: 'trapecio',
    secondaryMuscles: ['hombros', 'biceps'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Guía el tirón con los codos hasta la altura del pecho alto evitando molestias en la articulación del hombro.',
  },

  // BÍCEPS
  {
    id: 'ex-curl-barra',
    name: 'Curl de bíceps con barra',
    primaryMuscle: 'biceps',
    secondaryMuscles: ['antebrazos'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Mantén los codos pegados a los costados, flexiona sin balancear la cadera y controla la bajada.',
  },
  {
    id: 'ex-curl-mancuernas',
    name: 'Curl alterno con mancuernas',
    primaryMuscle: 'biceps',
    secondaryMuscles: ['antebrazos'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Supina la muñeca mientras subes la mancuerna y desciende hasta extender completamente el brazo.',
  },
  {
    id: 'ex-curl-martillo',
    name: 'Curl martillo',
    primaryMuscle: 'biceps',
    secondaryMuscles: ['antebrazos'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Realiza el curl con agarre neutro (palmas enfrentadas) para trabajar también el braquial y el antebrazo.',
  },
  {
    id: 'ex-curl-inclinado',
    name: 'Curl inclinado con mancuernas',
    primaryMuscle: 'biceps',
    secondaryMuscles: ['antebrazos'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Sentado en banco a 45°–60°, deja los brazos detrás del torso para estirar la cabeza larga del bíceps.',
  },
  {
    id: 'ex-curl-polea',
    name: 'Curl en polea baja',
    primaryMuscle: 'biceps',
    secondaryMuscles: ['antebrazos'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Aprovecha la tensión continua de la polea desde el inicio hasta la máxima flexión del codo.',
  },

  // TRÍCEPS
  {
    id: 'ex-extension-triceps-polea',
    name: 'Extensión de tríceps en polea con cuerda',
    primaryMuscle: 'triceps',
    secondaryMuscles: ['antebrazos'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Fija los codos cerca del cuerpo, extiende completamente y abre ligeramente la cuerda al final.',
  },
  {
    id: 'ex-press-frances',
    name: 'Press francés con barra',
    primaryMuscle: 'triceps',
    secondaryMuscles: ['antebrazos'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Baja la barra de forma controlada hacia la frente o detrás de la cabeza manteniendo los brazos estables.',
  },
  {
    id: 'ex-extension-sobre-cabeza',
    name: 'Extensión de tríceps sobre la cabeza',
    primaryMuscle: 'triceps',
    secondaryMuscles: ['hombros'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'push',
    instructions:
      'Estira la cabeza larga del tríceps dejando bajar la carga detrás de la nuca antes de extender.',
  },
  {
    id: 'ex-fondos-banco',
    name: 'Fondos en banco para tríceps',
    primaryMuscle: 'triceps',
    secondaryMuscles: ['pecho', 'hombros'],
    equipment: 'bodyweight',
    metricType: 'bodyweight_reps',
    category: 'push',
    instructions:
      'Mantén el torso vertical y cercano al banco para concentrar la carga en los tríceps.',
  },

  // ANTEBRAZOS
  {
    id: 'ex-curl-muneca-barra',
    name: 'Curl de muñeca con barra',
    primaryMuscle: 'antebrazos',
    secondaryMuscles: ['biceps'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Apoya los antebrazos sobre los muslos o un banco y flexiona únicamente las muñecas con recorrido amplio.',
  },
  {
    id: 'ex-paseo-granjero',
    name: 'Paseo del granjero',
    primaryMuscle: 'antebrazos',
    secondaryMuscles: ['trapecio', 'abdomen', 'oblicuos'],
    equipment: 'dumbbell',
    metricType: 'duration',
    category: 'core',
    instructions:
      'Camina erguido sosteniendo cargas pesadas a los costados con hombros atrás y abdomen firme.',
  },

  // CUÁDRICEPS
  {
    id: 'ex-sentadilla-barra',
    name: 'Sentadilla trasera con barra',
    primaryMuscle: 'cuadriceps',
    secondaryMuscles: ['gluteos', 'isquios', 'lumbares', 'abdomen'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Inhala y activa el core antes de bajar, mantén rodillas alineadas con la punta del pie y sube empujando el suelo.',
  },
  {
    id: 'ex-prensa-piernas',
    name: 'Prensa de piernas 45°',
    primaryMuscle: 'cuadriceps',
    secondaryMuscles: ['gluteos', 'isquios'],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Coloca los pies al ancho de los hombros, desciende sin despegar la pelvis del respaldo y no bloquees rodillas arriba.',
  },
  {
    id: 'ex-sentadilla-bulgara',
    name: 'Sentadilla búlgara',
    primaryMuscle: 'cuadriceps',
    secondaryMuscles: ['gluteos', 'isquios', 'abdomen'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Con el pie trasero elevado en un banco, desciende verticalmente manteniendo estabilidad en la cadera.',
  },
  {
    id: 'ex-extension-cuadriceps',
    name: 'Extensión de cuádriceps en máquina',
    primaryMuscle: 'cuadriceps',
    secondaryMuscles: [],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Alinea el eje de la máquina con las rodillas, extiende por completo haciendo una breve pausa y baja lento.',
  },
  {
    id: 'ex-zancadas-mancuernas',
    name: 'Zancadas con mancuernas',
    primaryMuscle: 'cuadriceps',
    secondaryMuscles: ['gluteos', 'isquios', 'gemelos'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Da un paso amplio al frente, baja la rodilla trasera hacia el suelo y empuja con la pierna delantera.',
  },
  {
    id: 'ex-sentadilla-goblet',
    name: 'Sentadilla goblet',
    primaryMuscle: 'cuadriceps',
    secondaryMuscles: ['gluteos', 'abdomen'],
    equipment: 'kettlebell',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Sostén la pesa junto al pecho con codos hacia abajo y desciende manteniendo el torso erguido.',
  },

  // ISQUIOTIBIALES
  {
    id: 'ex-peso-muerto-rumano',
    name: 'Peso muerto rumano con barra',
    primaryMuscle: 'isquios',
    secondaryMuscles: ['gluteos', 'lumbares', 'antebrazos'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Lleva la cadera hacia atrás manteniendo la barra pegada a las piernas y la espalda completamente neutra.',
  },
  {
    id: 'ex-curl-femoral-tumbado',
    name: 'Curl femoral tumbado',
    primaryMuscle: 'isquios',
    secondaryMuscles: ['gemelos'],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Flexiona las rodillas acercando los talones a los glúteos sin levantar la cadera de la colchoneta.',
  },
  {
    id: 'ex-curl-femoral-sentado',
    name: 'Curl femoral sentado',
    primaryMuscle: 'isquios',
    secondaryMuscles: ['gemelos'],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Ajusta la almohadilla sobre los muslos y realiza una flexión controlada aprovechando el estiramiento inicial.',
  },
  {
    id: 'ex-peso-muerto-mancuernas',
    name: 'Peso muerto rumano con mancuernas',
    primaryMuscle: 'isquios',
    secondaryMuscles: ['gluteos', 'lumbares'],
    equipment: 'dumbbell',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Desliza las mancuernas frente a los muslos hasta sentir tensión en isquios y regresa contrayendo glúteos.',
  },

  // GLÚTEOS
  {
    id: 'ex-hip-thrust-barra',
    name: 'Hip thrust con barra',
    primaryMuscle: 'gluteos',
    secondaryMuscles: ['isquios', 'cuadriceps', 'abdomen'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Apoya la parte baja de las escápulas en el banco, empuja con los talones y contrae glúteos 1 segundo arriba.',
  },
  {
    id: 'ex-patada-gluteo-polea',
    name: 'Patada de glúteo en polea',
    primaryMuscle: 'gluteos',
    secondaryMuscles: ['isquios'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Lleva la pierna hacia atrás evitando arquear la zona lumbar y controla la fase de regreso.',
  },
  {
    id: 'ex-abduccion-cadera',
    name: 'Abducción de cadera en máquina',
    primaryMuscle: 'gluteos',
    secondaryMuscles: [],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Abre las rodillas de forma fluida contrayendo el glúteo medio y superior sin rebotar.',
  },

  // GEMELOS
  {
    id: 'ex-elevacion-talones-pie',
    name: 'Elevación de talones de pie',
    primaryMuscle: 'gemelos',
    secondaryMuscles: [],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Baja hasta sentir estiramiento en el talón, pausa un instante abajo y sube al máximo sobre la punta del pie.',
  },
  {
    id: 'ex-elevacion-talones-sentado',
    name: 'Elevación de talones sentado',
    primaryMuscle: 'gemelos',
    secondaryMuscles: [],
    equipment: 'machine',
    metricType: 'weight_reps',
    category: 'legs',
    instructions:
      'Con la rodilla flexionada enfatizas el sóleo; realiza repeticiones controladas con pausa en ambos extremos.',
  },

  // LUMBARES
  {
    id: 'ex-peso-muerto-convencional',
    name: 'Peso muerto convencional',
    primaryMuscle: 'lumbares',
    secondaryMuscles: ['gluteos', 'isquios', 'trapecio', 'antebrazos', 'cuadriceps'],
    equipment: 'barbell',
    metricType: 'weight_reps',
    category: 'pull',
    instructions:
      'Asegura la espalda neutra, empuja el suelo con las piernas y extiende cadera y rodillas simultáneamente.',
  },
  {
    id: 'ex-hiperextensiones',
    name: 'Hiperextensiones lumbares',
    primaryMuscle: 'lumbares',
    secondaryMuscles: ['gluteos', 'isquios'],
    equipment: 'bodyweight',
    metricType: 'bodyweight_reps',
    category: 'core',
    instructions:
      'Sube hasta alinear el torso con las piernas sin hiperextender excesivamente la columna.',
  },

  // ABDOMEN
  {
    id: 'ex-plancha-frontal',
    name: 'Plancha abdominal',
    primaryMuscle: 'abdomen',
    secondaryMuscles: ['oblicuos', 'lumbares', 'hombros'],
    equipment: 'bodyweight',
    metricType: 'duration',
    category: 'core',
    instructions:
      'Mantén una línea recta de cabeza a talones contrayendo glúteos y abdomen durante todo el tiempo.',
  },
  {
    id: 'ex-crunch-polea',
    name: 'Crunch abdominal en polea',
    primaryMuscle: 'abdomen',
    secondaryMuscles: ['oblicuos'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'core',
    instructions:
      'De rodillas frente a la polea alta, flexiona la columna acercando las costillas hacia la pelvis.',
  },
  {
    id: 'ex-elevacion-piernas-colgado',
    name: 'Elevación de piernas colgado',
    primaryMuscle: 'abdomen',
    secondaryMuscles: ['oblicuos', 'antebrazos'],
    equipment: 'bodyweight',
    metricType: 'bodyweight_reps',
    category: 'core',
    instructions:
      'Evita balancearte, enrosca la pelvis hacia arriba al elevar las piernas y desciende lentamente.',
  },

  // OBLICUOS
  {
    id: 'ex-press-pallof',
    name: 'Press Pallof en polea',
    primaryMuscle: 'oblicuos',
    secondaryMuscles: ['abdomen', 'hombros'],
    equipment: 'cable',
    metricType: 'weight_reps',
    category: 'core',
    instructions:
      'Extiende el agarre frente al pecho resistiendo la rotación lateral del tronco con el abdomen firme.',
  },
  {
    id: 'ex-plancha-lateral',
    name: 'Plancha lateral',
    primaryMuscle: 'oblicuos',
    secondaryMuscles: ['abdomen', 'hombros', 'gluteos'],
    equipment: 'bodyweight',
    metricType: 'duration',
    category: 'core',
    instructions:
      'Sostén el cuerpo alineado sobre un antebrazo manteniendo elevada la cadera para activar el oblicuo inferior.',
  },
];

export async function seedDefaultExercises(dataSource: DataSource): Promise<void> {
  if (DEFAULT_EXERCISES.length === 0) return;

  const placeholders = DEFAULT_EXERCISES.map(
    () => '(?, ?, ?, ?, ?, ?, ?, ?, 0, NULL)'
  ).join(', ');

  const params: unknown[] = [];
  for (const ex of DEFAULT_EXERCISES) {
    params.push(
      ex.id,
      ex.name,
      ex.primaryMuscle,
      JSON.stringify(ex.secondaryMuscles),
      ex.equipment,
      ex.metricType,
      ex.category,
      ex.instructions
    );
  }

  await dataSource.query(
    `
      INSERT IGNORE INTO ExercisesMT
        (id, name, primaryMuscle, secondaryMuscles, equipment, metricType, category, instructions, isCustom, createdByUserId)
      VALUES ${placeholders}
    `,
    params
  );
}

