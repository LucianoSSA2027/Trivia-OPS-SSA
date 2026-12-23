// Preguntas basadas en los procedimientos de OPS:
// - OPS-PO-GEN N°015 "Trabajos en altura" (Rev.10)
// - OPS-PO-GEN N°002 "Operaciones con Equipos de Izaje" (Rev.09)
// Para agregar una categoría nueva: copiar un bloque {id, name, color, questions:[...]}
// Para agregar preguntas: copiar un objeto {q, options:[5 opciones], correct: indice (0-4), explanation}

const CATEGORIES = [
  {
    id: 'altura',
    name: 'Trabajo en Altura',
    color: '#ffb020',
    questions: [
      {
        q: '¿A qué distancia se considera "trabajo en altura" en OPS?',
        options: ['1,5 metros', '1,6 metros', '1,8 metros', '2,0 metros', '2,5 metros'],
        correct: 2,
        explanation: 'El procedimiento define Trabajo en Altura como toda tarea con riesgo de caída a distinto nivel, cuya diferencia de cota sea igual o mayor a 1,8 metros respecto del plano horizontal inferior más próximo.'
      },
      {
        q: '¿A partir de qué altura es obligatorio incorporar el sistema antitrauma en el arnés?',
        options: ['4 metros', '5 metros', '6 metros', '8 metros', '10 metros'],
        correct: 2,
        explanation: 'El arnés de seguridad debe incorporar sistema antitrauma para trabajos iguales o superiores a 6 metros.'
      },
      {
        q: '¿Cuál es la resistencia mínima que deben tener los puntos de anclaje para trabajos en altura?',
        options: ['15 kN', '18 kN', '20 kN', '22 kN', '25 kN'],
        correct: 3,
        explanation: 'Los puntos de anclaje deben tener una resistencia mínima de 22 kN y deben verificarse previamente para asegurar que son aptos para soportar una condición de caída.'
      },
      {
        q: '¿Cuál es la altura mínima de las barandillas en una Plataforma Elevadora Móvil de Personas (PEMP)?',
        options: ['0,90 metros', '1,00 metro', '1,10 metros', '1,20 metros', '1,50 metros'],
        correct: 3,
        explanation: 'Las PEMP deben contar con barandillas de una altura mínima de 1,20 metros, según los estándares de diseño del procedimiento.'
      },
      {
        q: '¿Cuál es la altura mínima que deben tener los zócalos en una PEMP?',
        options: ['0,10 metros', '0,12 metros', '0,15 metros', '0,20 metros', '0,25 metros'],
        correct: 2,
        explanation: 'Los zócalos de las PEMP deben tener una altura mínima de 0,15 metros, para evitar la caída de objetos que puedan causar lesiones o daños.'
      },
      {
        q: '¿Cuántos de los últimos peldaños NO se deben utilizar en una escalera de apoyo?',
        options: ['El último 1', 'Los últimos 2', 'Los últimos 3', 'Los últimos 4', 'Los últimos 5'],
        correct: 2,
        explanation: 'No se deben utilizar los últimos 3 peldaños en las escaleras de apoyo, ni los últimos 2 en las escaleras de tipo tijera.'
      },
      {
        q: '¿Cuántos puntos de contacto se deben mantener como mínimo al subir o bajar una escalera?',
        options: ['2', '3', '4', '5', 'No se especifica'],
        correct: 1,
        explanation: 'Al subir o bajar una escalera siempre se deben enfrentar los peldaños, conservar el cuerpo centrado y mantener 3 puntos de contacto con la escalera (dos manos y un pie, o viceversa).'
      },
      {
        q: 'Si una escalera mide más de 5 metros, ¿cuántas personas como mínimo deben transportarla?',
        options: ['1', '2', '3', '4', 'Da igual la cantidad'],
        correct: 1,
        explanation: 'Cuando se trasladen escaleras, estas deberán ser levantadas y no arrastradas sobre sus patas. Si la escalera es de más de 5 metros, deberán transportarla 2 personas.'
      },
      {
        q: '¿Cuál es la longitud máxima permitida para una escalera de doble hoja (tijera)?',
        options: ['4 metros', '5 metros', '6 metros', '7 metros', '8 metros'],
        correct: 2,
        explanation: 'Las escaleras de doble hoja (tijera) no deben sobrepasar los 6 metros de longitud.'
      },
      {
        q: '¿Con qué velocidad de ráfagas de viento se deben suspender los trabajos en altura?',
        options: ['30 km/h', '35 km/h', '40 km/h', '50 km/h', '60 km/h'],
        correct: 2,
        explanation: 'Cuando se presenten ráfagas de viento de 40 km/h, los trabajos en altura quedarán suspendidos.'
      },
      {
        q: 'Al usar una PEMP cerca de líneas eléctricas, ¿cuál es la distancia mínima de seguridad indicada?',
        options: ['2 metros', '3 metros', '4 metros', '5 metros', '6 metros'],
        correct: 2,
        explanation: 'La máquina no está aislada, por lo que no ofrece protección ante el contacto con una línea eléctrica. La distancia mínima de seguridad indicada es de 4 metros.'
      },
      {
        q: 'Según el plan de rescate, ¿dentro de qué tiempo es recomendable rescatar a la víctima luego de ocurrido el evento?',
        options: ['5 minutos', '10 minutos', '15 minutos', '20 minutos', '30 minutos'],
        correct: 2,
        explanation: 'El primer objetivo del plan es rescatar a la víctima de forma rápida y segura. Es recomendable que el rescate se haga dentro de los primeros 15 minutos de ocurrido el evento.'
      },
      {
        q: '¿Cuál es la cantidad mínima de personas requeridas para realizar un trabajo en altura?',
        options: ['1', '2', '3', '4', 'Sin mínimo establecido'],
        correct: 1,
        explanation: 'Se prohíbe la realización de trabajo en solitario: los trabajos en altura deben realizarse como mínimo con dos personas.'
      },
      {
        q: '¿Qué resolución establece las medidas de seguridad aplicables a trabajos en altura?',
        options: ['Resolución N° 61/23', 'Resolución N° 51/22', 'Resolución N° 71/24', 'Decreto N° 911/96', 'Ley N° 19.587/72'],
        correct: 0,
        explanation: 'La Resolución N° 61/23 establece las medidas de seguridad aplicables a trabajos en altura, incluyendo el requisito del sistema indicador de caída visible en el arnés.'
      },
      {
        q: 'Respecto al ángulo de apoyo de una escalera simple, ¿qué relación debe existir entre la distancia del pie de la escalera a la pared y el largo de la escalera (L)?',
        options: ['L/2', 'L/3', 'L/4', 'L/5', 'L/6'],
        correct: 2,
        explanation: 'El ángulo de inclinación correcto de apoyo de una escalera es tal que la distancia desde el pie de la escalera a la pared debe ser equivalente a la cuarta parte del largo de esta (L/4).'
      }
    ]
  },
  {
    id: 'izaje',
    name: 'Izajes',
    color: '#2d9cdb',
    questions: [
      {
        q: '¿Cuál es el criterio mínimo para definir la zona de exclusión en una maniobra de izaje, respecto a la longitud máxima de la pluma?',
        options: ['1 vez la longitud', '1,2 veces la longitud', '1,5 veces la longitud', '2 veces la longitud', '2,5 veces la longitud'],
        correct: 2,
        explanation: 'Como criterio mínimo, la zona de exclusión debe comprender una distancia equivalente a 1,5 veces la longitud máxima de la pluma, incrementada por la longitud total de la carga o pieza a izar.'
      },
      {
        q: 'Si el coeficiente de utilización del equipo de izaje es menor o igual al 70%, ¿cómo se clasifica el izaje?',
        options: ['Simple', 'Estándar', 'Extraordinario', 'Crítico', 'Liviano'],
        correct: 1,
        explanation: 'Si la relación entre el peso de la carga y la capacidad del equipo es menor o igual al 70%, se considera izaje Estándar.'
      },
      {
        q: 'Si el coeficiente de utilización supera el 70%, ¿cómo se clasifica el izaje?',
        options: ['Estándar', 'Normal', 'Extraordinario o Crítico', 'Especial', 'Liviano'],
        correct: 2,
        explanation: 'Si la relación es superior al 70% será un izaje Extraordinario o Crítico, y deberá ser autorizado por medio de un permiso de trabajo sin excepción.'
      },
      {
        q: 'Para líneas eléctricas de hasta 50 KV, ¿cuál es la distancia mínima entre estas y cualquier parte del equipo o la carga?',
        options: ['2 metros', '3 metros', '4 metros', '5 metros', '6 metros'],
        correct: 2,
        explanation: 'Para líneas de hasta 50 KV, la distancia entre estas y cualquier parte del equipo o la carga no deberá ser menor de 4 metros.'
      },
      {
        q: 'Para líneas eléctricas de más de 50 KV, ¿cuánto se debe sumar a los 4 metros base por cada KV adicional?',
        options: ['0,5 cm', '1 cm', '2 cm', '5 cm', '10 cm'],
        correct: 1,
        explanation: 'Para líneas de más de 50 KV, la distancia mínima debe ser de 4 metros más 1 cm por cada KV adicional.'
      },
      {
        q: '¿Quién es la persona específicamente designada y competente para asistir al operador del equipo de izaje durante la maniobra?',
        options: ['Eslingador', 'Señalero', 'Supervisor de izaje', 'Jefe de obra', 'Técnico en seguridad'],
        correct: 1,
        explanation: 'El Señalero es la persona específicamente designada y competente para asistir al operador del equipo de maniobras de izaje, de manera que estas se realicen en forma segura.'
      },
      {
        q: '¿Qué ente debe avalar la certificación de operabilidad de los equipos y accesorios de izaje?',
        options: ['IRAM', 'OAA', 'INTI', 'ISO', 'OIT'],
        correct: 1,
        explanation: 'Todo equipo y accesorio de izaje debe tener una certificación de operabilidad vigente, emitida por un ente de inspección calificado y avalado por el OAA (Organismo Argentino de Acreditación).'
      },
      {
        q: '¿A qué porcentaje de prueba de carga debe someterse un accesorio de fabricación discontinua (único)?',
        options: ['100%', '110%', '115%', '125%', '150%'],
        correct: 3,
        explanation: 'Un accesorio de fabricación única debe contar con un certificado de prueba de carga al 125% y de ensayos no destructivos (END), referenciando la norma aplicada.'
      },
      {
        q: '¿Quién es la persona competente para arriostrar, eslingar y asegurar correctamente la carga para su izaje?',
        options: ['Señalero', 'Eslingador', 'Operador de grúa', 'Supervisor', 'Vigía'],
        correct: 1,
        explanation: 'El Eslingador es la persona competente para la tarea de arriostrar, eslingar y asegurar la carga para su correcto izaje.'
      },
      {
        q: '¿Cuántos grados alrededor del radio máximo de trabajo deben identificarse como límites de la zona de trabajo en una maniobra de izaje?',
        options: ['90°', '180°', '270°', '360°', 'No se especifica'],
        correct: 3,
        explanation: 'Los límites de la zona de trabajo deben identificarse en los 360 grados alrededor del máximo radio de trabajo del equipo de izaje.'
      },
      {
        q: 'Una vez eslingada la carga, ¿qué maniobra es obligatoria realizar antes de continuar con la elevación?',
        options: ['Giro de prueba completo', 'Maniobra de levantamiento mínimo para verificar estabilidad', 'Freno de emergencia', 'Doble eslingado', 'Prueba de bocina'],
        correct: 1,
        explanation: 'Una vez eslingada la carga en forma segura, se deberá realizar obligatoriamente una maniobra de levantamiento mínimo para determinar la estabilidad de la carga antes de continuar la elevación.'
      },
      {
        q: '¿Qué cartel de advertencia debe colocarse en la zona donde se realizan maniobras de izaje?',
        options: ['"Zona de Riesgo"', '"Peligro Carga Suspendida"', '"Prohibido el Paso"', '"Área Restringida"', '"Riesgo Eléctrico"'],
        correct: 1,
        explanation: 'Además de conos y cintas de advertencia, se debe colocar cartelería que indique el peligro asociado, como el cartel "Peligro Carga Suspendida".'
      }
    ]
  }
];
