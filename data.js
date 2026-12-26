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
      },
      {
        q: '¿Cuál es el objetivo principal del procedimiento de Trabajos en Altura?',
        options: ['Establecer la metodología para la ejecución segura de trabajos en altura y evitar la caída de personas a distinto nivel', 'Definir los costos de los equipos de protección contra caídas', 'Establecer el cronograma de compras de arneses y cascos', 'Regular únicamente el uso de andamios metálicos', 'Certificar operadores de grúas para trabajos en altura'],
        correct: 0,
        explanation: 'El punto 1 (Objetivo) establece: "Establecer la metodología para la ejecución segura de trabajos en altura y evitar la caída de personas a distinto nivel."'
      },
      {
        q: '¿A quién está dirigido (alcance) el procedimiento de Trabajos en Altura?',
        options: ['Solo a los supervisores de obra', 'A todo el personal de OPS SRL y contratistas', 'Únicamente al personal rescatista', 'Solo al personal con más de 5 años de antigüedad', 'Exclusivamente a los técnicos en seguridad e higiene'],
        correct: 1,
        explanation: 'El punto 2 (Alcance) indica: "Está dirigido a todo el personal de OPS SRL y contratistas."'
      },
      {
        q: 'Según las definiciones del procedimiento, ¿qué es un "Andamio"?',
        options: ['Una plataforma fija incorporada de fábrica a un equipo', 'Una estructura temporaria utilizada para acceder a lugares o equipos que no tengan un acceso seguro desde una estructura más permanente', 'Un dispositivo mecánico para elevar cargas a diferentes alturas', 'Un arnés de seguridad con doble cola de amarre', 'Un sistema de izaje de personas certificado por el fabricante'],
        correct: 1,
        explanation: 'La definición indica: "Andamio: es una estructura temporaria, utilizada para acceder a lugares o equipos que no tengan un acceso seguro desde una estructura más permanente tales como pisos, puentes o pasarelas."'
      },
      {
        q: '¿Cómo define el procedimiento a la "Barquilla"?',
        options: ['Una escalera de tijera reforzada', 'Una plataforma resistente cerrada en todo su contorno por un guardacuerpo, diseñada para efectuar trabajos en altura, cuya elevación se efectúa por sistema hidráulico', 'Un tipo de andamio tubular desmontable', 'Un punto de anclaje estructural portátil', 'Un sistema de poleas para izar personal'],
        correct: 1,
        explanation: 'La definición establece: "Barquilla: Plataforma resistente cerrada en todo su contorno por un guardacuerpo, diseñada para efectuar trabajos en altura. Su elevación se efectúa a través de un sistema hidráulico."'
      },
      {
        q: '¿Qué es el "Factor de caída" según el procedimiento?',
        options: ['La cantidad de personas que pueden caer simultáneamente de un andamio', 'El grado de gravedad proporcional de una caída, relación entre la altura de caída y la longitud de la conexión disponible para repartir la fuerza de choque', 'El peso máximo soportado por un punto de anclaje', 'La velocidad de descenso de un sistema retráctil', 'El tiempo que tarda el rescatista en llegar a la víctima'],
        correct: 1,
        explanation: 'El procedimiento define: "Factor de caída: El factor de caída expresa el grado de gravedad proporcional de una caída. Se trata de la relación entre la altura de la caída y la longitud de la conexión disponible para repartir la fuerza de choque de la caída."'
      },
      {
        q: '¿Qué se entiende por "Fuerza de choque" en el procedimiento de trabajos en altura?',
        options: ['La fuerza que ejerce el viento sobre un andamio', 'El impacto de frenado que recibe un cuerpo o sistema anticaídas al detenerse en forma repentina', 'La resistencia mínima de un punto de anclaje', 'La carga máxima de trabajo de una plataforma elevadora', 'La presión arterial máxima admitida para trabajar en altura'],
        correct: 1,
        explanation: 'La definición indica: "Fuerza de choque: Impacto de frenado que recibe un cuerpo o sistema anticaídas al detenerse en forma repentina."'
      },
      {
        q: 'Según el procedimiento, ¿qué es un "Permiso de trabajo"?',
        options: ['Un certificado médico de aptitud física', 'Un documento escrito utilizado para gestionar los riesgos de las tareas y adoptar medidas de control que funcionen como barrera antes de iniciar la actividad', 'El registro de asistencia diaria del personal', 'La credencial habilitante del rescatista', 'El checklist de inspección de un andamio'],
        correct: 1,
        explanation: 'La definición establece: "Permiso de trabajo: documento escrito utilizado para gestionar los riesgos de las tareas y adoptar medidas de control que permitan funcionar como una barrera antes de iniciar la actividad."'
      },
      {
        q: '¿Qué responsabilidad tiene el Jefe de Obra/Jefe de Base respecto a los trabajos en altura?',
        options: ['Realizar el rescate en caso de emergencia', 'Realizar la planificación de los trabajos en altura, disponiendo de los recursos necesarios (kit de rescate, personal y equipos) y habilitar el permiso de trabajo y sus anexos', 'Colocar la tarjeta de identificación al andamio', 'Realizar la charla diaria de 5 minutos de comisionado', 'Controlar el alcoholemia del personal'],
        correct: 1,
        explanation: 'Entre las tareas del Jefe de Obra/Jefe de Base figura: "Realizar la planificación para los trabajos en altura, disponiendo de los recursos necesarios... Habilitar el permiso de trabajo y los anexos que correspondan."'
      },
      {
        q: '¿Qué debe verificar el Supervisor / Oficial Especializado (Puntero) antes de un trabajo en altura?',
        options: ['Que el personal que realiza el trabajo en altura esté apto para realizar dicha actividad, y participar junto al técnico de SSA en la confección del Plan de Rescate', 'Únicamente el estado del clima', 'Solo la existencia de un botiquín de primeros auxilios', 'El estado de las luces del vehículo de transporte', 'La matrícula profesional del rescatista'],
        correct: 0,
        explanation: 'Entre sus tareas: "Verificar que el personal que realiza trabajo en altura está apto para realizar dicha actividad. Participar en conjunto con el técnico de SSA en la confección del Plan de Rescate."'
      },
      {
        q: '¿Qué tarea específica tiene el Técnico en Seguridad e Higiene respecto a los andamios?',
        options: ['Armar el andamio físicamente', 'Verificar periódicamente los andamios, revisando el check list original en forma periódica y colocar tarjeta de identificación según el estado en que se encuentre', 'Aprobar el presupuesto de compra del andamio', 'Realizar el mantenimiento mecánico del andamio', 'Firmar el certificado de fabricación del andamio'],
        correct: 1,
        explanation: 'Entre sus tareas: "Verificar periódicamente los andamios. Verificar check list original en forma periódica... Colocar tarjeta de identificación al andamio de acuerdo al estado en el que se encuentre."'
      },
      {
        q: '¿Qué deben hacer los Operarios respecto a los elementos de altura antes de cada uso?',
        options: ['Enviarlos a certificar a un laboratorio externo', 'Realizar inspección visual de los elementos de altura, dejando registro de los controles', 'Guardarlos en depósito sin revisión', 'Prestarlos a otro operario sin control', 'Reemplazarlos automáticamente cada semana'],
        correct: 1,
        explanation: 'Entre las tareas de los Operarios: "Realizar inspección visual de elementos de altura. Se debe dejar registro de los controles."'
      },
      {
        q: '¿Qué requisitos debe cumplir el Rescatista según el procedimiento?',
        options: ['Solo experiencia informal en escalada', 'Contar con la formación en Rescate en Altura, credencial habilitante vigente, y controlar que los kits de rescate se encuentren en condiciones', 'Ser el jefe de obra de la tarea', 'Tener licencia de conducir profesional', 'Ser médico laboral'],
        correct: 1,
        explanation: 'Entre sus tareas: "Contar con la formación de Rescate en Altura. Contar con la credencial habilitante vigente. Controlar que los kits de rescate se encuentren en condiciones."'
      },
      {
        q: '¿Cuál es una de las funciones principales del Vigía de Altura durante la tarea?',
        options: ['Operar el equipo de izaje', 'Mantener contacto visual permanente con el personal que se encuentra trabajando en altura', 'Realizar el check list del arnés una vez por mes', 'Autorizar el permiso de trabajo', 'Realizar el análisis de riesgo ambiental'],
        correct: 1,
        explanation: 'Entre sus tareas: "Deberá mantener contacto visual permanente con el personal que se encuentra trabajando en altura."'
      },
      {
        q: 'Cuando se cuenta con servicio médico en obra, ¿qué debe realizar este antes de cada tarea en altura?',
        options: ['Firmar el permiso de trabajo en lugar del supervisor', 'Realizar los controles de trabajo en altura, prueba de equilibrio y control de alcoholemia, entregando un registro al Jefe de Obra, Supervisor y técnico en seguridad', 'Capacitar al personal en rescate en altura', 'Inspeccionar el andamio', 'Autorizar el uso de la plataforma elevadora'],
        correct: 1,
        explanation: 'El Servicio Médico debe: "Realizar los controles de trabajo en altura, prueba de equilibrio y control de alcoholemia al personal cuando sea posible y entregar un registro al Jefe de Obra, Supervisor y técnico en seguridad antes de comenzar cada tarea."'
      },
      {
        q: 'Conforme a la Resolución 61/23, ¿qué característica debe tener el arnés de seguridad?',
        options: ['Debe ser de color reflectivo obligatoriamente', 'Debe disponer de un sistema indicador/testigo de caída visible a la hora de absorber la fuerza de choque', 'Debe tener cuatro puntos de enganche como mínimo', 'Debe incluir casco integrado', 'Debe ser impermeable'],
        correct: 1,
        explanation: 'El procedimiento indica: "Conforme a la Resolución 61/23, el arnés debe disponer de un sistema indicador/ testigo de caída visible a la hora de absorber la fuerza de choque."'
      },
      {
        q: '¿Qué ventaja ofrece el uso de cabos de vida dobles respecto a la conexión del trabajador?',
        options: ['Permite duplicar el peso máximo soportado', 'Permite mantenerse en todo momento conectado a un punto de anclaje mientras se desplaza', 'Elimina la necesidad de un punto de anclaje estructural', 'Permite prescindir del arnés en desplazamientos cortos', 'Reduce a la mitad el costo del equipo de protección'],
        correct: 1,
        explanation: 'El procedimiento señala: "El uso de cabos de vida dobles permite mantenerse en todo momento conectado a un punto de anclaje."'
      },
      {
        q: 'Para que una conexión con mosquetón sea segura, ¿qué debe hacerse una vez cerrado el conector?',
        options: ['Lubricarlo', 'Proceder a su bloqueo', 'Dejarlo abierto para facilitar el desenganche rápido', 'Pintarlo de color distintivo', 'Reemplazarlo de inmediato por uno nuevo'],
        correct: 1,
        explanation: 'El texto indica: "Para realizar una conexión segura es imprescindible que una vez cerrado el conector se proceda a su bloqueo."'
      },
      {
        q: 'Respecto al salvacaídas deslizante en líneas de vida verticales, ¿para cuántos operarios está certificado su uso?',
        options: ['Un solo operario', 'Hasta dos operarios', 'Hasta tres operarios', 'Hasta cuatro operarios', 'Sin límite de operarios'],
        correct: 0,
        explanation: 'El procedimiento establece: "Las líneas de vida verticales están certificadas para el uso de un solo operario; las líneas de vida horizontales, para el uso de hasta dos operarios."'
      },
      {
        q: '¿Qué sucede automáticamente con un dispositivo retráctil en caso de producirse una caída?',
        options: ['Se desconecta del punto de anclaje para evitar roturas', 'La aceleración del cable o cinta activa el sistema de freno automático que bloquea el dispositivo', 'Emite una alarma sonora únicamente', 'Se libera la cinta por completo', 'Cambia de color para alertar a terceros'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de producirse una caída, la aceleración del cable o cinta activa el sistema de freno automático que bloquea el dispositivo."'
      },
      {
        q: 'Bajo qué norma IRAM deben certificarse los conectores de anclaje portátiles usados en trabajos de corta duración en altura?',
        options: ['IRAM 3623', 'IRAM 3626', 'IRAM 3622-1', 'IRAM 3923', 'IRAM 3610'],
        correct: 1,
        explanation: 'El procedimiento indica que los conectores portátiles "pueden ser a través de eslingas u otros dispositivos especiales bajo normativa de conectores de anclaje IRAM 3626 las cuales soportan cargas estáticas y dinámicas en ensayos superiores a 22 kN; y certificados bajo 25 kN."'
      },
      {
        q: '¿Qué queda terminantemente prohibido para ganar una altura adicional al trabajar sobre una PEMP?',
        options: ['Usar casco de seguridad', 'El empleo de andamios, escaleras u otros dispositivos', 'Usar arnés con doble cola de amarre', 'Usar guantes de seguridad', 'Usar chaleco reflectivo'],
        correct: 1,
        explanation: 'El procedimiento establece: "Queda terminantemente prohibido el empleo de andamios, escaleras u otros dispositivos, para conseguir una altura adicional."'
      },
      {
        q: '¿Cuántos controles/mandos deben tener las plataformas elevadoras móviles de personas (PEMP)?',
        options: ['Solo uno, en la canasta', 'Dobles controles, tanto a nivel del piso como sobre la canasta', 'Tres, distribuidos en el equipo', 'Ninguno, se operan de forma manual sin mandos', 'Solo el control de emergencia a nivel de piso'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las plataformas deben disponer de dobles controles tanto a nivel del piso como sobre la canasta, la operación del control lo realiza el operador sobre la canasta, el segundo control se utiliza en caso de emergencia solamente."'
      },
      {
        q: '¿Está permitido operar una plataforma elevadora móvil de personas estando el operador solo, sin acompañante en tierra?',
        options: ['Sí, siempre que tenga casco', 'No, siempre debe haber un acompañante en tierra para operaciones de emergencia', 'Sí, si la altura es menor a 3 metros', 'Solo si el equipo es nuevo', 'Sí, si cuenta con comunicación radial'],
        correct: 1,
        explanation: 'El procedimiento indica: "No use / haga funcionar la máquina cuando esté solo. El usuario debe ser vigilado y debe estar presente un acompañante en el suelo en caso de emergencia."'
      },
      {
        q: '¿Cuántos operadores certificados deben existir, como mínimo, para operar una plataforma elevadora?',
        options: ['Uno', 'Dos', 'Tres', 'Cuatro', 'No se requiere certificación'],
        correct: 1,
        explanation: 'El procedimiento establece: "En todos los casos deben existir dos operadores para poder operar las plataformas elevadoras, los cuales deben contar con la certificación correspondiente."'
      },
      {
        q: 'Para elevar personas con grúa, hidrogrúa o elevador articulado, ¿qué deben utilizarse en todos los casos?',
        options: ['Sillas simples sin certificación', 'Barquillas o guindolas simples o dobles certificadas por entidad competente aprobada por la OAA', 'Cuerdas de rescate solamente', 'Plataformas de madera improvisadas', 'Andamios colgantes'],
        correct: 1,
        explanation: 'El procedimiento establece: "En todos los casos deberán utilizarse barquillas simples o dobles, guindolas simples o dobles certificadas por entidad competente aprobado por la OAA."'
      },
      {
        q: '¿Está permitido utilizar una escalera en posición horizontal a modo de pasillo o andamio?',
        options: ['Sí, si está bien atada', 'No, está prohibido usar escaleras en posición horizontal a modo de pasillo o andamio', 'Sí, únicamente en interiores', 'Sí, si la escalera es metálica', 'Solo si la autoriza el jefe de obra'],
        correct: 1,
        explanation: 'El procedimiento indica expresamente: "No usar escaleras en posición horizontal a modo de pasillo o andamio."'
      },
      {
        q: '¿Qué se debe verificar antes de cada uso de una escalera rodante (Burrito)?',
        options: ['Solo el color de la pintura', 'Que no presente fisuras, deformaciones, roturas, soldaduras deficientes, peldaños flojos o cualquier condición que comprometa su estabilidad', 'La marca del fabricante únicamente', 'El peso del operario que la usará', 'La fecha de compra del equipo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Inspeccionar la escalera antes de cada uso, verificando que no presente fisuras, deformaciones, roturas, soldaduras deficientes, peldaños flojos o cualquier otra condición que pueda comprometer su estabilidad."'
      },
      {
        q: '¿Qué debe indicarse de manera clara e indeleble en los equipos de protección contra caídas (arneses, líneas, dispositivos)?',
        options: ['El nombre del fabricante solamente', 'La carga máxima de trabajo que soporta, en kilogramos o toneladas, y las instrucciones para su correcto uso', 'El color reglamentario', 'El número de serie únicamente', 'La fecha de vencimiento de la garantía comercial'],
        correct: 1,
        explanation: 'El procedimiento indica: "Tener indicada de manera clara e indeleble la carga máxima de trabajo que soporta en kilogramos o toneladas y las instrucciones para su correcto uso."'
      },
      {
        q: '¿Qué debe hacerse con un equipo de protección individual que fue sometido a impactos, golpes o sobreesfuerzos por una caída libre?',
        options: ['Guardarlo para una próxima inspección mensual', 'Retirarlo y eliminarlo del servicio', 'Repararlo con cinta adhesiva resistente', 'Reutilizarlo únicamente en trabajos de corta duración', 'Prestarlo a otra cuadrilla'],
        correct: 1,
        explanation: 'El procedimiento establece: "Los equipos sometidos a impactos, golpes o sobreesfuerzos por tensión por una caída libre deben retirarse y eliminarse del servicio."'
      },
      {
        q: '¿Qué elementos deben tener las superficies de trabajo en altura para evitar la caída de herramientas u objetos a niveles inferiores?',
        options: ['Solo pintura antideslizante', 'Rodapiés, barandas, pantallas protectoras, redes de protección o bandejas', 'Carteles de advertencia únicamente', 'Una baranda de 50 cm de altura', 'Nada en particular, basta con la señalización perimetral'],
        correct: 1,
        explanation: 'El procedimiento indica que deben contar "con elementos (rodapiés, barandas, pantallas protectoras, redes de protección o bandejas) que eviten la caída de herramientas u otros objetos pesados a niveles inferiores."'
      },
      {
        q: 'Al trabajar en techos y cubiertas, ¿qué se debe evitar caminar directamente sobre ellos?',
        options: ['Pisos de hormigón', 'Planchas de fibrocemento, plásticos reforzados con fibra de vidrio (PRFV) o materiales similares', 'Pasarelas metálicas certificadas', 'Plataformas con rodapiés', 'Andamios certificados'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se deberá caminar directamente sobre planchas de fibrocemento, plásticos reforzados con fibra de vidrio (PRFV) o materiales similares."'
      },
      {
        q: 'Según el listado de riesgos principales al trabajar en altura, ¿cuál de las siguientes opciones SÍ figura en el procedimiento?',
        options: ['Intoxicación alimentaria', 'Colapso o vuelco de estructura y/o equipo', 'Ruido excesivo', 'Exposición a radiación ionizante', 'Picadura de insectos'],
        correct: 1,
        explanation: 'Entre los riesgos principales el procedimiento lista: "Caída a distinto nivel, Caída con impacto contra la estructura, Caída de objeto y/o herramientas, Colapso o vuelco de estructura y/o equipo, Contactos eléctricos, Condiciones climáticas adversas, Estado Psicofísico y emocional."'
      },
      {
        q: '¿En qué situaciones se debe considerar el reentrenamiento de los trabajadores que realizan trabajos en altura?',
        options: ['Nunca, la capacitación inicial es válida de por vida', 'Cuando cambia el tipo de equipamiento de protección contra caídas, se producen cambios en el área, o se incorporan nuevos medios de elevación de personas', 'Solo si el trabajador lo solicita por escrito', 'Únicamente una vez al ingresar a la empresa', 'Solo luego de un accidente grave'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se debe considerar el reentrenamiento de los trabajadores... cada vez que cambie el tipo de equipamiento de protección contra caídas, se produzcan cambios o modificaciones en el área involucrada, se incorporen nuevos medios de elevación y sustentación de personas."'
      },
      {
        q: 'Durante un rescate en altura, ¿qué es esencial controlar durante todo el proceso?',
        options: ['La temperatura ambiente', 'Los signos vitales del accidentado', 'El inventario de herramientas', 'La hora exacta del evento', 'El estado del permiso de trabajo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Durante todo el proceso de rescate es esencial controlar los signos vitales del accidentado."'
      },
      {
        q: '¿Qué se debe hacer una vez rescatada la víctima de un evento en altura?',
        options: ['Continuar la tarea sin demoras', 'Trasladarla al centro asistencial más cercano para una evaluación médica especializada', 'Esperar a que se recupere en el lugar', 'Completar primero el checklist del andamio', 'Notificar solo al final de la jornada laboral'],
        correct: 1,
        explanation: 'El procedimiento indica: "Una vez rescatada la víctima se debe trasladar al centro asistencial más cercano para una evaluación médica especializada."'
      },
      {
        q: '¿Qué está prohibido hacer con las herramientas cuando se trabaja en altura?',
        options: ['Usarlas atadas a una cuerda de seguridad', 'Arrojarlas desde altura', 'Guardarlas en una bolsa portaherramientas', 'Inspeccionarlas antes de usarlas', 'Asegurarlas para evitar su caída'],
        correct: 1,
        explanation: 'El procedimiento establece: "Queda prohibido arrojar herramientas desde altura."'
      },
      {
        q: '¿Qué anexo debe completarse obligatoriamente en todos los casos en que se eleve una persona?',
        options: ['OPS-PO-GEN N°022-01 Check list andamios', 'OPS-PO-GEN N°015-04 Plan de Elevación de Personas', 'OPS-PO-GEN N°015-02 Check list escaleras', 'OPS-PO-GEN N°005 Aislamiento de energía', 'OPS-PO-GEN N°028 Operaciones simultáneas'],
        correct: 1,
        explanation: 'El procedimiento indica: "En todos los casos que se realice la elevación de alguna persona se deberá confeccionar el OPS-PO-GEN Nº 015-04: Plan de Elevación de Personas. En todos los casos deberán completarse las dos hojas de dicho anexo en forma previa al inicio de los trabajos."'
      },
      {
        q: '¿Cuántas hojas del anexo "Plan de Elevación de Personas" (OPS-PO-GEN N°015-04) deben completarse antes de iniciar los trabajos?',
        options: ['Solo la primera hoja', 'Las dos hojas del anexo', 'Tres hojas como mínimo', 'No es necesario completarlo si el supervisor está presente', 'Solo si la elevación supera los 10 metros'],
        correct: 1,
        explanation: 'El procedimiento indica: "En todos los casos deberán completarse las dos hojas de dicho anexo en forma previa al inicio de los trabajos."'
      },
      {
        q: 'Cuando se realizan trabajos sobre líneas eléctricas desenergizadas en altura, ¿qué procedimiento se debe aplicar según las referencias?',
        options: ['OPS-PO-GEN N°004 - Elementos de Protección Personal', 'OPS-PO-GEN N°005 - Aislamiento de Energía', 'OPS-PO-GEN N°022 - Armado y uso de andamios', 'OPS-PO-GEN N°028 - Operaciones Simultáneas', 'OPS-PO-GEN N°001-44 - Check list kit de rescate'],
        correct: 1,
        explanation: 'El procedimiento indica: "En todos los casos se deberá aplicar el procedimiento OPS-PO-GEN Nº 005 - Aislamiento de Energía."'
      },
      {
        q: 'Si existe superposición de tareas durante un trabajo en altura, ¿qué procedimiento se debe aplicar?',
        options: ['OPS-PO-GEN N°022 - Armado y uso de andamios', 'OPS-PO-GEN N°028 - Operaciones Simultáneas', 'OPS-PO-GEN N°004 - Elementos de Protección Personal', 'OPS-PO-GEN N°005 - Aislamiento de Energía', 'OPS-PO-GEN N°015-04 - Plan de Elevación de Personas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deberá analizar en los casos en que exista superposición de tareas y se debe aplicar el procedimiento OPS-PO-GEN Nº 028 – Operaciones Simultáneas."'
      },
      {
        q: '¿Qué norma regula los requisitos y métodos de ensayo para dispositivos de anclaje mencionada en las referencias del procedimiento?',
        options: ['IRAM 3923', 'IRAM 3626', 'ISO 45001', 'IRAM 3622-1', 'API RP 1162'],
        correct: 1,
        explanation: 'Entre las referencias figura: "IRAM 3626 – Requisitos y métodos de ensayo para dispositivos de anclaje."'
      },
      {
        q: '¿Cuántos puntos de amarre efectivos se deben tener siempre durante el ascenso y descenso a una plataforma?',
        options: ['Ninguno, basta con la baranda', 'Dos puntos de amarre efectivos', 'Un punto es suficiente', 'Tres puntos de amarre', 'Depende del peso del operario'],
        correct: 1,
        explanation: 'El procedimiento indica: "Siempre en el ascenso y descenso a una plataforma se deberán contar con dos puntos de amarre efectivos."'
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
      },
      {
        q: '¿Cuál es el propósito del procedimiento de Operaciones con Equipos de Izaje?',
        options: ['Establecer una metodología de trabajo con buenas prácticas para evitar incidentes de personas y/o daños a instalaciones en el manejo de elevación de cargas', 'Fijar los precios de alquiler de grúas', 'Establecer el cronograma de mantenimiento de vehículos', 'Capacitar únicamente a choferes de camiones', 'Regular el uso de andamios en obra'],
        correct: 0,
        explanation: 'El punto 1 (Objetivo) indica: "El propósito es establecer una metodología de trabajo con buenas prácticas en el manejo de elevación de cargas con equipos de izaje para evitar incidentes de personas y/o daños de instalaciones en servicio."'
      },
      {
        q: '¿A quién alcanza este procedimiento de izaje?',
        options: ['Solo a los operadores certificados de grúa', 'A todo el personal de OPS SRL o contratistas que planifiquen y realicen actividades de izado de cargas', 'Únicamente al personal de logística', 'Solo a los técnicos en seguridad', 'Exclusivamente al personal de la compañía comitente'],
        correct: 1,
        explanation: 'El punto 2 (Alcance) indica: "A todo el personal de OPS SRL o contratistas, que planifiquen y realicen actividades de izado de cargas en las instalaciones propias y/o de los Comitentes."'
      },
      {
        q: '¿Cómo se define "Radio de carga" en el procedimiento?',
        options: ['El peso total de la carga más los accesorios', 'La distancia entre la vertical del gancho y el eje vertical de rotación de la superestructura de la grúa, medida en la horizontal', 'El diámetro del cable de acero utilizado', 'La distancia entre dos equipos de izaje trabajando en conjunto', 'El ángulo de inclinación de la pluma'],
        correct: 1,
        explanation: 'La definición indica: "Radio de carga: Distancia entre la vertical del gancho y el eje vertical de rotación de la superestructura de la grúa / hidrogrúa / tiendetubos (medida en la horizontal)."'
      },
      {
        q: '¿Qué incluye el "Peso bruto de carga" según la definición del procedimiento?',
        options: ['Solo el peso de la carga', 'La suma del peso de la carga, el gancho y los accesorios empleados en el izaje', 'El peso de la carga menos la tara del vehículo', 'Únicamente el peso de las eslingas', 'El peso máximo admitido por la tabla de carga'],
        correct: 1,
        explanation: 'La definición establece: "Peso bruto de carga: resulta de sumar el peso de la carga, el gancho y los accesorios empleados en el izaje de acuerdo a la configuración de izaje."'
      },
      {
        q: '¿Qué es la "Verificación de estabilidad" en una maniobra de izaje?',
        options: ['Un levantamiento mínimo para verificar que la carga no se corra de su centro de gravedad ni gire sobre su eje, permitiendo confirmar que está correctamente eslingada', 'Un control de la presión de los neumáticos del equipo', 'Una prueba de resistencia del cable de acero antes de la compra', 'El pesaje de la carga en una báscula certificada', 'La inspección visual del operador antes de ingresar al equipo'],
        correct: 0,
        explanation: 'La definición indica: "Verificación de estabilidad: es un levantamiento mínimo para verificar la estabilidad de la carga... permitiendo entender si la carga está correctamente eslingada y estable para hacer el izaje."'
      },
      {
        q: '¿Qué función cumple el "Reenvío" en un equipo de izaje?',
        options: ['Es un sistema de poleas y cables que permite multiplicar la capacidad de carga del equipo o ajustar la velocidad de izaje', 'Es el proceso de devolver el equipo al proveedor tras una falla', 'Es el sistema que reenvía la señal radial entre señalero y operador', 'Es el mecanismo que repliega los estabilizadores automáticamente', 'Es el informe final que se entrega al Comitente'],
        correct: 0,
        explanation: 'La definición indica: "Reenvío: es el sistema de poleas y cables que permite, multiplicar la capacidad de carga del equipo o ajustar la velocidad de izaje."'
      },
      {
        q: '¿Cómo se determina la "Capacidad máxima de carga" de un sistema de izaje?',
        options: ['Sumando la capacidad de todos los accesorios utilizados', 'Identificando, en función de la configuración de izaje, el elemento del sistema con menor capacidad de carga (el más débil)', 'Tomando el promedio de capacidad de todos los componentes', 'Multiplicando la capacidad del gancho por el coeficiente de seguridad', 'Consultando únicamente el manual del fabricante del cable de acero'],
        correct: 1,
        explanation: 'La definición indica: "Capacidad máxima de carga: es el cálculo... identificando en función de la configuración de izaje, el elemento del sistema con menor capacidad de carga (más débil), siendo este el que define la capacidad máxima de carga para cada izaje."'
      },
      {
        q: '¿Qué debe identificar el Jefe de Obra/Base/Supervisor de izaje dentro de su equipo de trabajo?',
        options: ['Quiénes oficiarán de Supervisor de izaje, Señalero y Eslingadores, y gestionar su evaluación y certificación con un ente homologado', 'Quién tiene mayor antigüedad en la empresa', 'Quién posee más horas de descanso acumuladas', 'Quién tiene mejor relación con el cliente', 'Quién puede reemplazar al chofer del camión'],
        correct: 0,
        explanation: 'Entre sus tareas: "Identificar en su equipo de trabajo los que oficiarán de Supervisor de izaje, Señalero y Eslingadores, y gestionar el curso de evaluación y certificación con un ente homologado."'
      },
      {
        q: '¿Qué debe identificar el Jefe de Obra/Base al ingreso o posicionamiento de los equipos de izaje?',
        options: ['Los puntos ciegos y la línea de fuego', 'El consumo de combustible estimado', 'El color del equipo de izaje', 'La antigüedad del operador', 'El horario de almuerzo del personal'],
        correct: 0,
        explanation: 'Entre sus tareas: "Identificar puntos ciegos / línea de fuego en ingreso / posicionamiento de equipos."'
      },
      {
        q: 'Durante la elevación o mientras las eslingas permanecen tensadas, ¿quiénes NO deben permanecer dentro de la zona de exclusión?',
        options: ['Solo el operador del equipo', 'Ninguna persona, incluidos el señalero, los eslingadores, los sogueros y el supervisor de izaje', 'Solo los visitantes externos a la obra', 'Solo el personal sin casco', 'Nadie, salvo el técnico de seguridad'],
        correct: 1,
        explanation: 'El procedimiento indica: "Durante la elevación, el traslado de la carga o mientras las eslingas permanezcan tensadas, ninguna persona deberá permanecer dentro de la zona de exclusión, incluidos el señalero, los eslingadores, los sogueros y el supervisor de izaje."'
      },
      {
        q: '¿Qué deben controlar los Técnicos en Seguridad antes de la maniobra de izaje, junto con el equipo de ejecución?',
        options: ['Solo el estado de ánimo del personal', 'Los check list de estado de los equipos/accesorios de izaje, el área de maniobra y los EPP', 'El precio del alquiler del equipo', 'La antigüedad del certificado de matrimonio del operador', 'El horario de salida del transporte'],
        correct: 1,
        explanation: 'Entre sus tareas: "Realizar con el equipo de ejecución los check list de estado de los equipos/accesorios de izaje, área de maniobra y EPP de OPS SRL, y/o subcontratistas."'
      },
      {
        q: '¿Qué maniobra debe realizar siempre el Operador de grúa/hidrogrúa al iniciar la elevación, para asegurar que la carga no se corra de su centro de gravedad?',
        options: ['La maniobra de descenso rápido', 'La maniobra de Estabilización de la carga', 'El frenado de emergencia', 'La rotación completa de 360°', 'El reenvío doble del cable'],
        correct: 1,
        explanation: 'Entre sus tareas: "Realizar en todos los casos la maniobra de Estabilización de la carga, asegurando que la misma no se corra de su centro de gravedad o se gire sobre su eje."'
      },
      {
        q: '¿Qué deben acordar el Operador de grúa/hidrogrúa y el Señalero antes de iniciar la tarea?',
        options: ['El método de comunicación a utilizar', 'El horario de descanso', 'El reparto de propinas', 'El color de los chalecos', 'La marca del combustible a utilizar'],
        correct: 0,
        explanation: 'Entre las tareas del operador: "Acordar con el señalero el método de comunicación."'
      },
      {
        q: '¿Qué deben hacer el Señalero y los Eslingadores si detectan que un elemento del sistema de izaje (gancho, perchas, grilletes, eslingas) no cumple con los requisitos para un izaje seguro?',
        options: ['Usarlo igual si la tarea es urgente', 'Descartarlo, sin utilizarlo', 'Repararlo ellos mismos en el lugar', 'Consultar al cliente antes de decidir', 'Utilizarlo solo para cargas livianas'],
        correct: 1,
        explanation: 'Entre sus tareas: "Verificar que los elementos que componen el sistema de izaje... sean utilizados en forma correcta y descartar cualquiera que a su juicio no cumpla con los requisitos para el izaje seguro."'
      },
      {
        q: '¿Qué debe asegurar el área de Logística respecto a los equipos y operadores de izaje?',
        options: ['Que se encuentren habilitados en los distintos proyectos', 'Que tengan la mejor antigüedad posible', 'Que sean de la marca más económica', 'Que estén disponibles las 24 horas sin descanso', 'Que no requieran mantenimiento'],
        correct: 0,
        explanation: 'Entre sus tareas: "Asegurar que los equipos y operadores se encuentren habilitados en los distintos proyectos."'
      },
      {
        q: 'De los siguientes, ¿cuál NO es uno de los 6 requerimientos para el uso seguro de equipos de izaje listados en el punto 5?',
        options: ['Selección del equipo adecuado para el tipo de carga y peso', 'Operarlo en forma segura', 'Realizar una reunión previa para discutir estos puntos', 'Pintar el equipo con los colores corporativos de OPS', 'Identificar peligros y controlar los riesgos en forma temprana'],
        correct: 3,
        explanation: 'Los 6 requerimientos listados son: selección del equipo, operarlo en forma segura, asegurar la carga y el lugar de trabajo, reunión previa, identificar peligros y riesgos, e identificar los componentes del sistema de izaje; pintar el equipo no figura entre ellos.'
      },
      {
        q: 'Durante la planificación, ¿qué formulario se debe completar con los datos evaluados y los recursos asignados?',
        options: ['OPS-PO-GEN N°002-01 Check list hidrogrúas', 'OPS-PO-GEN N°002-03 Plan de Izaje', 'OPS-PO-GEN N°002-02 Medición de Viento', 'OPS-PO-GEN N°002-04 Check List Tiendetubos', 'OPS-PO-GEN N°015-04 Plan de Elevación de Personas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Completar el formulario OPS-PO-GEN Nº002-03 Plan de Izaje, con todos los datos evaluados y los recursos asignados con sus respectivos certificados de idoneidad."'
      },
      {
        q: '¿Qué debe anexarse al Plan de Izaje además del diagrama de carga?',
        options: ['Un croquis con puntos de referencia de la planta o del sitio de maniobra, ejes de montaje e interferencias detectadas', 'El currículum vitae del operador', 'El manual completo del fabricante del equipo', 'La factura de compra del equipo', 'El historial médico del personal'],
        correct: 0,
        explanation: 'El procedimiento indica: "Deberá anexarse un croquis con puntos de referencia de la planta o del sitio de maniobra, marcar los ejes de montaje del equipo de izaje y transporte; identificar las interferencias detectadas."'
      },
      {
        q: 'Antes de iniciar la ejecución, ¿en qué modo y posición debe estar el equipo de izaje mientras espera la orden de ingreso?',
        options: ['En modo OPERANDO con la pluma extendida', 'En modo NO OPERANDO, pluma baja y retraída, gancho asegurado y elementos de izaje protegidos', 'Con el motor apagado y sin frenos', 'Con la pluma extendida al máximo para ahorrar tiempo', 'Estacionado dentro del límite de la planta'],
        correct: 1,
        explanation: 'El procedimiento indica: "El equipo de izaje debe estar estacionado fuera del límite de la planta o zona de trabajo, en modo NO OPERANDO pluma baja y retraída, gancho asegurado y los elementos de izaje protegidos."'
      },
      {
        q: 'Al posicionar el equipo de izaje, ¿sobre qué superficie deben apoyarse los estabilizadores extendidos al 100%?',
        options: ['Directamente sobre el terreno sin protección', 'Sobre la placa de dispersión del doble de superficie del apoyo', 'Sobre neumáticos de repuesto', 'Sobre tablones de madera sin verificar el terreno', 'No es necesario ningún tipo de placa de apoyo'],
        correct: 1,
        explanation: 'El procedimiento indica: "verificando que los apoyos estabilizadores estén extendidos al 100%, sobre la placa de dispersión del doble de superficie del apoyo, que se encuentren niveladas."'
      },
      {
        q: '¿Qué está prohibido en todos los casos, además del ingreso de personal ajeno a la zona de exclusión durante el izaje?',
        options: ['El uso de radios de comunicación', 'La permanencia o circulación de personas debajo de cargas suspendidas', 'El uso de chalecos reflectivos', 'El uso de más de un señalero', 'El uso de cuerdas guía'],
        correct: 1,
        explanation: 'El procedimiento indica: "Queda prohibido el ingreso o permanencia de personal ajeno a la maniobra dentro de dicha zona y, en todos los casos, la permanencia o circulación de personas debajo de cargas suspendidas."'
      },
      {
        q: 'Al delimitar la zona de maniobra de izaje, ¿qué elementos de emergencia se deben identificar además de las barreras físicas?',
        options: ['Los extintores de incendio tipo ABC, las rutas de evacuación y el punto de reunión', 'Solo el botiquín de primeros auxilios', 'El cargador de baterías del radio', 'El punto de carga de combustible', 'La ubicación del comedor de obra'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se identificarán los extintores de incendio tipo ABC y las rutas de evacuación ante emergencias y el punto de reunión."'
      },
      {
        q: '¿Qué se debe hacer si durante la maniobra de izaje se detecta inclinación o desplazamiento inesperado de la carga?',
        options: ['Continuar la maniobra más lentamente', 'No continuar con la maniobra', 'Aumentar la velocidad para estabilizarla', 'Esperar a que se estabilice sola', 'Retirar únicamente al señalero del área'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se deberá continuar con la maniobra si se detecta inclinación o desplazamiento inesperado de la carga."'
      },
      {
        q: '¿Qué debe hacer el operador del equipo de izaje una vez terminada la maniobra, antes de retirarse?',
        options: ['Dejar la pluma extendida para la siguiente tarea', 'Poner el equipo en modo NO OPERANDO, pluma baja y retraída, gancho asegurado y elementos de izaje protegidos', 'Apagar únicamente las luces', 'Dejar el gancho suelto para facilitar el próximo uso', 'Retirarse sin la colaboración del señalero'],
        correct: 1,
        explanation: 'El procedimiento indica: "Una vez terminada la maniobra el operador del equipo de izaje pondrá el equipo en modo NO OPERANDO pluma baja y retraída, gancho asegurado y los elementos de izaje protegidos para poder retirarse con la colaboración del señalero y eslingadores."'
      },
      {
        q: '¿Qué se debe hacer con el permiso de trabajo una vez terminada la actividad de izaje?',
        options: ['Dejarlo abierto para la siguiente maniobra del día', 'Cerrarlo', 'Archivarlo sin firmas', 'Entregarlo únicamente al Comitente', 'Destruirlo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Una vez terminada la actividad se deberá cerrar el permiso de trabajo."'
      },
      {
        q: '¿Qué se considera un "cambio" que obliga a activar la política de detención de tareas en una maniobra de izaje?',
        options: ['Que cambie el clima a una temperatura más agradable', 'Un cambio de equipo de izaje, de personal, de accesorios de izaje, o que la carga no sea la prevista', 'Que el personal tome un breve descanso programado', 'Que se cambie el color de los conos de señalización', 'Que se sume un nuevo observador autorizado'],
        correct: 1,
        explanation: 'El procedimiento lista como "cambio": "Cambio de equipos de izaje. Cambio de personal. Cambio de accesorios de izaje... La carga no es la prevista", entre otros, que obligan a activar la política de detención de tareas.'
      },
      {
        q: 'Ante un "cambio" detectado en una maniobra de izaje (según el punto 5.4 Gestión del cambio), ¿a quiénes se debe comunicar antes de reanudar la actividad?',
        options: ['Solo al operador del equipo', 'Al Jefe de Obra y al Comitente', 'Únicamente al departamento de compras', 'A ningún superior, se resuelve en el momento por el señalero', 'Solo al personal de logística'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se debe activar la política de detención de tareas y comunicar al Jefe de Obra y al Comitente; no se podrá reanudar la actividad hasta tanto no se autorice con un nuevo plan."'
      },
      {
        q: 'Al desplegar los estabilizadores mecánicos de una grúa, ¿dónde debe situarse el operador para bajar el brazo y sacar el bulón de seguridad?',
        options: ['Siempre delante del brazo de la grúa', 'Siempre a un lado del brazo de la grúa, nunca delante', 'Debajo del brazo de la grúa', 'A cualquier distancia, no es relevante', 'Detrás de la cabina únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para realizar esta operación debe situarse siempre a un lado del brazo de la grúa, nunca delante."'
      },
      {
        q: '¿Está permitido dejar caer los estabilizadores mecánicos poniendo el brazo de carga en posición empinada?',
        options: ['Sí, es el método recomendado para ahorrar tiempo', 'No, está prohibido dejar caer los estabilizadores de esa manera', 'Sí, solo si el terreno es blando', 'Sí, si el operador tiene experiencia', 'Solo está permitido en emergencias'],
        correct: 1,
        explanation: 'El procedimiento indica: "Está prohibido dejar caer los estabilizadores poniendo el brazo de carga en posición empinada."'
      },
      {
        q: 'Para manipular cargas suspendidas desde el punto de izaje hasta el destino final, ¿cuántas sogas guía se recomienda utilizar como mínimo?',
        options: ['Ninguna, no son necesarias', 'Una, aunque se recomiendan dos cuando sea posible', 'Tres como mínimo', 'Cuatro, una por cada esquina de la carga', 'Solo si la carga supera los 1000 kg'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando resulte posible, utilizar dos sogas guía (o una como mínimo) para manipular las cargas suspendidas desde el punto de izaje hasta el punto final de destino de la carga."'
      },
      {
        q: '¿Hasta que se verifique lo contrario, cómo se debe considerar siempre a una línea eléctrica durante maniobras de izaje?',
        options: ['Como desenergizada por defecto', 'Como energizada', 'Como fuera de servicio', 'Como propiedad del Comitente únicamente', 'Como de baja prioridad'],
        correct: 1,
        explanation: 'El procedimiento indica expresamente: "NOTA IMPORTANTE: Toda línea eléctrica se considera como energizada hasta tanto se verifique lo contrario."'
      },
      {
        q: 'Si un equipo de izaje llega a tocar accidentalmente una línea eléctrica energizada y el operador no puede separar el equipo, ¿qué debe hacer?',
        options: ['Bajar de la cabina de inmediato para pedir ayuda', 'Permanecer en la cabina hasta tanto se desenergice la línea', 'Tocar el chasis del equipo para verificar si hay corriente', 'Hacer sonar la bocina y esperar en el suelo', 'Cortar el contacto eléctrico manualmente con una herramienta metálica'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de que esto no sea posible, el operador debe permanecer en la cabina hasta tanto se desenergice la línea."'
      },
      {
        q: '¿Qué característica distintiva tienen los equipos tiendetubos (tractores de pluma lateral) según el procedimiento?',
        options: ['Solo pueden izar cargas livianas menores a 50 kg', 'Tienen un diseño que les permite el giro de 360° y trabajar en cualquier posición', 'No requieren certificación del operador', 'Solo se usan para trabajos en altura, nunca para izaje', 'Deben operarse siempre con dos operadores simultáneos en los mandos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Estos equipos tienen un diseño que les permite el giro de 360° y trabajar en cualquier posición."'
      },
      {
        q: '¿Qué deben estar habilitados a certificar, el equipo tiendetubos y su operador, según el procedimiento?',
        options: ['Por el propio fabricante sin intervención externa', 'Por un ente externo habilitado por el OAA, para la capacidad operativa certificada', 'Por el Jefe de Obra únicamente', 'No requieren ningún tipo de certificación', 'Por el Comitente exclusivamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "El equipo y el operador deberán estar certificados por un ente externo habilitados por el OAA, para la capacidad operativa certificada."'
      },
      {
        q: '¿De qué colores deben ser los conos o cadenas utilizados para delimitar las zonas de peligro en una maniobra de izaje?',
        options: ['Verde o azul', 'Naranja o rojos', 'Blanco o negro', 'Amarillo fluorescente únicamente', 'Cualquier color, no está especificado'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se debe usar señalización por medio de cintas plásticas o extensibles y/o cadenas con conos color naranja o rojos para advertir a las personas y demarcar los límites de las áreas/zonas de peligro."'
      },
      {
        q: 'Al ascender o descender de la grúa, hidrogrúa o tiendetubos, ¿qué se debe respetar siempre?',
        options: ['Los tres puntos de apoyo en escaleras, manteniendo las manos libres de objetos', 'El uso de un arnés anticaídas obligatorio', 'La presencia de un vigía adicional', 'El uso exclusivo de la escalera lateral izquierda', 'Ninguna medida en particular, es a criterio del operador'],
        correct: 0,
        explanation: 'El procedimiento indica: "En el caso del ascenso y descenso de la grúa / hidrogrúa / tiendetubos siempre se deben respetar los tres puntos de apoyo en escaleras, manteniendo las manos libres de objetos."'
      },
      {
        q: '¿Está permitido saltar desde la cabina de la grúa, hidrogrúa o tiendetubos directamente al piso?',
        options: ['Sí, si la altura es menor a un metro', 'No, siempre se debe utilizar la escalera de acceso al equipo', 'Sí, en caso de apuro', 'Solo si el operador usa calzado de seguridad', 'Sí, siempre que no haya nadie observando'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se podrá saltar desde la grúa / hidrogrúa / tiendetubos al piso, siempre se utilizará la escalera de acceso al equipo."'
      },
      {
        q: '¿Qué debe evitarse siempre que sea posible respecto al uso de equipos de izaje para transferir personas?',
        options: ['El uso de barquillas certificadas', 'El izaje de personas en general, debiendo reevaluarse la necesidad en cada ocasión', 'El uso de señalero', 'El uso de más de un equipo simultáneo', 'El uso de sogas guía'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deberá evitar el izaje de personas siempre que sea posible. La necesidad de usar equipos de izaje para transferir, levantar o descender personas debe ser reevaluada en cada ocasión."'
      },
      {
        q: '¿Qué está prohibido respecto al levantamiento o descenso de personas sobre la carga?',
        options: ['Está permitido si la persona usa arnés', 'Está prohibido el levantamiento/descenso de personas sobre la carga, colgadas de esta o del gancho', 'Está permitido solo para tareas de emergencia', 'Está permitido si lo autoriza el Comitente', 'Está permitido en distancias cortas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Está prohibido el levantamiento/descenso de personas sobre la carga, colgadas a esta o del gancho."'
      },
      {
        q: 'Si una carga queda suspendida por una demora inevitable, ¿qué se debe hacer?',
        options: ['Dejarla sin supervisión y continuar con otra tarea', 'Trabar los controles, y si queda suspendida, señalizar y acordonar el sitio', 'Bajarla de inmediato sin control', 'Desconectar el gancho para liberar el equipo', 'Retirar las barreras de seguridad del área'],
        correct: 1,
        explanation: 'El procedimiento indica: "Nunca se debe dejar una carga suspendida. Si una breve demora es inevitable, se deben trabar los controles. Si por algún motivo la carga quedara suspendida, se deberá señalizar y acordonar el sitio."'
      },
      {
        q: '¿Qué norma IRAM se referencia específicamente para la seguridad en equipos de izaje?',
        options: ['IRAM 3626', 'IRAM 3923', 'IRAM 3622-1', 'IRAM 3610', 'IRAM 14001'],
        correct: 1,
        explanation: 'Entre las referencias figura: "Norma IRAM 3923: Seguridad en equipos de izaje."'
      },
      {
        q: '¿Qué anexo del procedimiento corresponde a la Medición de Viento?',
        options: ['OPS-PO-GEN N°002-01', 'OPS-PO-GEN N°002-02', 'OPS-PO-GEN N°002-03', 'OPS-PO-GEN N°002-04', 'OPS-PO-GEN N°015-04'],
        correct: 1,
        explanation: 'Entre los anexos figura: "OPS-PO-GEN Nº002-02: Medición de Viento."'
      },
      {
        q: '¿Qué se debe verificar respecto a los elementos de amarre de la carga (cadenas, sogas, flejes) antes de levantarla?',
        options: ['Que estén totalmente liberados, para evitar cualquier tipo de enganche o traba', 'Que estén pintados con el color de la empresa', 'Que tengan menos de un año de antigüedad', 'Que coincidan con el peso del vehículo', 'No se menciona ninguna verificación al respecto'],
        correct: 0,
        explanation: 'El procedimiento indica: "La carga no debe levantarse hasta tanto se haya verificado que todos los elementos de amarre que pueda traer incorporados (cadenas, sogas, flejes, etc.) estén totalmente liberados, para evitar cualquier tipo de enganche o traba."'
      },
      {
        q: '¿Dónde se debe centrar el gancho respecto a la carga, para que se mantenga equilibrada al elevarla?',
        options: ['En cualquier punto accesible de la carga', 'Sobre el centro de gravedad de la carga', 'En el punto más alto de la carga únicamente', 'En el extremo más liviano de la carga', 'No es necesario centrarlo si hay sogas guía'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se debe centrar el gancho sobre el centro de gravedad de la carga para que se mantenga equilibrada y no se balancee al elevarla."'
      }
    ]
  },
  {
    id: 'com001',
    name: 'OPS-PO-COM N° 001 - Comisionado',
    color: '#e74c3c',
    questions: [
      {
        q: 'Según la definición del procedimiento, ¿qué significa la sigla SIPCOPS?',
        options: ['Sistema Integrado de Precomisionado y Comisionado OPS', 'Sistema Interno de Planificación y Control de Obras SSUB', 'Sistema de Inspección y Puesta en marcha de Comisionado OPS', 'Software Integrado de Procesos y Comisionado de Plantas OPS', 'Sistema Integrado de Protección y Control de Operaciones y Seguridad'],
        correct: 0,
        explanation: 'El procedimiento define: "SIPCOPS: Sistema Integrado de Precomisionado y Comisionado OPS."'
      },
      {
        q: '¿Qué etapa concluye con la terminación mecánica de las unidades y prepara la instalación para el Comisionado del Proyecto?',
        options: ['Precomisionado (Precomm)', 'Puesta en Marcha', 'Comisionado (Comm)', 'Completamiento Mecánico', 'Hand Over to Operations'],
        correct: 0,
        explanation: 'Según la definición de Precomisionado: "Esta fase concluye con la terminación mecánica de las unidades (equipos y Sistemas) y prepara la instalación para el Comisionado del Proyecto."'
      },
      {
        q: '¿Quién es responsable de armar y confeccionar los dossiers de Precomisionado y Comisionado, según el punto 4 (Responsabilidades)?',
        options: ['Departamento de Calidad / COMM', 'Jefe de Obra', 'Supervisores', 'Técnicos en Seguridad', 'Operarios'],
        correct: 0,
        explanation: 'El cuadro de responsabilidades indica que el Departamento de Calidad/COMM debe "Armar y confeccionar los dossiers de Precomisionado y Comisionado."'
      },
      {
        q: 'Durante la etapa de ejecución (5.3), ¿bajo qué condición el CONTRATISTA comienza las tareas de Comisionado de un Subsistema?',
        options: ['A partir de la condición READY FOR COMMISSIONING del subsistema, con supervisión de la COMPAÑÍA', 'Cuando el cliente lo solicite por escrito, sin supervisión', 'Automáticamente al finalizar el montaje mecánico', 'Solo si se usa la herramienta SIPCOPS', 'Luego de la Puesta en Marcha del sistema completo'],
        correct: 0,
        explanation: 'El texto indica: "a partir de la condición de READY FOR COMMISSIONING del SUBSISTEMA, el CONTRATISTA comenzará con el desarrollo de las tareas de COMISIONADO de dicho SUBSISTEMA en campo, con supervisión de la COMPAÑÍA."'
      },
      {
        q: '¿Qué certificado establece que "ningún ítem pendiente afecta la operación, la seguridad o la realización de actividades de START UP"?',
        options: ['READY FOR START UP', 'HAND OVER TO OPERATIONS', 'COMMISSIONING COMPLETION', 'Punch List C', 'Status Index'],
        correct: 0,
        explanation: 'En el punto 5.6: "El certificado READY FOR START UP establece que:... Ningún ítem pendiente afecta la operación, la seguridad o la realización de actividades de START UP."'
      },
      {
        q: 'Según las recomendaciones de seguridad (5.7.4), ¿con qué frecuencia debe realizarse la charla indicando en qué condición se encuentra la planta?',
        options: ['Diaria, de 5 minutos', 'Semanal, de 15 minutos', 'Solo al inicio del comisionado', 'Mensual, de 30 minutos', 'Únicamente ante un evento no deseado'],
        correct: 0,
        explanation: 'El procedimiento indica: "Realizar una charla de 5 minutos diaria indicando en qué condición se encuentra la planta."'
      },
      {
        q: '¿Qué procedimiento se debe aplicar, según el rol de llamada, en caso de un evento no deseado durante el Comisionado?',
        options: ['OPS-PG N°007 - Plan de respuesta ante emergencia', 'OPS-MGI - Manual de Sistema de Gestión Integrado', 'OPS-PO-COM N°001-09 - Inertización', 'OPS-PO-COM N°001-11 - Acta RFSU', 'OPS-PG N°001 - Permiso de trabajo'],
        correct: 0,
        explanation: 'El texto indica: "Aplicar rol de llamada en caso de un evento no deseado, cumpliendo con el procedimiento OPS-PG Nº007 - Plan de respuesta ante emergencia."'
      },
    ]
  },
  {
    id: 'du001',
    name: 'OPS-PO-DU N° 001 - Detección de Utilidades Enterradas',
    color: '#16a085',
    questions: [
      {
        q: '¿A qué norma se adaptó el proceso de detección de utilidades enterradas según la Rev.7 de este procedimiento?',
        options: ['ASCE 38-2022', 'API RP 1162', 'ISO 31000', 'OSHA 1926', 'IEC 61508'],
        correct: 0,
        explanation: 'El objetivo del procedimiento incluye: "La adaptación del proceso a la norma ASCE 38-2022."'
      },
      {
        q: '¿Qué significa el nivel de calidad QL-B según este procedimiento?',
        options: ['Detección geofísica (EM / GPR)', 'Información basada en registros existentes', 'Correlación con evidencias visibles en conformes a obra', 'Verificación de interferencia mediante excavación', 'Señal geofísica detectada con GPR sin confirmación'],
        correct: 0,
        explanation: 'Las definiciones indican: "QL-B: Detección geofísica (EM / GPR)."'
      },
      {
        q: 'Según la Regla 1 (Margen de Seguridad), si la zanja a excavar mide 2 metros de ancho, ¿qué ancho total debe cubrir el barrido con el detector?',
        options: ['5 metros (1,5 m extra a cada lado)', '2 metros (igual al ancho de la zanja)', '10 metros', '3 metros', '8 metros'],
        correct: 0,
        explanation: 'El procedimiento indica: "Si el área de estudio de la zanja mide 2 metros de ancho... el barrido con el detector debe cubrir 5 metros de ancho (1.5 metros extra a cada lado)."'
      },
      {
        q: 'Según la Regla 2, ¿con qué tipo de estacas se deben marcar las anomalías encontradas en campo?',
        options: ['Estacas de madera, evitando las de hierro', 'Estacas de hierro pintadas de rojo', 'Varillas metálicas con cinta reflectiva', 'Mojones de hormigón', 'Banderines plásticos únicamente'],
        correct: 0,
        explanation: 'El texto indica: "En campo se estaquearán las anomalías encontradas, con estacas de madera evitándose el uso de estacas de hierro."'
      },
      {
        q: '¿En qué formatos debe entregarse el plano de detección de utilidades (punto 5.4)?',
        options: ['PDF y DWG (CAD), además de planos impresos', 'Solo en papel impreso', 'Únicamente en formato DWG', 'Solo PDF sin planos impresos', 'Excel y Word'],
        correct: 0,
        explanation: 'El punto 5.4 indica: "El plano de detección de utilidades debe entregarse en formatos PDF y DWG (CAD) y planos impresos a una escala adecuada."'
      },
      {
        q: '¿A qué sistema geodésico deben estar vinculados todos los datos, según el punto 5.5 (Georreferenciación)?',
        options: ['WGS84 / POSGAR', 'UTM Zona 20S únicamente', 'Gauss-Krüger Campo Inchauspe', 'Solo coordenadas locales de obra', 'WGS72'],
        correct: 0,
        explanation: 'El punto 5.5 indica: "Todos los datos deben estar vinculados a un sistema geodésico definido (WGS84 / POSGAR)."'
      },
      {
        q: '¿Cada cuánto tiempo se debe realizar la calibración de los Detectores Electromagnéticos, según el punto 5.8?',
        options: ['Cada 365 ± 10 días, o cuando se considere necesario', 'Cada 30 días', 'Cada 6 meses exactos', 'Una sola vez al comprarlos', 'Cada 180 días'],
        correct: 0,
        explanation: 'El punto 5.8 indica: "Esta se realizará cada 365 ± 10 días o cuando se considere necesario."'
      },
      {
        q: 'Según la matriz de riesgos, ¿qué distancia mínima de seguridad se debe mantener respecto a líneas aéreas de MT/BT durante el barrido con el georradar?',
        options: ['Al menos 5 metros', '1 metro', '10 metros', '50 centímetros', '20 metros'],
        correct: 0,
        explanation: 'La matriz de riesgos indica: "Mantener distancia de seguridad de al menos 5 metros respecto a las proyecciones de líneas aéreas de MT/BT tensión con los bastones de topografía elevados."'
      },
    ]
  },
  {
    id: 'duc002',
    name: 'OPS-PO-DUC N° 002 - Carga, transporte, descarga y almacenamiento de cañerías',
    color: '#8e44ad',
    questions: [
      {
        q: 'Según el procedimiento, ¿cuál es la longitud mínima de los estaqueros por lado en el semirremolque?',
        options: ['Un metro y medio (1,50 m) de longitud como mínimo', '50 cm', '3 metros', '2,5 metros', '1 metro exacto'],
        correct: 0,
        explanation: 'El texto indica: "Todos los estaqueros por lado, de un metro y medio (1,50 mts) de longitud como mínimo."'
      },
      {
        q: '¿Qué está terminantemente prohibido usar como ajustador de fajas, según el procedimiento?',
        options: ['Ajustadores excéntricos tipo "perros", cadenas o cables de acero', 'Malacates con trinquete', 'Fajas de fibra sintética', 'Cricket', 'Eslingas certificadas'],
        correct: 0,
        explanation: 'El procedimiento indica: "No se permite el uso de ajustadores excéntricos, tipo ‘perros’, ni cadenas o cables de acero."'
      },
      {
        q: 'Antes de iniciar la descarga de cañerías con Vacuworx, ¿qué se debe hacer obligatoriamente?',
        options: ['La prueba de levantamiento diario, según el manual del equipo y el procedimiento OPS-PO-GEN N°052', 'Solo una inspección visual del equipo', 'Nada, basta con el ATS firmado', 'Calibrar el GPS del equipo', 'Esperar la autorización de Calidad únicamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "NO ESTA PERMITIDO INICIAR LA DESCARGA SIN QUE SE HAYA EFECTUADO LA PRUEBA DE LEVANTAMIENTO DIARIO."'
      },
      {
        q: 'Durante la prueba de levantamiento diario con Vacuworx, ¿cuánto no debe disminuir el vacío en 5 minutos?',
        options: ['Menos del 20%', 'Menos del 50%', 'Menos del 5%', 'Menos del 80%', 'No hay límite definido'],
        correct: 0,
        explanation: 'El texto indica: "Observe el indicador de vacío. El vacío no debe disminuir menos del 20% en 5 minutos."'
      },
      {
        q: '¿Cuál es la composición mínima de la cuadrilla de carga y descarga de cañería?',
        options: ['Un Supervisor/THS y cuatro operarios (1 señalero, 2 sogueros, 1 operador del equipo)', 'Solo un operador y un chofer', 'Dos señaleros y un supervisor', 'Un Jefe de Obra y dos operarios', 'Cinco operarios sin supervisor'],
        correct: 0,
        explanation: 'El texto indica: "La cuadrilla mínima de carga y descarga está compuesta por un Supervisor / THS y cuatro operarios (1 Señalero, 2 sogueros, 1 operador del equipo)."'
      },
      {
        q: 'Antes de comenzar una maniobra de izaje de cañería, ¿qué porcentaje de la capacidad del equipo no debe sobrepasar la carga, según el diagrama de carga?',
        options: ['El 70%', 'El 100%', 'El 50%', 'El 90%', 'El 120% con factor de seguridad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Antes de comenzar la maniobra se verificará el diagrama de carga que el mismo no sobre pase el 70 % de la capacidad del equipo."'
      },
      {
        q: 'Según el almacenamiento y estiba (5.3), ¿cuál es la condición que debe cumplir la cañería acopiada respecto del suelo?',
        options: ['No debe estar en contacto con el suelo', 'Debe apoyarse directamente sobre el suelo nivelado', 'Debe enterrarse parcialmente para estabilidad', 'Puede tocar el suelo si hay menos de 5 tubos', 'No hay restricción al respecto'],
        correct: 0,
        explanation: 'El texto indica: "El acopio se realizará de forma ordenada de tal modo que se pueda acceder libremente a cualquiera de ellos. La cañería no deberá estar en contacto con el suelo."'
      },
      {
        q: '¿Con qué condición climática está prohibido efectuar carga y descarga de cañería, según las precauciones del procedimiento?',
        options: ['Vientos mayores a 40 km/h, hielo, nieve, lluvias intensas o descargas eléctricas atmosféricas', 'Temperaturas superiores a 30°C', 'Humedad relativa mayor al 60%', 'Viento de cualquier intensidad', 'Niebla ligera matutina'],
        correct: 0,
        explanation: 'El procedimiento indica: "No efectuar carga y descarga en condiciones climáticas adversas, con velocidades de viento mayores que 40 km/h, con hielo o nieve, con lluvias intensas o persistentes, con descargas eléctricas atmosféricas."'
      },
      {
        q: '¿Qué deben utilizar los operarios para ascender y descender del semirremolque?',
        options: ['Escaleras extensibles o simples de 3 metros', 'Los propios estaqueros como apoyo', 'Subir trepando por la carga', 'Una soga con nudos', 'Plataforma elevadora hidráulica'],
        correct: 0,
        explanation: 'El texto indica: "Los operarios que participen de la maniobra utilizarán escalera extensible o simple x 3 metros para ascender y descender del semirremolque."'
      },
      {
        q: '¿Qué documento de referencia regula específicamente la operación segura con Vacuworx (dispositivo de elevación por vacío)?',
        options: ['OPS-PO-GEN N°052 - Operación Segura de Dispositivo de Elevación por Vacío', 'OPS-PO-GEN N°002 - Operaciones con equipos de izaje', 'OPS-PO-GEN N°001-05 - Check list elementos de izaje', 'OPS-MGI', 'OPS-PG N°007'],
        correct: 0,
        explanation: 'Las referencias incluyen: "OPS-PO-GEN N.º 052 – Operación Segura de Dispositivo de Elevación por Vacío", agregado específicamente para regular el uso del Vacuworx.'
      },
    ]
  },
  {
    id: 'duc003',
    name: 'OPS-PO-DUC N° 003 - Apertura y limpieza de pista',
    color: '#d35400',
    questions: [
      {
        q: '¿Qué profundidad de extracción se realiza en la tarea de desmonte durante la apertura de pista?',
        options: ['Los primeros 15-20 cm', '5-10 cm', '50-60 cm', '1 metro', 'No se especifica una profundidad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se realizará la extracción de los primeros 15 - 20 cm."'
      },
      {
        q: '¿Qué documentos se deben tener para formular el Acta de Liberación para Apertura de Pista?',
        options: ['EIA autorizado e Informe de Radio Detección visado por Supervisión del Cliente', 'Solo el ATS firmado', 'Únicamente el Check List de equipos', 'El PGA y nada más', 'La Matriz de IAEI solamente'],
        correct: 0,
        explanation: 'El texto indica: "Para formular el Acta de Apertura de Pista se debe contar con: EIA autorizado. Informe de Radio Detección visado por Supervisión del Cliente."'
      },
      {
        q: '¿Para qué debe reservarse exclusivamente el top soil removido, según las condiciones de SSA?',
        options: ['Para la etapa de recomposición del sitio', 'Para rellenar zanjas de otros proyectos', 'Para venderlo como abono', 'Para construir caminos de acceso', 'No tiene restricciones de uso'],
        correct: 0,
        explanation: 'El procedimiento indica: "No se podrá utilizar el top soil para otro fin que no sea en la etapa de recomposición."'
      },
      {
        q: '¿A qué distancia del largo del brazo de la máquina debe mantenerse el vigía/señalero respecto del maquinista?',
        options: ['Una vez y media del largo del brazo por delante de la máquina', 'Exactamente 10 metros', 'Media distancia del brazo', 'El doble del largo del brazo', 'No se especifica'],
        correct: 0,
        explanation: 'El texto indica: "Deberá mantener contacto visual permanente con el maquinista y a una distancia de una vez y media del largo del brazo por delante de la máquina."'
      },
      {
        q: '¿Qué debe hacer el equipo si el vigía debe retirarse del lugar por alguna circunstancia?',
        options: ['Detener las operaciones hasta que el vigía retorne', 'Continuar trabajando con doble precaución', 'Reemplazarlo por cualquier operario sin entrenamiento', 'Avisar por radio y seguir', 'Esperar solo 5 minutos y continuar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Si por alguna circunstancia el vigía debe retirarse, el equipo debe detener las operaciones hasta que retorne."'
      },
      {
        q: 'Según el procedimiento, ¿con qué deben circular siempre la Motoniveladora, Retropala o Pala Cargadora?',
        options: ['Con las luces encendidas', 'Con balizas azules únicamente', 'Sin ningún tipo de señalización adicional', 'Solo de día y con sirena', 'Con bandera roja en el techo'],
        correct: 0,
        explanation: 'El texto indica: "La Motoniveladora, Retropala o Pala Cargadora deberá circular siempre con las luces encendidas."'
      },
      {
        q: '¿Qué normativa es referenciada específicamente para los trabajos de movimiento de suelos y excavaciones a cielo abierto?',
        options: ['Resolución 503/2014', 'Resolución 51/2017', 'Norma ASCE 38-2022', 'Ley 19.587', 'Decreto 911/2016'],
        correct: 0,
        explanation: 'Las referencias incluyen: "Resolución 503/2014 Trabajos de movimiento de suelos, excavaciones manuales o mecánicas a cielo abierto."'
      },
    ]
  },
  {
    id: 'duc004',
    name: 'OPS-PO-DUC N° 004 - Desfile de cañerías',
    color: '#2980b9',
    questions: [
      {
        q: 'Durante la prueba de levantamiento diario con Vacuworx, ¿cuántos centímetros como máximo se debe levantar el material del suelo?',
        options: ['No más de 15 cm', '50 cm', '1 metro', '5 cm', '30 cm'],
        correct: 0,
        explanation: 'El texto indica: "Arranque el motor y aplique vacío a la almohadilla. Lentamente levante el material del suelo no más de 15 cm."'
      },
      {
        q: '¿Qué está totalmente prohibido según el procedimiento de transporte y desfile de caños?',
        options: ['Circular con cargas sueltas en condiciones de terreno con inclinación', 'Usar señalero certificado', 'Confeccionar check-list de aseguramiento de cargas', 'Realizar riego y nivelación de la pista', 'Utilizar bolsas de rafia con arena'],
        correct: 0,
        explanation: 'El procedimiento indica: "Esta totalmente prohibido circular con cargas sueltas en condiciones de terreno que presente inclinación."'
      },
      {
        q: '¿Dónde deben permanecer los operarios durante el izado de cañería, según el procedimiento?',
        options: ['En el terreno, lejos de la línea de fuego y a la vista del supervisor y operador', 'Arriba del camión sosteniendo la carga', 'Dentro de la cabina del camión', 'A un lado del semirremolque sin restricciones', 'Junto al equipo de izaje sin distancia mínima'],
        correct: 0,
        explanation: 'El texto indica: "Nunca se debe realizar el izado con los operarios arriba del camión, estos deben permanecer en el terreno a una distancia lejos de la línea de fuego y a la vista del supervisor y del operador."'
      },
      {
        q: 'Según el prealineado de tuberías, ¿cómo deben quedar desplazadas las costuras longitudinales entre tramos adyacentes?',
        options: ['Desplazadas 90° (perpendicular a la horizontal), entre las 2 y las 10 en sentido horario', 'Alineadas exactamente en la misma posición', 'Desplazadas 180°', 'Sin ningún criterio de rotación', 'Desplazadas 45° únicamente'],
        correct: 0,
        explanation: 'El texto indica: "Los tramos adyacentes deberán estar rotados de manera tal que las costuras longitudinales de la tubería estén desplazadas 90°... entre las 2 y las 10 (sentido horario)."'
      },
      {
        q: '¿Cuál es la velocidad máxima permitida dentro de la traza del ducto, según las condiciones de SSA?',
        options: ['20 km/h', '40 km/h', '60 km/h', '10 km/h', 'No hay límite de velocidad establecido'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deberán respetar las velocidades máximas dentro de la traza del ducto (20Km/h), sectores a paso de hombre."'
      },
      {
        q: '¿Qué instrumento calibrado y certificado se debe usar para medir el viento como factor climático?',
        options: ['Un anemómetro', 'Un barómetro', 'Un GPS diferencial', 'Un detector de gases H2S/LEL', 'Un odómetro'],
        correct: 0,
        explanation: 'El texto indica: "En caso de factor climático Viento, se contará con un anemómetro calibrado y certificado, para realizar las mediciones de viento."'
      },
      {
        q: '¿Qué diámetro de grilletes se menciona para el izaje de cañería en el desfile?',
        options: ['7/8" ó 1"', '1/4" ó 1/2"', '2" ó 3"', '5/16" únicamente', 'No se especifica diámetro'],
        correct: 0,
        explanation: 'El procedimiento específica: "Grilletes de 7/8” ó 1”."'
      },
      {
        q: '¿Qué documento se debe completar como registro del desfile de cañería?',
        options: ['OPS-PO-OB-DUC N°004-01_Desfile de Cañerías', 'OPS-PG N°007', 'OPS-MGI', 'OPS-PO-GEN N°052', 'El ATS únicamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se completará el registro OPS-PO-OB-DUC N°004-01_Desfile de Cañerías."'
      },
    ]
  },
  {
    id: 'duc005',
    name: 'OPS-PO-DUC N° 005 - Cateo y Excavación Manual',
    color: '#27ae60',
    questions: [
      {
        q: 'Según la definición del procedimiento, ¿qué distingue al "Cateo" de la "Excavación Manual"?',
        options: ['El cateo es excavación manual sin intervención de equipos mecánicos, usando herramientas como palas', 'El cateo requiere siempre un martillo neumático', 'El cateo se hace únicamente con grandes equipos mecánicos', 'No hay diferencia entre ambos términos', 'El cateo solo se usa en espacios confinados'],
        correct: 0,
        explanation: 'La definición indica: "Cateo: Excavación manual sin intervención de equipos mecánicos para visualizar interferencias detectadas... Excavación Manual: Excavación con intervención de equipos mecánicos manuales."'
      },
      {
        q: '¿A partir de qué profundidad una excavación se considera "espacio confinado" según este procedimiento?',
        options: ['Más de 1,20 m de profundidad', 'Más de 0,50 m', 'Más de 3 m', 'Más de 5 m', 'Cualquier profundidad se considera espacio confinado'],
        correct: 0,
        explanation: 'La definición indica: "Espacio confinado:... Ejemplo: Excavaciones de más de 1.20m de profundidad."'
      },
      {
        q: 'En una excavación de más de 1,20 m de profundidad sin rampas, ¿cada qué intervalo máximo deben disponerse escaleras de acceso?',
        options: ['No superiores a 7 metros', 'Cada 15 metros', 'Cada 2 metros', 'Cada 20 metros', 'No se requieren escaleras si hay vigía'],
        correct: 0,
        explanation: 'El procedimiento indica: "deberán disponerse escaleras de acceso a intervalos no superiores a 7 metros."'
      },
      {
        q: 'Si se construyen rampas de acceso a la excavación en lugar de escaleras, ¿cuál es la pendiente máxima adecuada?',
        options: ['30°', '60°', '10°', '45°', 'No hay límite de pendiente especificado'],
        correct: 0,
        explanation: 'El texto indica: "En caso de construirse rampas, las mismas deberán ser compactas, con una pendiente adecuada máxima de 30°."'
      },
      {
        q: '¿Qué distancia aproximada debe dejarse entre el borde de la excavación y su delimitación con malla reticulada?',
        options: ['Aproximadamente 1 metro', '5 metros', '10 centímetros', '3 metros', 'No se especifica distancia'],
        correct: 0,
        explanation: 'El procedimiento indica: "se dejará una distancia aproximada de 1 metros entre el borde de la excavación y la delimitación de la misma."'
      },
      {
        q: '¿A partir de qué profundidad de excavación es obligatorio contar con un vigía externo?',
        options: ['Mayor a 1,20 m', 'Mayor a 3 m', 'Mayor a 0,50 m', 'Siempre, sin importar la profundidad', 'Solo en espacios confinados declarados por escrito'],
        correct: 0,
        explanation: 'El texto indica: "Contar con vigía externo al realizar tareas en el interior de una excavación cuando la profundidad de la misma sea mayor a 1,20 m."'
      },
      {
        q: 'Cuando el informe de georradar identifica líneas eléctricas durante un cateo, ¿qué se debe solicitar antes de descubrirlas?',
        options: ['La desvinculación/consignación y etiquetado de los cables a los responsables de la instalación', 'Únicamente notificar a Calidad', 'Esperar 24 horas sin actuar', 'Solicitar un nuevo informe de georradar', 'No se requiere ninguna acción previa'],
        correct: 0,
        explanation: 'El procedimiento indica: "inspección deberá solicitar a los responsables de la instalación la correspondiente desvinculación/consignación y etiquetado de los mismos, para luego realizar la verificación in situ de la ausencia de tensión."'
      },
    ]
  },
  {
    id: 'duc006',
    name: 'OPS-PO-DUC N° 006 - Curvado en frío de cañerías',
    color: '#c0392b',
    questions: [
      {
        q: '¿Qué norma rige la ejecución de las curvas de cañerías en frío según el procedimiento?',
        options: ['ASME B31.4', 'API 1104', 'ASME B31.3', 'ISO 3183', 'AWS D1.1'],
        correct: 0,
        explanation: 'El texto indica: "Las curvas se ejecutarán en todos los casos de acuerdo a lo indicado en la norma ASME B31.4."'
      },
      {
        q: '¿Qué distancia mínima debe dejarse sin curvar en cada extremo del caño?',
        options: ['1,5 metros', '0,5 metros', '3 metros', '50 cm', 'No se especifica'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los extremos de los caños no deben ser afectadas por el curvado y se debe dejar sin curvar 1,5 m en cada extremo del caño."'
      },
      {
        q: 'Tomando como promedio un caño de 12 metros de longitud, ¿en qué tramo se debe desarrollar la curva?',
        options: ['En el largo de los 9 metros centrales del caño', 'En los 12 metros completos', 'Solo en los 3 metros finales', 'En los primeros 6 metros', 'En un tramo de 1 metro en el centro'],
        correct: 0,
        explanation: 'El texto indica: "Tomando como promedio del caño una longitud de 12 m, la curva se debe desarrollar en el largo de los 9 m centrales del caño."'
      },
      {
        q: '¿Cómo deben ser efectuadas las curvas horizontales o verticales de radio mayor a 500 diámetros?',
        options: ['En forma elástica, adaptándose a la irregularidad del terreno o zanja', 'Siempre por doblado mecánico', 'Con aplicación de calor', 'Solo con equipo hidráulico de curvado en caliente', 'No está permitido realizar curvas de ese radio'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todas las curvas horizontales o verticales de radio mayor de 500 diámetros son efectuadas en forma elástica, adaptándose a la irregularidad del terreno o zanja."'
      },
      {
        q: '¿Dentro de qué ángulo respecto al eje neutro de la curva debe colocarse la costura longitudinal del caño?',
        options: ['Dentro de los 15° a cada lado del eje neutro', 'Dentro de los 45°', 'Exactamente a 90°', 'Dentro de los 5°', 'No tiene restricción de posición'],
        correct: 0,
        explanation: 'El texto indica: "la costura longitudinal no deberá ser sometida a esfuerzos de curvado, por lo que la misma deberá colocarse dentro de los 15° a cada lado del eje neutro de la curva."'
      },
      {
        q: '¿Cuál es la Ovalización Máxima Permitida (O.M.P.) según el procedimiento?',
        options: ['Diámetro mayor menos diámetro menor ≤ 5% del diámetro nominal', '≤ 20% del diámetro nominal', '≤ 1% del diámetro nominal', 'No existe límite de ovalización', '≤ 50% del diámetro nominal'],
        correct: 0,
        explanation: 'El procedimiento indica: "O.M.P. = Diámetro mayor – Diámetro menor = (≤ 5 % Diámetro Nominal)."'
      },
      {
        q: 'Los caños con curvatura igual o superior a qué porcentaje del grado máximo permitido deben someterse obligatoriamente a inspección mediante pasaje de calibre interno?',
        options: ['50%', '10%', '90%', '25%', '100% únicamente'],
        correct: 0,
        explanation: 'El texto indica: "Los caños que presenten una curvatura igual o superior al 50% del grado máximo de curvatura permitido... deberán ser sometidos obligatoriamente a inspección mediante pasaje de calibre interno."'
      },
      {
        q: '¿Qué espacio libre mínimo debe dejarse a cada lado de una soldadura circunferencial en tramos de curva?',
        options: ['2 metros', '0,5 metros', '5 metros', '10 metros', 'No se requiere espacio libre'],
        correct: 0,
        explanation: 'El procedimiento indica: "En las curvas de tramos que contengan una soldadura circunferencial, debe ser dejado un espacio libre mínimo de 2 metros a cada lado."'
      },
      {
        q: '¿Con qué método NO está permitido realizar el curvado en frío de la cañería?',
        options: ['Con calentamiento o tratamiento térmico, antes o después del curvado', 'Con maquinaria especializada a temperatura ambiente', 'Mediante golpes previamente determinados y marcados', 'Distribuyendo la curvatura en la mayor longitud posible', 'Usando una curvadora vertical con comandos operacionales'],
        correct: 0,
        explanation: 'El texto indica: "El curvado del caño se debe llevar a cabo sin calentamiento... Para el curvado en frío no se admite ningún tipo de tratamiento térmico, tanto antes como después del curvado."'
      },
      {
        q: 'Según las consideraciones de seguridad, ¿qué tipo y capacidad de matafuego se debe tener disponible?',
        options: ['Tipo ABC de 10 kg', 'Tipo BC de 5 kg', 'Tipo CO2 de 20 kg', 'No se especifica matafuego', 'Tipo A de 2 kg'],
        correct: 0,
        explanation: 'El procedimiento indica: "Contar con matafuego tipo ABC de 10 kg."'
      },
      {
        q: '¿Qué información mínima debe constar en la identificación de los caños curvados?',
        options: ['Número de caño, espesor, longitud, grado de curvatura y tipo de curva', 'Solo el número de colada', 'Únicamente la fecha de fabricación', 'Solo el nombre del operador', 'El precio de compra del caño'],
        correct: 0,
        explanation: 'El procedimiento indica: "En la identificación de los caños debe constar como mínimo: Número de caño, Espesor, Longitud, Grado de curvatura, Tipo de curva."'
      },
    ]
  },
  {
    id: 'duc007',
    name: 'OPS-PO-DUC N° 007 - Procedimiento general de soldadura en ductos',
    color: '#f39c12',
    questions: [
      {
        q: '¿Qué porcentaje de las juntas circunferenciales soldadas se ensayan mediante gammagrafía, según el procedimiento?',
        options: ['El 100% en toda su extensión', 'El 50%', 'Solo el 10% al azar', 'Ninguna, salvo pedido del cliente', 'El 25% de las juntas'],
        correct: 0,
        explanation: 'El texto indica: "La totalidad de las juntas circunferenciales soldadas serán ensayadas en toda su extensión (100%)."'
      },
      {
        q: '¿Cuál es el desalineamiento máximo permitido en juntas circunferenciales a tope del mismo espesor?',
        options: ['2,5 mm', '10 mm', '0,5 mm', '5 mm', 'No se especifica límite'],
        correct: 0,
        explanation: 'El procedimiento indica: "El desalineamiento máximo en juntas circunferenciales a tope del mismo espesor no deberá superar 2.5 mm."'
      },
      {
        q: '¿Cuántas veces se puede reparar como máximo una soldadura defectuosa antes de requerir el corte de la junta?',
        options: ['Solo una vez; si persiste el defecto, la junta debe ser cortada', 'Hasta tres veces sin restricciones', 'Un número ilimitado de veces', 'Nunca se puede reparar, debe cortarse siempre', 'Cinco veces con aprobación de Calidad'],
        correct: 0,
        explanation: 'El texto indica: "Una soldadura defectuosa se puede reparar sólo una vez. De persistir el defecto, la junta debe ser cortada."'
      },
      {
        q: '¿A qué porcentaje máximo de la longitud total de la soldadura se limitan las reparaciones de raíz y de relleno?',
        options: ['20% de la raíz y 30% externo como máximo', '50% de la raíz y 50% externo', '100% en ambos casos', '5% de la raíz únicamente', 'No hay límite de porcentaje'],
        correct: 0,
        explanation: 'El procedimiento indica: "Las reparaciones de soldaduras se limitan al 20% de la raíz y 30% externo de la longitud total de la soldadura como máximo."'
      },
      {
        q: 'Si el defecto de una soldadura tiene una extensión mayor al 30% de la longitud total, ¿qué se debe hacer?',
        options: ['Proceder directamente al corte de la unión', 'Realizar hasta tres reparaciones adicionales', 'Aplicar únicamente líquidos penetrantes', 'Continuar soldando sobre el defecto', 'Notificar solo al cliente sin otra acción'],
        correct: 0,
        explanation: 'El texto indica: "Cuando el defecto tenga una extensión mayor al 30% de la longitud total se precederá directamente al corte de la unión."'
      },
      {
        q: 'Si al detectarse salto de arco se debe reemplazar la cañería por un niple, ¿qué diámetro mínimo debe tener este?',
        options: ['Al menos 1,5 veces el diámetro de la cañería', 'El mismo diámetro exacto', 'La mitad del diámetro de la cañería', '2,5 veces el diámetro', 'No se especifica'],
        correct: 0,
        explanation: 'El procedimiento indica: "de ser necesario, se deberá reemplazar por un niple que tenga como mínimo 1,5 veces el diámetro de la cañería."'
      },
      {
        q: '¿Qué ataque químico se utiliza para verificar que no queden restos de metal de aporte tras remover un salto de arco?',
        options: ['Nital al 10%', 'Ácido clorhídrico al 50%', 'Agua oxigenada', 'Ácido sulfúrico concentrado', 'Nital al 50%'],
        correct: 0,
        explanation: 'El texto indica: "Por medio de un ataque químico con Nital al 10% se identificará que en la zona en cuestión no queden restos de metal de aporte."'
      },
      {
        q: 'Si se interrumpe el proceso de soldadura estando en ejecución, ¿dentro de qué plazo debe completarse desde la tercera pasada en adelante?',
        options: ['Dentro de las 24 hs desde la detención de las actividades', 'Dentro de las 2 horas', 'No hay plazo, puede retomarse cuando se desee', 'Dentro de los 7 días', 'Debe reiniciarse desde cero siempre'],
        correct: 0,
        explanation: 'El procedimiento indica: "deberá completarse la primera y la segunda pasada inmediata, y desde la tercera pasada en adelante dentro de las 24hs desde la detención de las actividades."'
      },
    ]
  },
  {
    id: 'duc008',
    name: 'OPS-PO-DUC N° 008 - Arenado y revestimiento',
    color: '#1abc9c',
    questions: [
      {
        q: '¿Cuál es el grado de limpieza requerido para el arenado, según la Norma SIS?',
        options: ['Sa 2 1/2', 'Sa 1', 'Sa 3', 'St 2', 'No se especifica un grado'],
        correct: 0,
        explanation: 'El procedimiento indica: "El grado de limpieza requerido es Sa 2 1/2 de la Norma SIS."'
      },
      {
        q: '¿Entre qué valores debe estar la rugosidad de la superficie para permitir la adherencia del recubrimiento?',
        options: ['Entre 40 y 110 micrones', 'Entre 5 y 10 micrones', 'Entre 200 y 300 micrones', 'Entre 1 y 5 micrones', 'No se especifica rango'],
        correct: 0,
        explanation: 'El texto indica: "La rugosidad estará entre 40 y 110 micrones, lo que permitirá la adherencia del recubrimiento."'
      },
      {
        q: '¿A qué velocidad de viento se deben suspender los trabajos de aplicación del recubrimiento epóxico?',
        options: ['Cuando supere los 20 km/h', 'Cuando supere los 60 km/h', 'Cuando supere los 5 km/h', 'No se suspenden por viento', 'Cuando supere los 100 km/h'],
        correct: 0,
        explanation: 'El procedimiento indica: "los trabajos de aplicación serán suspendidos cuando la velocidad del viento supere los 20 Km./hora."'
      },
      {
        q: 'Una vez culminada la mezcla del recubrimiento epóxico, ¿en qué plazo máximo debe finalizarse el trabajo de aplicación?',
        options: ['Dentro de un periodo no superior a las 5 horas', 'Dentro de 30 minutos', 'Dentro de 24 horas', 'No hay límite de tiempo', 'Dentro de 1 hora'],
        correct: 0,
        explanation: 'El texto indica: "se deberá comenzar a colocar inmediatamente, para que el trabajo sea finalizado dentro de un periodo no superior a las 5hs."'
      },
      {
        q: '¿Cuánto tiempo mínimo debe transcurrir después de colocada la manta termocontraíble para realizar el ensayo de adherencia?',
        options: ['Como mínimo 24 hs', 'Inmediatamente', '1 hora', '7 días', '5 minutos'],
        correct: 0,
        explanation: 'El procedimiento indica: "El ensayo de adherencia se realizará como mínimo 24hs después de colocada la manta."'
      },
      {
        q: 'Según el ensayo de adherencia, ¿cuál es el valor mínimo aceptable para mantas GTS-65?',
        options: ['76 N/cm', '10 N/cm', '200 N/cm', '100 N/cm', 'No se especifica valor mínimo'],
        correct: 0,
        explanation: 'El texto indica: "Los resultados no son satisfactorios cuando... los valores de adherencia son bajos (menores a 76 N/cm para mantas GTS-65 y 100N/cm para mantas DDX)."'
      },
      {
        q: 'Durante el proceso de arenado, ¿a qué distancia mínima del punto de arenado debe mantenerse el personal que no participa de la tarea?',
        options: ['No menor a 12 metros', 'No menor a 2 metros', 'No menor a 50 metros', 'No hay distancia mínima especificada', 'No menor a 5 metros'],
        correct: 0,
        explanation: 'El procedimiento indica: "se deberá evitar que el personal que no participe en la tarea, no se exponga a la línea de fuego a una distancia no menor de 12 metros del punto de arenado."'
      },
      {
        q: '¿Qué tipo de protección respiratoria deben usar las personas que ejecutan las tareas de arenado?',
        options: ['Respiradores de líneas de aire tipo flujo continuo con capuchón', 'Barbijo quirúrgico simple', 'Ninguna protección especial', 'Protección N95 solamente', 'Máscara de gas con filtro químico básico'],
        correct: 0,
        explanation: 'El texto indica: "Las personas que ejecutan las tareas de arenado usaran los respiradores de líneas de aire del tipo flujo continuo con un capuchón para cubrir la cabeza, cuello, hombros y pecho."'
      },
    ]
  },
  {
    id: 'duc009',
    name: 'OPS-PO-DUC N° 009 - Excavación Mecánica - Ductos',
    color: '#34495e',
    questions: [
      {
        q: '¿Cómo se clasifica un suelo que se considera "flojo, débil y poco compacto"?',
        options: ['Tipo C', 'Tipo A', 'Tipo B', 'Tipo D', 'No existe esa clasificación'],
        correct: 0,
        explanation: 'El procedimiento indica: "Clasificación de los Suelos Tipo C: Flojos, débiles, poco compactos."'
      },
      {
        q: '¿Cuál es la relación de pendiente de talud recomendada para un terreno Tipo A (muy compacto y resistente)?',
        options: ['1/3', '1/2', '1/1', '2/1', 'No requiere talud'],
        correct: 0,
        explanation: 'El texto indica: "Pendientes según tipo de terreno: Tipo A: 1/3 Terrenos muy compactos y resistentes."'
      },
      {
        q: 'Si durante la excavación no se realizó el cateo correspondiente y se detecta una interferencia, ¿a qué distancia mínima de la misma no se permitirá la ejecución de tareas de excavación mecánica?',
        options: ['A una distancia menor a 2 metros', 'A una distancia menor a 10 metros', 'A cualquier distancia, sin restricción', 'A una distancia menor a 50 cm', 'A una distancia menor a 5 metros'],
        correct: 0,
        explanation: 'El procedimiento indica: "Una vez efectuado el cateo y localizada la interferencia, no se permitirá la ejecución de tareas de excavación mecánica a una distancia menor a 2m de la misma."'
      },
      {
        q: '¿A partir de qué profundidad se considera un pozo cabeza como "espacio confinado"?',
        options: ['Mayor a 1,20 m', 'Mayor a 0,50 m', 'Mayor a 3 m', 'Mayor a 5 m', 'Cualquier profundidad'],
        correct: 0,
        explanation: 'El texto indica: "El pozo cabeza que supere la profundidad de 1,20 mts se considera un espacio confinado."'
      },
      {
        q: '¿Cuál es la distancia lateral máxima que puede recorrer una persona dentro de la excavación para llegar a una escalera de acceso y egreso?',
        options: ['7,5 metros', '15 metros', '2 metros', '20 metros', 'No hay límite'],
        correct: 0,
        explanation: 'El procedimiento indica: "Las escaleras de acceso y egreso deberán instalarse de manera que la distancia lateral máxima a recorrer por una persona dentro de la excavación no supere los 7.5m."'
      },
      {
        q: '¿Cuánto debe sobresalir la escalera del borde superior de la excavación?',
        options: ['Un mínimo de 1 metro', '10 cm', '3 metros', 'No debe sobresalir', '50 cm'],
        correct: 0,
        explanation: 'El texto indica: "La escalera deberá estar perfectamente sujetas al borde superior de la excavación, sobresalir de la misma un mínimo de 1 m."'
      },
      {
        q: 'Para líneas eléctricas de hasta 50 KV, ¿cuál es la distancia mínima que debe mantenerse entre éstas y cualquier parte del equipo o la carga?',
        options: ['No menor a 4 metros', 'No menor a 1 metro', 'No menor a 10 metros', 'No menor a 50 cm', 'No menor a 2 metros'],
        correct: 0,
        explanation: 'El procedimiento indica: "Para líneas hasta 50 KV, la distancia entre éstas y cualquier parte del equipo o la carga no deberá ser menor de 4 metros."'
      },
      {
        q: 'Para líneas de más de 50 KV, ¿cómo se calcula la distancia mínima de seguridad?',
        options: ['4 metros más 1 metro por cada KV adicional', 'Siempre 10 metros fijos', '4 metros menos 1 metro por cada KV adicional', 'No se requiere distancia adicional', '2 metros fijos sin importar el voltaje'],
        correct: 0,
        explanation: 'El texto indica: "Para líneas de más de 50 KV, la distancia mínima debe ser de 4 metros más 1 m. por cada KV adicional."'
      },
      {
        q: 'Según las Reglas Generales, ¿quién puede permanecer en el interior de la zanja mientras se está excavando o realizando movimiento de carga?',
        options: ['Ninguna persona', 'Solo el señalero', 'Solo el supervisor', 'El maquinista y un ayudante', 'Cualquier persona autorizada'],
        correct: 0,
        explanation: 'La Regla N°6 indica: "Ninguna persona podrá permanecer en el interior de la zanja cuando se esté excavando o realizando movimiento de carga."'
      },
      {
        q: '¿Qué está terminantemente prohibido según las Reglas Generales del procedimiento?',
        options: ['Que la máquina realice excavaciones en cercanías o cruce por debajo de líneas eléctricas sin limitadores de altura', 'Usar excavadoras para apertura de zanja', 'Contar con un vigía en el lugar de trabajo', 'Realizar charlas de seguridad antes de la tarea', 'Usar conos para delimitar el área'],
        correct: 0,
        explanation: 'La Regla N°7 indica: "Queda Terminantemente Prohibido que la máquina realice excavaciones en cercanías o que cruce por debajo de las líneas eléctricas sin los limitadores de altura o de acercamiento."'
      },
      {
        q: 'En trabajos de excavación superiores a 1,20 metros, ¿qué medición es obligatoria realizar?',
        options: ['Medición de gases', 'Medición de humedad únicamente', 'Medición de ruido ambiental', 'Medición de la velocidad del viento solamente', 'No se requiere ninguna medición adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "En trabajos de excavación superiores a 1,20 metros se deberá realizar medición de gases."'
      },
      {
        q: '¿Qué significa la señal de aviso "PRECAUCIÓN" según el sistema de avisos de seguridad del procedimiento?',
        options: ['Indica una situación de peligro potencial que, de no evitarse, podría resultar en lesiones menores o moderadas', 'Indica una situación de peligro inminente con riesgo de muerte', 'Es informativa y no implica riesgo alguno', 'Indica que el área está completamente segura', 'Solo se usa para maquinaria detenida'],
        correct: 0,
        explanation: 'El procedimiento indica: "PRECAUCIÓN: Indica una situación de peligro potencial, la cual, si no se evita, podría resultar en lesiones menores o moderadas."'
      },
      {
        q: '¿Qué se debe hacer si se detecta contaminación del terreno por hidrocarburos durante las excavaciones?',
        options: ['Notificar de inmediato a SSA y al Cliente', 'Continuar la excavación sin informar a nadie', 'Tapar la zanja inmediatamente sin reportar', 'Solo informar al final de la obra', 'Desechar el material contaminado sin notificación'],
        correct: 0,
        explanation: 'El texto indica: "En caso de que durante las excavaciones se detecte contaminación del terreno por hidrocarburos u otras sustancias, se notificará de inmediato a (SSA) y al CLIENTE."'
      },
      {
        q: '¿Qué grosor aproximado debe tener la cama de arena para apoyar correctamente la tubería en el fondo de la zanja?',
        options: ['Unos 20 cm', '5 cm', '1 metro', '50 cm', 'No se requiere cama de arena'],
        correct: 0,
        explanation: 'El procedimiento indica: "se realizará una cama de arena de unos 20 cm con bolsas de Rafia para poder apoyar la tubería correctamente."'
      },
    ]
  },
  {
    id: 'duc010',
    name: 'OPS-PO-DUC N° 010 - Acondicionamiento de fondo de zanja y bajada de cañería',
    color: '#8e44ad',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento de Acondicionamiento de fondo de zanja y bajada de cañería?',
        options: ['Definir la metodología para que todas las actividades de adecuación de fondo de zanja y bajada de cañería se desarrollen de forma segura', 'Establecer los precios de los materiales de relleno', 'Definir el cronograma de mantenimiento de los tiendetubos', 'Capacitar únicamente a los choferes de camiones', 'Regular el uso de amoladoras en obra'],
        correct: 0,
        explanation: 'El procedimiento establece: "Definir la metodología y los requisitos necesarios para la ejecución de tareas de Adecuación de Fondo de Zanja y Bajada de Cañería... asegurando que todas las actividades se desarrollen de forma segura."'
      },
      {
        q: 'Al detectar la necesidad de retirar obstáculos del fondo de zanja, ¿qué método se prioriza y cuál se evita como último recurso?',
        options: ['Se prioriza el ingreso de una persona a la excavación, evitando el uso de medios mecánicos', 'Se prioriza el retiro con medios mecánicos, evitando como último método que una persona ingrese a la excavación', 'Se prioriza el uso de explosivos controlados', 'Se prioriza dejar el obstáculo en el lugar sin retirarlo', 'Se prioriza el uso de agua a presión únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "se procederá a retirar los mismos con medios mecánicos (excavadora/retroexcavadora) evitando como ultimo método que la persona ingrese a la excavación en particular en los tramos con riesgos de desmoronamientos, colapsos."'
      },
      {
        q: '¿Qué distancia mínima de seguridad deben mantener los operarios que disponen las bolsas de relleno respecto al margen de la excavación?',
        options: ['Al menos 200 mm', 'Al menos 500 mm', 'Al menos 1 metro', 'Al menos 1,5 metros', 'No se especifica ninguna distancia'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los operarios que dispongan las bolsas mantendrán una distancia de seguridad con el margen de la excavación respetando una distancia de seguridad con el mismo de por lo menos 500 mm dependiendo de la condición del terreno."'
      },
      {
        q: '¿Qué distancia de seguridad deben respetar los vehículos livianos que distribuyen bolsas a lo largo de la zanja?',
        options: ['Al menos 1 metro', 'Al menos 2 metros', 'Al menos 3 metros', 'Al menos 5 metros', 'No se especifica ninguna distancia'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las bolsas se distribuirán a lo largo de la zanja en vehículos livianos, los cuales deberán respetar una distancia de seguridad de por lo menos 2 metros dependiendo de las condiciones del terreno."'
      },
      {
        q: 'Durante el desplazamiento de la cañería suspendida, ¿qué está determinadamente prohibido?',
        options: ['Circular por debajo de la columna en suspensión', 'Usar tacos de madera como apoyo', 'Participar con más de un equipo de izaje', 'Usar chalecos reflectivos', 'Detener la maniobra ante una anomalía'],
        correct: 0,
        explanation: 'El procedimiento indica: "estará determinadamente prohibido circular por debajo de la columna en suspensión y se deberá mantener una distancia de seguridad."'
      },
      {
        q: '¿Qué deben estar previamente para evitar que la columna de cañería caiga al piso o sufra tensión excesiva durante la bajada?',
        options: ['Los tiendetubos y carros de bajada deben estar certificados y chequeados previamente', 'Los operarios deben tener más de 10 años de antigüedad', 'El clima debe ser soleado obligatoriamente', 'La zanja debe estar completamente seca', 'Debe haber un médico presente en el lugar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los tiendetubos con carros de bajada deberán estar certificados y chequeados previamente, para evitar la tensión excesiva de la columna o evitar que la misma se pudiera caer al piso dañando el revestimiento."'
      },
      {
        q: 'Según las consideraciones de SSA, ¿qué distancia mínima de seguridad deben respetar los equipos de izaje dependiendo de las condiciones del terreno?',
        options: ['1 metro', '2 metros', '3 metros', '5 metros', '10 metros'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los equipos de izaje deberán respetar una distancia mínima de seguridad de 2 metros dependiendo de las condiciones del terreno."'
      },
      {
        q: '¿Dónde está prohibido que los operadores queden expuestos bajo ninguna circunstancia?',
        options: ['Entre el caño y el zanjeo', 'Dentro de la cabina del tiendetubos', 'En el camión de transporte', 'En la oficina de obra', 'En ningún lugar en particular, no se menciona'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los operadores de la tarea bajo ninguna circunstancia deben quedar expuestos entre el caño y el zanjeo."'
      },
      {
        q: '¿A quién puede delegar el supervisor de izaje la dirección de la maniobra de bajada de cañería?',
        options: ['A cualquier operario disponible', 'Solo a otro supervisor de izaje de relevante experiencia en la materia', 'Al chofer del camión de transporte', 'No puede delegarse bajo ninguna circunstancia', 'Al técnico en seguridad únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "La dirección de esta maniobra deberá ser realizada por el supervisor de izaje, de probada experiencia y conocimiento técnico del trabajo, y solo podrá ser delegada por el supervisor a otro supervisor de izaje de relevante experiencia en la materia."'
      },
      {
        q: '¿En qué condiciones no debe utilizarse el detector de fallas de revestimiento, según las condiciones de seguridad obligatorias?',
        options: ['En presencia de música ambiental', 'En atmósferas inflamables, cerca de combustible o donde un arco o chispa pueda dar lugar a una explosión o incendio', 'Durante el horario de almuerzo', 'En presencia del supervisor', 'En días soleados'],
        correct: 1,
        explanation: 'El procedimiento indica: "No utilizar este instrumento en condiciones y entornos peligrosos, por ejemplo, en cualquier atmósfera inflamable, cerca de combustible o en la que un arco o una chispa puedan dar lugar a una explosión o incendio."'
      },
      {
        q: '¿Qué elemento de seguridad se debe utilizar para operar el detector de fallas de revestimiento en posiciones elevadas o inestables?',
        options: ['Un casco reforzado únicamente', 'Un arnés de seguridad adecuado', 'Guantes de nitrilo', 'Botas dieléctricas', 'No se requiere ningún elemento adicional'],
        correct: 1,
        explanation: 'El procedimiento indica: "No utilizar el instrumento en posiciones precarias, inestables o elevadas desde las que pueda caer a no ser que utilice un arnés de seguridad adecuado."'
      },
      {
        q: '¿Quién debe estar excluido de operar el detector de fallas de revestimiento por razones de seguridad personal?',
        options: ['Una persona con marcapasos implantado', 'Una persona zurda', 'Una persona con más de 40 años', 'Una persona con experiencia en soldadura', 'Una persona con casco de seguridad'],
        correct: 0,
        explanation: 'El procedimiento indica: "No utilice este instrumento si tiene implantado un marcapasos."'
      }
    ]
  },
  {
    id: 'duc011',
    name: 'OPS-PO-DUC N° 011 - Pretapada - Tapada',
    color: '#16a085',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento de Pretapada - Tapada?',
        options: ['Definir la metodología y requisitos para la ejecución de tareas de pretapada y tapada, asegurando que se desarrollen de forma segura', 'Establecer el precio de los materiales de relleno', 'Capacitar a los choferes en manejo defensivo', 'Regular el uso de amoladoras', 'Definir el cronograma de entrega del proyecto'],
        correct: 0,
        explanation: 'El procedimiento establece: "Definir la metodología y los requisitos necesarios para la ejecución de tareas de pretapada y tapada... asegurando que todas las actividades se desarrollen de forma segura."'
      },
      {
        q: '¿Qué condición debe cumplirse antes de que el maquinista comience a trabajar según el procedimiento de Pretapada - Tapada?',
        options: ['Debe contar con un señalero designado', 'Debe tener más de 10 años de antigüedad', 'Debe estar acompañado por el gerente de proyecto', 'Debe trabajar sin supervisión alguna', 'Debe completar primero el check list mensual'],
        correct: 0,
        explanation: 'El procedimiento indica: "Maquinista no podrá comenzar con los trabajos hasta contar con un señalero designado."'
      },
      {
        q: '¿A qué distancia mínima del equipo debe posicionarse el señalero, dentro de la visual del operador, durante las tareas de relleno?',
        options: ['1 metro', '2 metros', '3 metros', '5 metros', 'No se especifica distancia'],
        correct: 1,
        explanation: 'El procedimiento indica: "El señalero deberá posicionarse siempre dentro de la visual del operador tomando el resguardo de no acercarse a menos de 2mts del equipo."'
      },
      {
        q: '¿Qué velocidad máxima de circulación en picada se debe respetar en la pista de ductos según las condiciones de SSA?',
        options: ['10 Km/h', '20 Km/h', '30 Km/h', '40 Km/h', '60 Km/h'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deberán respetar las velocidades máximas para circular en la pista de ductos (velocidad de circulación en picada 20Km/h), sectores a paso de hombre."'
      },
      {
        q: '¿Con qué debe contar todo el personal en el lugar de trabajo según las condiciones de SSA de este procedimiento?',
        options: ['Solo casco de seguridad', 'Todos los elementos de protección personal dentro del área de trabajo', 'Únicamente calzado de seguridad', 'Solo protección auditiva', 'No se exige EPP en esta tarea'],
        correct: 1,
        explanation: 'El procedimiento indica: "El personal deberá usar durante todas las actividades, dentro del área de trabajo, todos los elementos de protección personal."'
      },
      {
        q: '¿Qué se debe realizar antes del inicio de la actividad, destacando los riesgos más significativos de las tareas?',
        options: ['Una charla de 5 minutos, revisando y revalidando el ATS específico', 'Una reunión mensual de resultados', 'Un examen médico a todo el personal', 'Una capacitación de un día completo', 'Nada en particular, se procede directamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se realizará una charla de 5 minutos, donde se deberá resaltar los riesgos más significativos de las tareas a realizar. Se procederá a revisar y revalidar el ATS específico."'
      },
      {
        q: '¿Qué debe conocer y tener a su alcance todo el personal involucrado en la tarea de pretapada y tapada?',
        options: ['El organigrama completo de la empresa', 'El Rol de Llamadas, contando con los roles de contingencia en el lugar', 'El presupuesto del proyecto', 'El manual del fabricante de la retroexcavadora únicamente', 'Nada en particular'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todo el personal deberá conocer y tener a su alcance el Rol de Llamadas. Se debe contar en el lugar con los roles de contingencia."'
      },
      {
        q: '¿Con qué debe contar el frente de trabajo durante las tareas de pretapada y tapada, según las condiciones de SSA?',
        options: ['Con un extintor', 'Con un generador eléctrico de respaldo', 'Con una grúa adicional', 'Con un comedor móvil', 'No se menciona ningún elemento adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se contará con extintor en el frente de trabajo."'
      }
    ]
  },
  {
    id: 'duc012',
    name: 'OPS-PO-DUC N° 012 - Cruce de camino primario, secundario y/o alternativo',
    color: '#d35400',
    questions: [
      {
        q: 'En el procedimiento de Cruce de Camino, ¿qué indica la señal de advertencia de "PELIGRO"?',
        options: ['Una situación de peligro inminente que, de no evitarse, resultará en lesiones graves o la muerte', 'Una recomendación de uso de casco', 'Un aviso meramente informativo sobre el clima', 'Una situación menor sin riesgo real', 'Un recordatorio de horario de trabajo'],
        correct: 0,
        explanation: 'El procedimiento indica: "PELIGRO: Indica una situación de peligro inminente, la cual, si no se evita, resultará en lesiones graves o en la muerte."'
      },
      {
        q: '¿Qué indica la señal de "ADVERTENCIA" según el sistema de avisos de seguridad del procedimiento?',
        options: ['Una situación de peligro potencial que, de no evitarse, podría resultar en lesiones graves o la muerte', 'Que la tarea ya ha finalizado', 'Que no existe ningún riesgo en el área', 'Que se debe aumentar la velocidad de circulación', 'Que el equipo está fuera de servicio'],
        correct: 0,
        explanation: 'El procedimiento indica: "ADVERTENCIA: Indica una situación de peligro potencial, la cual, si no se evita, podría resultar en lesiones graves o en la muerte."'
      },
      {
        q: '¿Qué velocidad máxima de circulación se señaliza en los cruces de camino, según el punto de señalización?',
        options: ['10 Km/h', '20 Km/h', '30 Km/h', '40 Km/h', '50 Km/h'],
        correct: 1,
        explanation: 'El procedimiento indica: "Implementación de conos, cinta y estaca de delimitación, cartelería de desvío, velocidad máxima 20Km, hombres trabajando, etc."'
      },
      {
        q: '¿A qué distancia de cada lado del ducto se debe señalizar para determinar el límite máximo de proximidad al caño en operación durante la excavación mecánica?',
        options: ['1 metro', '2 metros', '3 metros', '4 metros', '5 metros'],
        correct: 1,
        explanation: 'El procedimiento (punto 5.5) indica que en situaciones similares de excavación con interferencias se señaliza "a 2 metros de cada lado del ducto con estacas y cintas, determinando así el límite máximo de proximidad al caño en operación para ejecutar la excavación con medios mecánicos" (criterio aplicado en los cruces).'
      },
      {
        q: '¿Qué elemento de protección personal es obligatorio para todo el personal en el lugar de trabajo del cruce de camino?',
        options: ['Únicamente botas de lluvia', 'El equipo completo de seguridad reglamentario: casco, anteojos, ropa ignífuga, calzado de seguridad y guantes', 'Solo un chaleco reflectivo', 'Solo protección auditiva', 'Ningún EPP es obligatorio en esta tarea'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el lugar el personal deberá usar durante todas las actividades, dentro del área de trabajo, el equipo completo de seguridad reglamentario: casco de seguridad, anteojos de seguridad, ropa de trabajo ignífuga, calzado de seguridad, guantes."'
      },
      {
        q: '¿Qué debe hacer siempre el operador de la excavadora antes de realizar cualquier maniobra, según las consideraciones de SSA?',
        options: ['Una inspección de 360° para chequear que no haya presencia de personas ni obstáculos', 'Encender la radio para escuchar música', 'Avisar únicamente al cliente', 'Detener el motor por 5 minutos', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "El operador debe realizar una inspección 360° para chequear que no hay presencia de personas ni cualquier obstáculo antes de realizar cualquier maniobra."'
      },
      {
        q: '¿Dónde debe ubicarse siempre el vigía para que el maquinista pueda observarlo?',
        options: ['Detrás de la máquina, fuera de la vista del operador', 'En una posición donde el maquinista pueda observarlo', 'Dentro de la cabina del equipo', 'A más de 50 metros de distancia', 'No se especifica ninguna posición'],
        correct: 1,
        explanation: 'El procedimiento indica: "El vigía siempre debe ubicarse en una posición donde el maquinista pueda observarlo."'
      },
      {
        q: 'Durante la maniobra de bajada de cañería en el cruce de camino, ¿está permitido que un operario permanezca en la zanja?',
        options: ['Sí, siempre que use casco', 'No, ningún operario podrá permanecer en la zanja mientras se ejecuta la maniobra de bajada', 'Sí, solo el supervisor puede permanecer', 'Sí, hasta un máximo de dos personas', 'Solo está permitido de noche'],
        correct: 1,
        explanation: 'El procedimiento indica: "Ningún operario podrá permanecer en la zanja mientras se ejecuta la maniobra de bajada."'
      },
      {
        q: '¿Quién puede permanecer en el lugar de trabajo durante la ejecución del cruce de camino, según las consideraciones de SSA?',
        options: ['Cualquier persona que transite por la zona', 'Solo el personal destinado y autorizado para realizar dicha tarea', 'Solo los visitantes del cliente', 'Todo el personal de la obra sin excepción', 'Solo el personal con más antigüedad'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el lugar de trabajo sólo debe permanecer el personal destinado y autorizado para realizar dicha tarea."'
      },
      {
        q: 'Durante el volcado de arena para la tapada final en el cruce de camino, ¿qué rol es indispensable que acompañe al operador?',
        options: ['Un señalero vigía que identifique al operador la distancia de la máquina a la zanja', 'Un médico de guardia', 'Un representante del cliente únicamente', 'Un segundo camión de apoyo', 'No se requiere ningún acompañante'],
        correct: 0,
        explanation: 'El procedimiento indica: "siempre se deberá contar con señalero vigía que identificará al operador la distancia de la máquina a la zanja."'
      },
      {
        q: 'Ante una emergencia durante el cruce de camino, ¿quién debe brindar la asistencia primaria al herido?',
        options: ['Cualquier operario disponible, sin importar su formación', 'Personal especializado, proporcionando ayuda solo si fuere necesario', 'Únicamente el chofer del camión', 'El cliente exclusivamente', 'Nadie, se espera a los servicios de emergencia externos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se realizará asistencia primaria al herido (quien brinde primeros auxilios al accidentado será personal especializado, proporcionar ayuda solo si fuere necesario)."'
      },
      {
        q: 'Ante una emergencia durante el cruce de camino, ¿qué deben hacer todos los operarios una vez evacuada el área?',
        options: ['Dirigirse al Punto de Reunión', 'Continuar trabajando en otro sector', 'Retirarse a sus domicilios directamente', 'Esperar nuevas instrucciones dentro de la zanja', 'Ir a buscar las herramientas abandonadas'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todo el personal se dirigirá al Punto de Reunión."'
      }
    ]
  },
  {
    id: 'duc013',
    name: 'OPS-PO-DUC N° 013 - Cruce con interferencias existentes',
    color: '#2980b9',
    questions: [
      {
        q: 'Al descubrir una cañería existente en un cruce con interferencias, ¿qué grados de la cañería deben quedar expuestos durante la excavación manual?',
        options: ['90°', '180°', '270°', '360°', 'No es necesario exponerla completamente'],
        correct: 3,
        explanation: 'El procedimiento indica: "se continua con la excavación manual hasta descubrir la totalidad del caño existente en el ancho de la excavación a realizar, debiendo quedar expuesto los 360° grados."'
      },
      {
        q: '¿A qué distancia de cada lado del ducto existente se señaliza para determinar el límite máximo de proximidad al ejecutar la excavación con medios mecánicos?',
        options: ['1 metro', '2 metros', '3 metros', '4 metros', '5 metros'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se señalizará a 2 metros de cada lado del ducto con estacas y cintas, determinando así el límite máximo de proximidad al caño en operación para ejecutar la excavación con medios mecánicos."'
      },
      {
        q: '¿De qué materiales deben ser las protecciones mecánicas que se colocan sobre las interferencias descubiertas, para evitar dañar el revestimiento?',
        options: ['Tablas lisas sin clavos ni insertos metálicos', 'Chapas metálicas con bordes filosos', 'Hormigón armado sin recubrimiento', 'Cadenas de acero expuesto', 'Ninguna protección es necesaria'],
        correct: 0,
        explanation: 'El procedimiento indica: "Las protecciones mecánicas serán con tablas lisas sin clavos o insertos metálicos que puedan dañar el revestimiento, en toda la longitud descubierta."'
      },
      {
        q: '¿Qué ancho mínimo lateral y por debajo se debe ampliar en la segunda etapa de excavación manual respecto a la instalación existente?',
        options: ['Un radio mínimo de 1 metro', 'Un radio mínimo de 2 metros', 'Un radio mínimo de 3 metros', 'Un radio mínimo de 4 metros', 'No se especifica un radio mínimo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se continuará en una segunda etapa con la excavación manual para poder ampliar en un radio mínimo de 2 metros a la instalación hacia los laterales y por debajo."'
      },
      {
        q: '¿Qué luz libre mínima debe mantenerse entre el TOP del ducto a instalar y el BOP de la interferencia existente?',
        options: ['0,5 metros', '1 metro', '1,5 metros', '2 metros', 'No se especifica ninguna distancia'],
        correct: 1,
        explanation: 'El procedimiento indica: "La cañería se instalará por debajo de la interferencia existente, manteniendo una luz libre entre el TOP del ducto a instalar y el BOP de la interferencia existente de al menos de 1 m."'
      },
      {
        q: '¿A qué franja de seguridad del oleoducto no se puede realizar ningún trabajo sin presencia de personal o autorización de inspección?',
        options: ['1 metro a ambos lados', '2 metros a ambos lados', '3 metros a ambos lados', '5 metros a ambos lados', 'No se especifica ninguna franja'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se podrá realizar ningún trabajo dentro de la franja de seguridad del oleoducto, 2,00 metros a ambos lados del mismo, sin presencia de personal o autorización de inspección."'
      },
      {
        q: '¿Qué se debe evaluar antes de ejecutar la tarea de empalme en los pozos cabeza, considerando el entorno de trabajo?',
        options: ['La condición de los pozos cabeza teniendo en cuenta consideraciones de espacio confinado', 'El color del mameluco de los operarios', 'El precio del material de soldadura', 'La marca del equipo de soldadura', 'No se requiere ninguna evaluación adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Previo a la ejecución de la tarea de empalme, se deberá evaluar la condición de los pozos cabezas teniendo en cuenta las consideraciones de trabajos dentro de un espacio confinado."'
      },
      {
        q: 'Durante la maniobra de bajada de cañería en el cruce con interferencias, ¿con qué tipo de comunicación coordinan supervisor y maquinistas?',
        options: ['Con radio tipo Handy, indicando movimientos en forma lenta', 'Únicamente con señas manuales sin radio', 'Con bocinas del vehículo', 'Con mensajes de texto', 'No se requiere comunicación formal'],
        correct: 0,
        explanation: 'El procedimiento indica: "la coordinación de las tareas entre el supervisor y maquinistas será con radio tipo Handy, que indicará los movimientos coordinadamente entre los dos equipos, los mismos se efectuarán en forma lenta."'
      },
      {
        q: '¿Qué elemento de protección personal es obligatorio para todo el personal en el cruce con interferencias existentes?',
        options: ['El equipo completo de seguridad reglamentario: casco, anteojos, ropa ignífuga, calzado de seguridad y guantes', 'Solo un chaleco reflectivo', 'Únicamente botas de lluvia', 'Solo protección auditiva', 'Ningún EPP es obligatorio'],
        correct: 0,
        explanation: 'El procedimiento indica: "En el lugar el personal deberá usar durante todas las actividades, dentro del área de trabajo, el equipo completo de seguridad reglamentario: casco de seguridad, anteojos de seguridad, ropa de trabajo ignífuga, calzado de seguridad, guantes."'
      },
      {
        q: '¿Qué debe hacer siempre el operador de la excavadora antes de realizar cualquier maniobra en el cruce con interferencias?',
        options: ['Una inspección 360° para chequear que no haya presencia de personas ni obstáculos', 'Avisar únicamente al cliente por escrito', 'Encender las luces del equipo durante el día', 'Detener el motor por 10 minutos', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "El operador debe realizar una inspección 360° para chequear que no haya presencia de personas ni cualquier obstáculo antes de realizar cualquier maniobra."'
      },
      {
        q: '¿Qué documentación de seguridad se debe tener en el sitio, además del permiso de trabajo y el ATS, cuando se trabaja cerca de espacios confinados?',
        options: ['Anexos de Ingreso a Espacio Confinado, Anexo de Medición de Gases y Procedimiento de rescate en Espacios Confinados', 'Únicamente el manual del fabricante del equipo', 'Solo la factura de compra de los materiales', 'El currículum vitae del supervisor', 'Nada adicional es requerido'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se debe contar en el sitio con toda la documentación de seguridad (permiso de trabajo, ATS, Check List, certificaciones/habilitaciones del personal y equipos, Anexos de Ingreso a Espacio Confinado, Anexo de Medición de Gases... Procedimiento de rescate en Espacios Confinados)."'
      },
      {
        q: 'Ante una situación de emergencia durante el cruce con interferencias existentes, ¿qué se activa en forma inmediata?',
        options: ['El Rol de Emergencia', 'Solo el plan de mantenimiento', 'El cronograma de obra', 'El manual de calidad', 'Nada, se continúa con la tarea'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se activará en forma inmediata el Rol de Emergencia."'
      }
    ]
  },
  {
    id: 'duc014',
    name: 'OPS-PO-DUC N° 014 - Sobremonta',
    color: '#c0392b',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento de Sobremonta?',
        options: ['Establecer la metodología y requisitos para ejecutar la Sobremonta en cañerías de hidrocarburos de forma segura', 'Definir el precio de las losetas de hormigón', 'Capacitar únicamente a los choferes', 'Regular el uso de amoladoras', 'Establecer el cronograma de entrega del proyecto'],
        correct: 0,
        explanation: 'El procedimiento establece: "Establecer la metodología y los requisitos para la ejecución de tareas de Sobremonta en cañerías destinadas al transporte de hidrocarburos... asegurando que todas las actividades se realicen de manera segura."'
      },
      {
        q: '¿Qué roles se encargan de advertir a los conductores que circulan cerca del sector de trabajo en la sobremonta?',
        options: ['Los banderilleros, colocados a cada lado de los extremos del camino', 'El gerente de proyecto únicamente', 'El personal de calidad', 'El cliente', 'No se requiere ninguna advertencia'],
        correct: 0,
        explanation: 'El procedimiento indica: "colocando conos y dos banderilleros uno a cada lado de los extremos del camino donde se efectuará la tarea. Los mismos serán los encargados de advertir a los conductores antes de circular por el sector lindante a los de trabajos."'
      },
      {
        q: '¿Qué coronamiento mínimo de material se debe alcanzar sobre las losetas, por sobre el nivel del terreno natural?',
        options: ['0,3 metros', '0,5 metros', '0,8 metros', '1 metro', '1,5 metros'],
        correct: 1,
        explanation: 'El procedimiento indica: "se continuará aportando material sobre las mismas, hasta alcanzar un coronamiento de 0.5 mts por sobre el nivel de terreno natural."'
      },
      {
        q: '¿Qué debe verificar el Operador de la Hidrogrúa antes de confeccionar el plan de izaje para la sobremonta?',
        options: ['El peso de la carga a movilizar, sumando el peso de los elementos auxiliares (fajas, grilletes, etc.)', 'El color del camión', 'La marca de la hidrogrúa únicamente', 'El horario de la próxima comida', 'No se requiere ninguna verificación previa'],
        correct: 0,
        explanation: 'El procedimiento indica: "El Operador de la Hidrogrúa deberá verificar el peso de la carga a movilizar para confeccionar el plan de izaje correspondiente, Al peso de la carga se le suma el peso de los elementos auxiliares (fajas, grilletes, etc.)."'
      },
      {
        q: '¿Qué elementos de protección personal debe utilizar todo el personal durante la tarea de sobremonta, según las condiciones de SSA?',
        options: ['Casco, gafas, mameluco, guantes y botas', 'Únicamente protección auditiva', 'Solo guantes de nitrilo', 'Ningún EPP es obligatorio en esta tarea', 'Solo calzado de seguridad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todo el personal debe tener y utilizar sus elementos de protección personal (casco, gafas, mameluco, guantes y botas)."'
      },
      {
        q: '¿Con qué debe contar el sector de trabajo durante la sobremonta, según las condiciones de SSA?',
        options: ['Un botiquín de primeros auxilios', 'Una ambulancia permanente', 'Un generador eléctrico de respaldo', 'Un comedor móvil', 'No se menciona ningún elemento adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se contará con un botiquín de primeros auxilios en el sector de trabajo."'
      },
      {
        q: '¿Qué debe realizarse si se trata de cañería con fluido durante la tarea de sobremonta?',
        options: ['Contar con un Kit de control de derrames en el sitio', 'Vaciar completamente la cañería antes de iniciar', 'Suspender la tarea de forma indefinida', 'Nada en particular, no se requiere ninguna medida adicional', 'Notificar únicamente al final de la jornada'],
        correct: 0,
        explanation: 'El procedimiento indica: "Si se trata de cañería con fluido se deberá contar con un Kit de control de derrames en el sitio."'
      },
      {
        q: '¿Qué documentación debe estar aprobada por la inspección del Cliente previo al inicio de las tareas de sobremonta?',
        options: ['Permiso de Trabajo, ARO y ATS', 'Únicamente el manual del fabricante del equipo', 'Solo la factura de compra de materiales', 'El organigrama de la empresa', 'No se requiere documentación previa'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deberá contar con Permiso de Trabajo, ARO y ATS aprobado por la inspección del Cliente, previo al inicio de las tareas."'
      }
    ]
  },
  {
    id: 'duc015',
    name: 'OPS-PO-DUC N° 015 - Cruce con líneas eléctricas aéreas',
    color: '#f39c12',
    questions: [
      {
        q: '¿Qué se debe solicitar cuando sea posible, en presencia de líneas eléctricas, para mayor seguridad durante el cruce?',
        options: ['El corte del servicio eléctrico mientras dure el tiempo que requieran los trabajos', 'Un aumento de la tensión de la línea', 'La instalación de un nuevo poste', 'El cambio de horario de trabajo únicamente', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Para mayor seguridad (en el caso de ser necesario) se solicitará el corte del servicio eléctrico mientras dure el tiempo que requieran los trabajos."'
      },
      {
        q: 'Para líneas eléctricas de hasta 50 KV, ¿cuál es la distancia mínima entre estas y cualquier parte del equipo o la carga en el cruce de líneas aéreas?',
        options: ['2 metros', '3 metros', '4 metros', '5 metros', '6 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "Para líneas de hasta 50 KV, la distancia entre éstas y cualquier parte del equipo o la carga no deberá ser menor de 4 metros."'
      },
      {
        q: '¿Cómo se debe considerar siempre una línea eléctrica hasta que se verifique lo contrario, según la nota importante del procedimiento?',
        options: ['Como desenergizada por defecto', 'Como energizada', 'Como fuera de servicio permanentemente', 'Como propiedad del contratista', 'Como de baja prioridad'],
        correct: 1,
        explanation: 'El procedimiento indica: "NOTA IMPORTANTE: Toda línea eléctrica se considera como energizada hasta tanto se verifique lo contrario."'
      },
      {
        q: 'Si el equipo de izaje toca accidentalmente una línea eléctrica energizada y el operador no puede separar el equipo, ¿qué debe hacer?',
        options: ['Bajar de la cabina de inmediato', 'Permanecer en la cabina hasta tanto se logre desenergizar la línea en contacto', 'Tocar el chasis para verificar si hay corriente', 'Hacer sonar la bocina y esperar en el suelo', 'Cortar el contacto con una herramienta metálica'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de que esto no sea posible, el operador debe permanecer en la cabina hasta tanto se logre desenergizar la línea en contacto."'
      },
      {
        q: '¿Qué queda terminantemente prohibido respecto a la máquina excavadora en cercanías de líneas eléctricas aéreas?',
        options: ['Realizar excavaciones en cercanías o cruzar por debajo de las líneas sin limitadores de altura o acercamiento', 'Usar casco de seguridad', 'Detener la actividad ante una anomalía', 'Usar chaleco reflectivo', 'Contar con un vigía'],
        correct: 0,
        explanation: 'El procedimiento indica: "Queda terminantemente prohibido que la máquina realice excavaciones en cercanías o que cruce por debajo de las líneas eléctricas sin los limitadores de altura o de acercamiento."'
      },
      {
        q: '¿Qué identificación debe tener el vigía asignado a la evaluación del entorno durante la excavación cerca de líneas aéreas?',
        options: ['Un chaleco reflectivo', 'Un casco de color distinto', 'Un brazalete numerado', 'No requiere identificación especial', 'Un megáfono'],
        correct: 0,
        explanation: 'El procedimiento indica: "será necesaria la asistencia de un vigía, identificado con chaleco reflectivo, evaluando la posición correcta del mismo para evitar incidentes durante el carreteo."'
      },
      {
        q: '¿Qué debe hacer el maquinista si encuentra un limitador de altura caído cerca de una línea eléctrica aérea?',
        options: ['Continuar la tarea con más cuidado', 'Parar la actividad hasta que se restituyan las barreras de trabajo seguro', 'Retirar el limitador y seguir trabajando', 'Avisar solo al final de la jornada', 'Ignorarlo si no afecta la excavación'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si encuentra un limitador caído, la obligación es parar la actividad hasta que se restituyan las barreras de trabajo seguro."'
      },
      {
        q: '¿Está permitido que la máquina trabaje bajo la interferencia aérea o en proximidades invadiendo las distancias seguras?',
        options: ['Sí, siempre que sea por poco tiempo', 'No, nunca se debe trabajar con la máquina bajo la interferencia aérea invadiendo distancias seguras en todas las direcciones', 'Sí, si el operador tiene mucha experiencia', 'Sí, únicamente de noche', 'Sí, si hay autorización verbal'],
        correct: 1,
        explanation: 'El procedimiento indica: "nunca trabajar con la máquina bajo la interferencia aérea o en proximidades invadiendo las distancias seguras en todas las direcciones."'
      },
      {
        q: '¿Qué elemento de protección personal adicional se menciona específicamente para la tarea de soldadura en este cruce?',
        options: ['EPP correspondiente a la tarea de soldadura', 'Solo calzado deportivo', 'Ningún EPP adicional', 'Solo un sombrero', 'Guantes de cocina'],
        correct: 0,
        explanation: 'El procedimiento indica: "casco de seguridad, anteojos de seguridad, ropa de trabajo, calzado de seguridad, guantes de seguridad, EPP correspondiente a la tarea de soldadura."'
      },
      {
        q: '¿Con qué debe contar el lugar de trabajo durante el desarrollo de la actividad de cruce con líneas eléctricas aéreas, según las condiciones generales de seguridad?',
        options: ['Con la presencia de una ambulancia', 'Con un comedor móvil', 'Con un generador eléctrico adicional', 'Con una segunda grúa de respaldo obligatoria', 'No se menciona ningún recurso médico'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se contará con la presencia de ambulancia durante el desarrollo de la actividad."'
      },
      {
        q: '¿Qué tipo de cartelería se debe colocar en correspondencia a las interferencias eléctricas aéreas?',
        options: ['Cartelería de RIESGO ELÉCTRICO', 'Cartelería de velocidad máxima únicamente', 'Cartelería de no fumar', 'No se requiere cartelería especial', 'Cartelería de reciclaje'],
        correct: 0,
        explanation: 'El procedimiento indica: "Cartelería de RIESGO ELECTRICO en correspondencia a las interferencias eléctricas aéreas."'
      },
      {
        q: '¿A qué velocidad debe circular el personal en la zona de trabajo del cruce con líneas eléctricas aéreas?',
        options: ['A paso de hombre', 'A 20 km/h', 'A 40 km/h', 'A la velocidad máxima permitida en ruta', 'No se especifica ninguna velocidad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se verificará visualmente que el camino por el que circularán los Equipos afectados se encuentre libres de obstáculos en su recorrido. En la zona de trabajo se circulará a paso de hombre."'
      }
    ]
  },
  {
    id: 'gen056',
    name: 'OPS-PO-GEN N° 056 - Carga, descarga y transporte de contenedores',
    color: '#27ae60',
    questions: [
      {
        q: '¿Qué norma deben cumplir los elementos de sujeción para el enganche de contenedores en los vehículos?',
        options: ['Norma IRAM 10.022/88', 'Norma IRAM 3923', 'Norma IRAM 3626', 'Norma ISO 14001', 'No se especifica ninguna norma'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los vehículos deben llevar los elementos de sujeción para enganche de los contenedores que cumplan la norma IRAM 10.022/88."'
      },
      {
        q: '¿Qué elementos de seguridad obligatorios debe tener el vehículo portacontenedor antes de iniciar cualquier tarea?',
        options: ['Cinturón de seguridad, matafuegos, balizas portátiles, placas patentes, luces en buen estado', 'Solo el cinturón de seguridad', 'Únicamente las balizas portátiles', 'Ningún elemento adicional al tanque de combustible lleno', 'Solo el matafuegos'],
        correct: 0,
        explanation: 'El procedimiento indica: "Elementos de seguridad obligatorios: cinturón de seguridad, matafuegos, balizas portátiles, placas patentes en condiciones, luces y demás elementos en buen estado de funcionamiento."'
      },
      {
        q: '¿Está permitido utilizar neumáticos reconstruidos en los ejes delanteros de los camiones portacontenedores?',
        options: ['Sí, siempre que estén en buen estado', 'No, se prohíbe la utilización de neumáticos reconstruidos en los ejes delanteros', 'Sí, solo para distancias cortas', 'Sí, si lo autoriza el chofer', 'Sí, únicamente en caminos secundarios'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se prohíbe la utilización de neumáticos reconstruidos en los ejes delanteros de camiones."'
      },
      {
        q: '¿Qué capacitación específica debe tener el chofer del vehículo portacontenedor, además de las habilitaciones correspondientes?',
        options: ['Curso de manejo defensivo teórico-práctico', 'Curso de buceo', 'Curso de primeros auxilios avanzados únicamente', 'Curso de idiomas', 'No se requiere ninguna capacitación adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "El chofer debe estar habilitado para manejar este tipo de vehículos, con sus correspondientes habilitaciones y curso de manejo defensivo teórico-práctico."'
      },
      {
        q: '¿Qué EPP básicos debe contar el chofer de vehículos portacontenedores?',
        options: ['Mameluco, guantes, botín de seguridad, lentes', 'Solo un sombrero', 'Únicamente guantes de cocina', 'Ningún EPP es necesario para conducir', 'Solo calzado deportivo'],
        correct: 0,
        explanation: 'El procedimiento indica: "El chofer deberá contar con los EPP básicos (mameluco, guantes, botín de seguridad, lentes)."'
      },
      {
        q: 'Durante la carga del contenedor, ¿qué debe hacer el chofer antes de comenzar la tarea, respecto a la zona de trabajo?',
        options: ['Señalizarla con conos, considerando distancias adecuadas para maniobras seguras', 'Dejarla sin señalizar si no hay tránsito', 'Avisar únicamente por radio sin usar conos', 'Delegar la señalización al cliente', 'No requiere señalización alguna'],
        correct: 0,
        explanation: 'El procedimiento indica: "Antes de comenzar con la tarea de carga, el chofer deberá señalizar la zona de trabajo mediante el uso de conos, considerando distancias adecuadas que permitan realizar maniobras seguras."'
      },
      {
        q: 'Durante el izaje de un contenedor, ¿qué es fundamental mantener respecto a la línea de fuego?',
        options: ['Mantenerse fuera de la línea de fuego', 'Pararse directamente debajo de la carga para supervisar', 'Colocarse entre el contenedor y el camión', 'No es relevante la posición del personal', 'Permanecer dentro de la cabina del camión únicamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "aquí es fundamental mantenerse fuera de la línea de fuego."'
      },
      {
        q: 'Para residuos semisólidos, ¿hasta qué porcentaje de la capacidad del contenedor se debe evitar el llenado, para prevenir derrames?',
        options: ['50%', '60%', '70%', '80%', '90%'],
        correct: 2,
        explanation: 'El procedimiento indica: "se deberá evitar el llenado del contenedor por encima del setenta por ciento (70 %) de su capacidad, con el objetivo de prevenir derrames durante el transporte."'
      },
      {
        q: '¿Está permitido el transporte de contenedores suspendidos mediante el sistema de cadenas?',
        options: ['Sí, siempre que el viaje sea corto', 'Queda terminantemente prohibido el transporte de contenedores suspendidos', 'Sí, si el chofer tiene experiencia', 'Sí, solo en rutas sin tránsito', 'Sí, si se usa doble cadena'],
        correct: 1,
        explanation: 'El procedimiento indica: "Queda terminantemente prohibido el transporte de contenedores suspendidos, así como también el transporte de cualquier carga que no se adapte al sistema de cadenas del equipo portacontenedor."'
      },
      {
        q: 'Al apilar contenedores con residuos no completos, ¿cuántos contenedores como máximo se permite apilar?',
        options: ['1', '2', '3', '4', 'No hay límite de apilamiento'],
        correct: 1,
        explanation: 'El procedimiento indica: "se permitirá apilar un máximo de 2 (dos) contenedores, siempre y cuando cada contenedor montado sobre otro no supere la mitad (1/2) de la altura del contenedor inferior."'
      },
      {
        q: '¿A qué distancia mínima de seguridad debe posicionarse el vigía, señalero o ayudante respecto de los laterales de la unidad?',
        options: ['1 metro', '2 metros', '3 metros', '5 metros', 'No se especifica distancia'],
        correct: 2,
        explanation: 'El procedimiento indica: "En aquellas maniobras que se haga uso de vigía señalero o ayudante, éste deberá posicionarse a una distancia mínima de seguridad de 3 m de los laterales de la unidad."'
      },
      {
        q: '¿Está permitido que el personal circule por detrás del camión, entre este y el contenedor?',
        options: ['Sí, siempre que avise previamente', 'Está terminantemente prohibido circular por detrás, entre el camión y el contenedor', 'Sí, solo el chofer puede hacerlo', 'Sí, en caso de emergencia', 'Sí, si lo autoriza el supervisor verbalmente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Está terminantemente prohibido circular por detrás de los mismos, entre el camión y el contenedor."'
      },
      {
        q: '¿Qué elemento de protección personal se incluye en el kit antiderrame mínimo que debe portar la unidad?',
        options: ['Gafas de seguridad, guantes resistentes a químicos, mascarilla o respirador, botas de hule y overol tipo Tyvek', 'Solo un casco adicional', 'Únicamente un chaleco reflectivo', 'Solo protección auditiva', 'No se requiere ningún EPP en el kit antiderrame'],
        correct: 0,
        explanation: 'El procedimiento indica que el kit antiderrame debe contener como mínimo: "Equipo de Protección Personal (EPP): Gafas de seguridad ajustadas, guantes de nitrilo, neopreno o butilo (resistentes a productos químicos), mascarilla o respirador, botas de hule y overol Tyvek o similar."'
      },
      {
        q: '¿Está permitido mover la unidad portacontenedor con cargas suspendidas?',
        options: ['Sí, a baja velocidad', 'Queda prohibido mover la unidad con cargas suspendidas', 'Sí, en distancias cortas dentro de la obra', 'Sí, si el contenedor está vacío', 'Sí, siempre que haya un vigía presente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Queda prohibido mover la unidad con cargas suspendidas."'
      }
    ]
  },
  {
    id: 'gen001',
    name: 'OPS-PO-GEN N° 001 - Actividades de Técnicos en Seguridad',
    color: '#7f8c8d',
    questions: [
      {
        q: '¿Qué debe realizar el Técnico en Seguridad con todo el personal al comienzo de la jornada laboral?',
        options: ['Una charla de seguridad referente a las tareas a desarrollarse durante el día, repasando los principales riesgos y controles operativos', 'Una evaluación de desempeño anual', 'Un examen médico completo', 'Una capacitación de un día completo sobre legislación', 'Nada en particular, se procede directamente a trabajar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Al comienzo de la jornada laboral los técnicos deberán impartir una charla de seguridad referente a las tareas a desarrollarse durante el día, revisando los principales riesgos/aspectos ambientales y controles operativos asociados a las tareas."'
      },
      {
        q: '¿Dentro de qué plazo debe cargarse en la plataforma de gestión interna un informe de incidentes/accidentes?',
        options: ['Las primeras 12 horas de ocurrido el evento', 'Las primeras 48 horas', 'Una semana', 'Un mes', 'No se especifica ningún plazo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Informes de Incidentes/Accidentes: durante las primeras 12 hs de ocurrido el evento debe ser cargado en plataforma de gestión interna OPS APP."'
      },
      {
        q: '¿Con qué frecuencia mínima debe el Técnico en Seguridad realizar los controles operativos (check list) a equipos, herramientas y vehículos de su obra?',
        options: ['Una vez por semana', 'Una vez por mes como mínimo', 'Una vez por trimestre', 'Una vez al año', 'Solo al inicio del proyecto'],
        correct: 1,
        explanation: 'El procedimiento indica: "El técnico en Seguridad realizará los controles operativos a los equipos, herramientas y vehículos afectados a su obra como mínimo una vez por mes, según la lista de Check list adjunta a este procedimiento."'
      },
      {
        q: '¿Qué elementos de protección colectiva deben listar los Técnicos en Seguridad antes del inicio de las obras?',
        options: ['Conos de seguridad, cadenas, cinta de peligro, cartelería de seguridad, botiquines, extintores', 'Únicamente sillas de oficina', 'Solo vehículos de transporte', 'Solo combustible', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Previo al inicio de las obras los Técnicos en Seguridad deberán listar todos los EPP que requerirán en la obra, elementos de protección colectiva (conos de seguridad; cadenas, cinta de peligro) así como cartelería de seguridad; cantidad de botiquines; elementos de primeros auxilios; extintores."'
      },
      {
        q: '¿Con qué frecuencia debe monitorearse el seguimiento y medición del desempeño en conducción (tacógrafos), incluyendo a subcontratistas?',
        options: ['Diariamente', 'Al menos una vez por semana', 'Una vez por mes', 'Una vez por trimestre', 'Solo al finalizar el proyecto'],
        correct: 1,
        explanation: 'El procedimiento indica: "Registro de tacógrafos/seguimiento y medición: El seguimiento y medición del desempeño en conducción deberá ser monitoreado al menos una vez por semana incluyendo a los subcontratistas."'
      },
      {
        q: '¿Cuál es la responsabilidad del Técnico de Seguridad respecto a las Tarjetas de Observación MAPS?',
        options: ['Cargarlas en plataforma de gestión interna con frecuencia semanal y dar soporte al personal operativo en su confección', 'Ignorarlas si no se completan', 'Delegarlas completamente al cliente', 'Cargarlas solo una vez al año', 'No tiene responsabilidad sobre ellas'],
        correct: 0,
        explanation: 'El procedimiento indica: "Tarjetas de Observación MAPS: Es responsabilidad del técnico SSA cargar las tarjetas de observación del personal operativo en plataforma de gestión interna OPS APP con frecuencia semanal. Asimismo, debe dar soporte al personal operativo en la confección de las mismas."'
      },
      {
        q: '¿En qué plazo deben cargarse en la plataforma de gestión interna los informes de simulacros realizados?',
        options: ['Dentro de las 48 horas después de haberse efectuado el ejercicio', 'Dentro de la semana siguiente', 'Dentro del mes siguiente', 'No existe un plazo definido', 'Inmediatamente, sin excepción'],
        correct: 0,
        explanation: 'El procedimiento indica: "Informe de simulacros: Los mismos deberán ser cargados en plataforma de gestión interna OPS APP. dentro de las 48 horas después de haberse efectuado el ejercicio."'
      }
    ]
  },
  {
    id: 'gen004',
    name: 'OPS-PO-GEN N° 004 - Elementos de Protección Personal',
    color: '#e67e22',
    questions: [
      {
        q: '¿Cuáles son los cuatro EPP básicos de uso obligatorio en todas las bases operativas, obradores y zonas de trabajo de OPS?',
        options: ['Casco de seguridad, calzado de seguridad, gafas de seguridad y mameluco', 'Solo casco y guantes', 'Solo calzado y protección auditiva', 'Solo mameluco y botas', 'Casco, corbata, reloj y anteojos de sol'],
        correct: 0,
        explanation: 'El procedimiento indica: "SE IDENTIFICARÁN COMO EPP BÁSICOS LOS SIGUIENTES: Casco de seguridad, Calzado de seguridad, Gafas de seguridad, Mameluco (mameluco de grafa/ mameluco ignifugo)."'
      },
      {
        q: '¿En qué momento es obligatorio el uso del casco de seguridad, según el procedimiento de EPP?',
        options: ['Solo cuando se trabaja en altura', 'En todo momento mientras se permanezca o transite por yacimientos, obras en construcción y bases operativas, independientemente de la tarea', 'Solo en horario nocturno', 'Solo si lo pide el supervisor', 'Nunca es obligatorio, es opcional'],
        correct: 1,
        explanation: 'El procedimiento indica: "En todo momento, mientras se permanezca o transite por yacimientos, obras en construcción y Bases operativas independientemente de la tarea que se esté realizando."'
      },
      {
        q: '¿Qué característica debe tener el calzado de seguridad utilizado en las áreas de trabajo de OPS?',
        options: ['Debe cubrir el tobillo y contar con puntera de acero', 'Debe ser de cuero sin puntera', 'Debe ser liviano tipo zapatilla', 'No tiene requisitos específicos', 'Debe ser de tela'],
        correct: 0,
        explanation: 'El procedimiento indica: "deben ser utilizados calzado de seguridad que cubran el tobillo, por tal motivo la empresa preverá botas de trabajo" en referencia al "Calzado de seguridad con puntera de acero."'
      },
      {
        q: '¿Pueden intercambiarse el calzado de seguridad y los guantes de cuero vaqueta entre distintos usuarios?',
        options: ['Sí, sin ningún problema', 'No, son de uso estrictamente personal', 'Sí, si se desinfectan antes', 'Solo entre familiares', 'Solo si son del mismo talle'],
        correct: 1,
        explanation: 'El procedimiento indica: "Estos elementos son de uso estrictamente personal, no pudiendo ser intercambiados entre distintos usuarios" (aplicable tanto al calzado de seguridad como a los guantes de cuero vaqueta)."'
      },
      {
        q: '¿Cuándo es obligatorio el uso de anteojos de seguridad según el procedimiento?',
        options: ['Solo en tareas administrativas de oficina', 'En tareas con riesgo de proyección de partículas, líquidos a presión o golpes en los ojos (amoladoras, taladros, cortes de cables, etc.)', 'Solo durante la noche', 'Nunca es obligatorio', 'Solo si hace mucho sol'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para todas las tareas con riesgo de proyección de partículas, líquidos a presión o golpes en los ojos, por ejemplo, cuando se utilicen piedras de amolar, taladros, o herramientas eléctricas de uso manual."'
      },
      {
        q: '¿En qué tipo de tareas se debe utilizar el mameluco ignífugo en lugar del mameluco de grafa?',
        options: ['En sitios con peligro de explosión/incendio y en tareas de trabajos en caliente', 'En tareas administrativas de oficina', 'En tareas de limpieza general', 'En ninguna tarea en particular', 'Solo en días fríos'],
        correct: 0,
        explanation: 'El procedimiento indica: "Mameluco Ignifugo: Se utilizarán en sitios que posea peligros de explosión/incendios, así con en tareas de trabajos en calientes, ya que el material de este mameluco no es inflamable."'
      },
      {
        q: '¿Qué se debe hacer si el mameluco ignífugo se rompe o se ensucia con algún producto inflamable?',
        options: ['Solicitar el recambio de inmediato', 'Continuar usándolo hasta el final del turno', 'Lavarlo en casa y seguir usándolo', 'Nada, no es relevante', 'Usarlo solo en tareas administrativas'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de rotura y que ensucie con algún producto inflamable solicitar el recambio de inmediato."'
      },
      {
        q: '¿Qué tipo de guantes se deben usar al manipular productos químicos que puedan dañar la piel, como hidrocarburos o soda cáustica?',
        options: ['Guantes de PVC, acrilonitrilo o materiales similares', 'Guantes de cuero vaqueta', 'Guantes de lana', 'No se requiere ningún guante especial', 'Guantes de algodón simple'],
        correct: 0,
        explanation: 'El procedimiento indica: "De PVC, acrilonitrilo o materiales similares: Siempre que se manipulen productos químicos que puedan dañar la piel, ya sean líquidos o sólidos (hidrocarburos, ácidos, soda cáustica, etc.)."'
      },
      {
        q: '¿Qué tipo de guantes se deben usar en actividades de montaje con herramientas que producen vibraciones, como taladros?',
        options: ['Guantes de alto impacto', 'Guantes de látex común', 'Guantes de tela', 'No se requiere ningún guante especial', 'Guantes de lana'],
        correct: 0,
        explanation: 'El procedimiento indica: "De alto impacto: Ofrecen protección doble contra vibraciones / impactos repetitivos y riesgos de corte, se deberán utilizar en actividades de montaje, para operaciones con herramientas que producen vibraciones como taladros."'
      },
      {
        q: '¿Qué se debe hacer con un arnés de seguridad que ha experimentado una caída o cuyo examen visual arroje dudas sobre su estado?',
        options: ['Debe ser retirado de servicio en forma inmediata y entregado al departamento de seguridad laboral', 'Puede seguir utilizándose si parece estar bien', 'Se debe reparar con cinta adhesiva', 'Se presta a otro trabajador', 'Se guarda para usar en emergencias'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todo arnés de seguridad que haya experimentado una caída o cuyo examen visual arroje dudas sobre su estado, debe ser retirado de servicio en forma inmediata y entregado al departamento de seguridad laboral."'
      },
      {
        q: '¿Qué EPP es normalmente el único adecuado para los riesgos de espacios confinados no adecuadamente ventilados?',
        options: ['El equipo de respiración autónomo/asistido', 'Solo una mascarilla de tela simple', 'Lentes de seguridad únicamente', 'Ningún equipo especial es necesario', 'Guantes de nitrilo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Normalmente el único EPP adecuado para los tipos de riesgos de los espacios confinados es el equipo de respiración autónomo/asistido, que suministra al trabajador aire descontaminado desde una fuente independiente."'
      },
      {
        q: '¿En qué nivel de ruido o tiempo de exposición es obligatorio el uso de protectores auditivos?',
        options: ['Igual o mayor a 80 dB A', 'Igual o mayor a 40 dB A', 'Igual o mayor a 120 dB A', 'Solo si el trabajador lo solicita', 'Nunca es obligatorio'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se utilizan en los puestos de trabajo o instalaciones donde el nivel sonoro o tiempo de exposición puede involucrar riesgo de daño al oído (igual o mayor a 80 db A)."'
      },
      {
        q: '¿Qué tipo de calzado debe usarse para proteger a una persona que trabaja directamente con electricidad de alta tensión?',
        options: ['Calzado aislante o dieléctrico', 'Calzado deportivo liviano', 'Botas de goma de lluvia comunes', 'Calzado con puntera de acero expuesta', 'Sandalias de seguridad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Calzado aislante o dieléctrico: Calzado destinado a proteger a la persona que trabaja directamente con la electricidad, por lo que, deberán presentar una gran resistencia eléctrica."'
      },
      {
        q: '¿Qué EPP de protección facial se debe usar al operar una amoladora, además de la protección ocular?',
        options: ['Protector facial que cubra toda la cara, y protección auditiva a copa', 'Solo un sombrero de ala ancha', 'Un pasamontañas común', 'No se requiere protección facial adicional', 'Una bufanda'],
        correct: 0,
        explanation: 'El procedimiento indica: "PROTECTOR FACIAL Y OCULAR: para protección de las proyecciones de partículas o de la rotura del disco de la amoladora. Debe cubrir toda la cara... PROTECCIÓN AUDITIVA: Es obligatoria la utilización de protector auditivo a copa."'
      },
      {
        q: '¿Qué tipo de guantes se recomiendan para trabajos de operación con equipos de izaje, además del calzado con puntera de acero?',
        options: ['Guantes de alto impacto', 'Guantes de cocina', 'Guantes de látex delgado', 'No se requiere ningún guante', 'Guantes de tela sin protección'],
        correct: 0,
        explanation: 'El procedimiento indica para operación con equipos de izajes: "Calzado de seguridad con puntera de acero. Guantes de alto impacto."'
      },
      {
        q: '¿Cuándo debe ser reemplazado un elemento de protección personal, según el procedimiento?',
        options: ['Cuando esté dañado o deteriorado y ya no brinde protección adecuada, o haya expirado su vida útil', 'Solo cuando cumple un año exacto de uso, sin importar su estado', 'Nunca se reemplaza, se repara siempre', 'Solo si lo solicita el cliente', 'Solo al cambiar de obra'],
        correct: 0,
        explanation: 'El procedimiento indica: "El EPP será reemplazado en las siguientes circunstancias: Cuando haya expirado la fecha de garantía de su utilidad o vida efectiva... Cuando el EPP esté dañado o deteriorado y ya no brinde una protección adecuada."'
      },
      {
        q: '¿Qué debe verificar el trabajador todos los días antes de colocarse el EPP que deja guardado en su casillero?',
        options: ['La ausencia de animales ponzoñosos', 'El color del elemento', 'La fecha de fabricación únicamente', 'Nada en particular', 'El precio de reposición'],
        correct: 0,
        explanation: 'El procedimiento indica: "Si los EPP se dejan en los casilleros de obras/ base que el empleado tenga designado deberá guardarlo de manera correcta y ordenada y todos los días antes de colocárselo verificar la ausencia de animales ponzoñoso."'
      },
      {
        q: '¿Qué debe hacer el empleado si aprecia un desperfecto, anomalía o daño en su EPP que implique un riesgo para su seguridad?',
        options: ['Informar de forma inmediata a su superior directo', 'Seguir utilizándolo hasta terminar la tarea', 'Repararlo por su cuenta sin avisar', 'Ignorarlo si el daño es pequeño', 'Esperar al cambio de turno para avisar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Informar de forma inmediata a su superior directo de cualquier desperfecto, anomalía o daño que se aprecie en el equipo de protección personal."'
      },
      {
        q: '¿Qué EPP se indica específicamente para tareas de excavación según la profundidad, además del uso de barbijo ante partículas en suspensión?',
        options: ['Arnés de seguridad, amarrado en un punto fijo', 'Guantes de cocina', 'Un casco sin barbijo', 'Ningún EPP adicional', 'Solo anteojos de sol'],
        correct: 0,
        explanation: 'El procedimiento indica: "Excavación: Dependiendo de la profundidad de la excavación se deberá utilizar arnés de seguridad, amarrado en un punto fijo; también el uso de barbijo en caso de partículas en suspensión."'
      },
      {
        q: '¿Qué tipo de guantes se usan para proteger de posibles descargas eléctricas en tareas de alta tensión?',
        options: ['Guantes dieléctricos, fabricados de látex o goma', 'Guantes de cuero común', 'Guantes de tela', 'Guantes de nitrilo', 'No se requiere ningún guante especial'],
        correct: 0,
        explanation: 'El procedimiento indica: "Guantes dieléctricos: Los guantes dieléctricos están diseñados para proteger al trabajador de posibles descargas eléctricas y se fabrican de látex o goma. Se usan en tareas relacionadas con la electricidad, sobre todo de alta tensión."'
      },
      {
        q: '¿Según la Ley de Higiene y Seguridad en el Trabajo, quién es responsable de entregar los EPP y ropa de trabajo a los empleados?',
        options: ['OPS SRL (el empleador)', 'El propio trabajador debe comprarlos', 'El sindicato', 'El cliente final de la obra', 'Nadie, es opcional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Es responsabilidad de OPS SRL entregar los EPP y ropa de trabajo de acuerdo a la ley de Higiene y Seguridad en el Trabajo Nº 19.587/72 y Resol 299/2011."'
      },
      {
        q: '¿Es obligatorio el uso de los elementos de protección personal provistos por la empresa?',
        options: ['Sí, el uso de los mismos es obligatorio', 'No, es optativo para cada trabajador', 'Solo si el supervisor está presente', 'Solo en tareas de riesgo extremo', 'Solo para los contratistas, no para el personal propio'],
        correct: 0,
        explanation: 'El procedimiento indica: "Utilizar los EPP correspondientes según la actividad que realizan. El uso de los mismos es obligatorio."'
      }
    ]
  },
  {
    id: 'gen005',
    name: 'OPS-PO-GEN N° 005 - Aislamiento de Energía',
    color: '#c0392b',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento de Aislamiento de Energía?',
        options: ['Prevenir lesiones causadas por la liberación inesperada de energía o el arranque de equipo durante intervenciones', 'Definir el cronograma de mantenimiento de vehículos', 'Establecer los precios de los candados de seguridad', 'Capacitar únicamente a los choferes', 'Regular el uso de amoladoras'],
        correct: 0,
        explanation: 'El procedimiento establece: "Establecer la metodología de aislamientos de energías para prevenir lesiones causadas por la liberación inesperada de energía o el arranque de equipo durante las actividades de intervención."'
      },
      {
        q: '¿Qué es "Aislar" según las definiciones del procedimiento?',
        options: ['La acción de separar, independizar o desconectar una sección a fin de interrumpir el intercambio de energía o material con la fuente de alimentación', 'La acción de limpiar un equipo luego de su uso', 'La acción de certificar un operador', 'La acción de pintar un equipo de un color distintivo', 'La acción de transportar un equipo a otra obra'],
        correct: 0,
        explanation: 'La definición indica: "AISLAR: Es la acción de separar, independizar o desconectar una sección (tubería, línea eléctica, etc.) a fin de interrumpir el intercambio de energía o material con la fuente de alimentación."'
      },
      {
        q: '¿Quién debe verificar junto con el responsable de la instalación que se ha procedido al bloqueo y etiquetado antes de iniciar las actividades?',
        options: ['El jefe de obra/jefe de base, conjuntamente con su equipo de colaboradores', 'Únicamente el cliente', 'El operario de menor antigüedad', 'Nadie, no se requiere esta verificación', 'Solo el departamento de calidad'],
        correct: 0,
        explanation: 'El procedimiento indica: "NOTA IMPORTANTE: El jefe de obra / jefe de base, previo al inicio de las actividades SIEMPRE DEBERA conjuntamente con su equipo de colaboradores, verificar con el responsable de la instalación que se ha procedido al bloqueo y etiquetado de los puntos definidos."'
      },
      {
        q: '¿En qué posición deben colocarse y verificarse los interruptores de circuitos eléctricos durante un aislamiento de energía?',
        options: ['En posición abierto', 'En posición cerrado', 'En posición intermedia', 'No importa la posición', 'Depende del color del interruptor'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todo interruptor de circuitos eléctricos debe colocarse y verificarse que se encuentre en posición abierto; las válvulas en cañerías deben colocarse y verificarse en posición cerrada en los aislamientos de energías."'
      },
      {
        q: '¿Con cuántos candados como mínimo se debe asegurar una cadena colocada en una válvula para prevenir su activación accidental?',
        options: ['Uno', 'Dos (uno del ejecutante y otro del comitente)', 'Tres', 'Cuatro', 'No se especifica cantidad'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el caso de las válvulas, a las mismas se les colocará una cadena con mínimo de dos candados (uno del ejecutante y otro del comitente)."'
      },
      {
        q: '¿Quién puede retirar un candado o tarjeta de consignación una vez finalizado el trabajo?',
        options: ['Cualquier persona presente en el lugar', 'Solo la persona que ejecutó el bloqueo, asegurando que todo el personal se ha retirado', 'El cliente exclusivamente, sin presencia de OPS', 'El personal de limpieza', 'Nadie puede retirarlo nunca'],
        correct: 1,
        explanation: 'El procedimiento indica: "Ningún candado o tarjeta de consignación podrá ser retirada, solo podrá retirarla la persona que ejecuto el bloqueo y una vez finalizado el trabajo, asegurando que todo el personal interviniente se ha retirado y en presencia del responsable de la instalación."'
      },
      {
        q: '¿Qué se debe hacer si al equipo de trabajo se le presentan dudas sobre los bloqueos realizados?',
        options: ['Aplicar la Política de Suspensión de Tareas de OPS y consultar con el Jefe de Obra', 'Continuar la tarea asumiendo que está bien', 'Preguntar únicamente al cliente sin detener la tarea', 'Ignorar la duda si la tarea es urgente', 'Esperar al final de la jornada para consultar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Si al equipo de trabajo se le presentan dudas sobre los bloqueos realizados, se deberá aplicar la Política de Suspensión de Tareas de OPS y consultar con el Jefe de Obra."'
      },
      {
        q: '¿Con cuántas llaves como mínimo se debe contar para cada candado utilizado en un aislamiento de energía?',
        options: ['Una sola llave', 'Dos llaves, en poder del ejecutante y del Jefe de Obra', 'Tres llaves', 'No se requieren llaves de respaldo', 'Cuatro llaves distribuidas entre todo el equipo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se contará en todos los casos como mínimo con dos llaves para cada candado, las cuales estarán en poder del ejecutante y el Jefe de Obra."'
      },
      {
        q: '¿Qué información básica debe contener siempre una etiqueta de advertencia de bloqueo?',
        options: ['Nombre o número del equipo, advertencias de peligro, y nombre y ubicación del responsable del trabajo', 'Solo el logo de la empresa', 'Únicamente la fecha de fabricación del equipo', 'El precio del equipo bloqueado', 'El horario de almuerzo del personal'],
        correct: 0,
        explanation: 'El procedimiento indica: "Nombre o número de equipo/s, máquina/s, líneas / cañerías o tableros el cual se desenergiza. Advertencias apropiadas de peligros... Nombre y ubicación de la persona responsable del trabajo."'
      },
      {
        q: 'Si un equipo está alimentado por varias energías peligrosas (bloqueo múltiple), ¿qué se debe hacer con los candados?',
        options: ['Colocar un candado por cada equipo de trabajo y por cada fuente de energía peligrosa', 'Colocar un único candado genérico', 'No es necesario bloquear todas las energías, solo la principal', 'Usar una sola llave compartida', 'No se requiere ningún candado adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Bloqueo Múltiple: Si el equipo esta alimentado por varias energías peligrosas, se colocara un candado por cada equipo de trabajo interviniente en la actividad y por cada fuente de energía peligrosa para asegurarse que todas las energías estarán bloqueadas."'
      },
      {
        q: 'Cuando existe más de una energía que debe ser aislada para realizar un trabajo, ¿en qué orden se deben aislar?',
        options: ['Primero la energía eléctrica y luego la mecánica', 'Primero la mecánica y luego la eléctrica', 'El orden no importa', 'Ambas simultáneamente sin un orden definido', 'Primero la hidráulica siempre'],
        correct: 0,
        explanation: 'El procedimiento indica: "NOTA IMPORTANTE: Cuando exista más de una energía que deba ser aislada para realizar un trabajo, se deberá siempre aislar primero la energía eléctrica y luego la mecánica."'
      },
      {
        q: '¿Qué debe revisarse siempre respecto a los candados antes de comenzar el trabajo?',
        options: ['Que cuenten como mínimo con dos llaves', 'Que sean de un color específico', 'Que tengan menos de un año de antigüedad', 'Que coincidan con el logo de la empresa', 'No se requiere ninguna revisión'],
        correct: 0,
        explanation: 'El procedimiento indica: "NOTA IMPORTANTE: Revise siempre que los candados cuenten como mínimo con dos llaves antes de comenzar el trabajo."'
      },
      {
        q: '¿Qué puede hacer todo el personal en caso de que las condiciones de trabajo cambien durante la reunión de seguridad posterior al aislamiento de energía?',
        options: ['Aplicar la Política de Suspensión de Tareas', 'Continuar trabajando sin informar a nadie', 'Esperar hasta el final del turno para reportarlo', 'Nada, las decisiones las toma solo el jefe de obra', 'Retirarse sin avisar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deberá dejar en claro que todo el personal podrá aplicar la Política de Suspensión de Tareas en caso de que las condiciones de trabajo cambien."'
      },
      {
        q: '¿Qué está prohibido hacer con los elementos de bloqueo y señalización de un equipo, según las responsabilidades de los Operarios?',
        options: ['No operar ningún equipo bloqueado, ni destruir los elementos de bloqueo y señalización', 'Retirarlos si molestan la visibilidad', 'Reemplazarlos por otros de su preferencia', 'Prestarlos a otra cuadrilla', 'Nada en particular, no hay restricciones'],
        correct: 0,
        explanation: 'El procedimiento indica como responsabilidad de los Operarios: "No operar ningún equipo que se encuentre bloqueado, ni destruir los elementos de bloqueo y señalización."'
      },
      {
        q: '¿Qué debe hacer el personal de OPS SRL en caso de una contingencia durante la ejecución de los trabajos con energías aisladas?',
        options: ['Retirarse del lugar y luego reunirse con el Cliente para planificar la metodología de trabajo antes de reanudar', 'Continuar trabajando hasta resolver la contingencia por sí mismos', 'Ignorar la contingencia si no es grave', 'Avisar solo al final de la jornada', 'Desconectar todos los candados de inmediato'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de una contingencia durante la ejecución de los trabajos, el personal de OPS SRL deberá retirarse del lugar y luego reunirse con el Cliente y Planificar la metodología de trabajo para poder reanudar las actividades."'
      }
    ]
  },
  {
    id: 'gen006',
    name: 'OPS-PO-GEN N° 006 - Gestión de Tacógrafos',
    color: '#1abc9c',
    questions: [
      {
        q: '¿Qué sucede con una unidad vehicular de OPS SRL si su sistema de rastreo satelital no se encuentra funcionando?',
        options: ['No podrá circular', 'Puede circular igual con autorización verbal', 'Puede circular solo de noche', 'Puede circular si el chofer lo solicita', 'No hay ninguna restricción'],
        correct: 0,
        explanation: 'El procedimiento indica: "Toda unidad vehicular de OPS SRL y subcontratistas, deberán contar con un sistema de rastreo satelital... Si la unidad no posee este sistema funcionando, no podrá circular."'
      },
      {
        q: '¿Luego de cuántos segundos de circulación por encima del límite de velocidad se considera infracción?',
        options: ['10 segundos', '20 segundos', '30 segundos', '60 segundos', 'No se establece un tiempo límite'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si bien registrará ese exceso, será infracción luego de que se superen 20 segundos de circulación."'
      },
      {
        q: '¿Qué está prohibido hacer con el tacógrafo, salvo cortocircuito comprobable?',
        options: ['Desconectarlo', 'Limpiarlo', 'Consultarlo', 'Mirarlo', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica como obligación del usuario: "No desconectar el instrumento, salvo cortocircuito comprobable."'
      },
      {
        q: '¿Cuál es la capacidad de registro mínima que debe tener el equipo tacógrafo?',
        options: ['7 días', '15 días', '30 días', '60 días', 'No se especifica'],
        correct: 1,
        explanation: 'El procedimiento indica entre la información a registrar: "Capacidad de registro mínimo de 15 días."'
      },
      {
        q: '¿Qué sanción corresponde a la tercera infracción por exceso de velocidad según la gestión de infracciones?',
        options: ['Reinducción', 'Apercibimiento', 'Suspensión por dos días (o su equivalente en dinero) y retiro de llave de tacógrafo de cinco a siete días', 'Despido inmediato', 'Ninguna sanción'],
        correct: 2,
        explanation: 'El procedimiento indica: "Tercera infracción: Suspensión por dos días (O su equivalente en dinero). Retiro de llave de tacógrafo, de cinco a siete días."'
      },
      {
        q: '¿Durante cuántos días se acumulan las infracciones de manera trimestral antes de reiniciar el conteo?',
        options: ['30 días', '60 días', '90 días', '120 días', '180 días'],
        correct: 2,
        explanation: 'El procedimiento indica: "Las infracciones son acumulables de manera trimestral, de tal modo que, si comete una primera infracción, se acumularan las que cometa en los próximos 90 días."'
      },
      {
        q: '¿Qué debe presentar el conductor antes de comenzar la gestión de uso del vehículo con tacógrafo?',
        options: ['DNI y licencia de conducir habilitada y vigente', 'Solo el DNI', 'Un certificado médico', 'Una fotografía personal', 'Ningún documento es necesario'],
        correct: 0,
        explanation: 'El procedimiento indica: "Una vez aprobada la solicitud, el conductor deberá presentar DNI y licencia de conducir habilitada y vigente, emitida por el municipio de su zona de residencia."'
      }
    ]
  },
  {
    id: 'gen007',
    name: 'OPS-PO-GEN N° 007 - Uso de Vehículos',
    color: '#e74c3c',
    questions: [
      {
        q: '¿Qué se entiende por "fatiga en la conducción" según las definiciones del procedimiento?',
        options: ['La disminución o pérdida de la función normal de una persona para conducir, causada por el esfuerzo de conducir largas distancias', 'La sensación de querer dormir en cualquier momento del día', 'Un trastorno exclusivamente psicológico sin relación con la conducción', 'La misma definición que somnolencia', 'Un estado que solo afecta a conductores jóvenes'],
        correct: 0,
        explanation: 'El procedimiento indica: "Fatiga en la conducción: Se define este tipo de fatiga a la consecuencia directa de la actividad de conducir. Es la disminución o pérdida de la función normal o habitual de una persona para conducir un vehículo... que incluye el conducir largas distancias."'
      },
      {
        q: '¿Qué uso es obligatorio para todos los ocupantes de un vehículo de OPS SRL o de un subcontratista?',
        options: ['El cinturón de seguridad', 'Gafas de sol', 'Guantes de conducción', 'Casco', 'Ninguno es obligatorio'],
        correct: 0,
        explanation: 'El procedimiento indica: "Uso obligatorio del cinturón de seguridad para todos los ocupantes de un vehículo cuando el personal sea de OPS SRL o pertenezcan a un subcontratista."'
      },
      {
        q: '¿Qué deben hacer todos los vehículos y equipos como mínimo en materia de controles, según el procedimiento?',
        options: ['Un check-list mensual como mínimo, cargado en la aplicación OPS APP', 'Un check-list anual', 'Ningún control periódico es necesario', 'Un check-list solo cuando lo solicita el cliente', 'Un check-list cada 5 años'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todos los vehículos y equipos deberán contar con un check-list mensual como mínimo, el cual debe ser cargado en la aplicación OPS APP."'
      },
      {
        q: '¿Qué debe hacer un conductor si al verificar la documentación antes de un viaje detecta anomalías?',
        options: ['Suspender el viaje hasta comunicarse con los responsables de Seguridad y Logística', 'Viajar de todas formas e informar al regreso', 'Pedirle a un compañero que conduzca sin autorización', 'Ignorar la anomalía si el viaje es corto', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de detectar anomalías se debe SUSPENDER EL VIAJE, hasta poder comunicarse con los responsables de Seguridad y Logística que correspondan."'
      },
      {
        q: '¿Cuál es la edad mínima para conducir vehículos livianos de la compañía, salvo autorización de gerencia?',
        options: ['18 años', '21 años', '25 años', '30 años', 'No se especifica edad mínima'],
        correct: 1,
        explanation: 'El procedimiento indica: "Edad mínima 21 años o ser autorizado por gerencia, para vehículos livianos."'
      },
      {
        q: '¿Qué elemento de seguridad obligatorio deben llevar las pick up según la Ley Nacional de Tránsito N°24.449?',
        options: ['Extintor interno de 1 Kg categoría ABC', 'Un botiquín de oxígeno', 'Un generador eléctrico', 'Una segunda rueda de auxilio', 'Ninguno es obligatorio'],
        correct: 0,
        explanation: 'El procedimiento indica: "En pick up: extintor interno de 1 Kg categoría ABC (obligatorio Ley Nacional de tránsito N°24.449) además extintor de 5 Kg. exterior, categoría ABC, a requerimiento del cliente."'
      },
      {
        q: '¿Cuál es la profundidad mínima del dibujo en el sector más desgastado del neumático que debe respetarse?',
        options: ['1 mm', '2 mm', '4 mm', '6 mm', 'No se especifica'],
        correct: 1,
        explanation: 'El procedimiento indica entre el equipamiento de seguridad: "Profundidad mínima del dibujo 2 mm, en el sector más desgastado del neumático."'
      },
      {
        q: '¿Qué queda terminantemente prohibido durante el izaje de equipos, respecto al conductor del vehículo?',
        options: ['Quedarse en la cabina del vehículo durante el izaje de los equipos', 'Salir del vehículo durante el izaje', 'Usar el celular fuera del vehículo', 'Estacionar el vehículo antes del izaje', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Queda prohibido quedarse en la cabina del vehículo durante el izaje de los equipos."'
      },
      {
        q: '¿Cuál es el máximo de horas de manejo diarias / semanales que no puede superar un conductor según el control de horas de manejo?',
        options: ['5 hs diarias / 30 hs semanales', '8 hs diarias / 40 hs semanales', '10 hs diarias / 50 hs semanales', '3 hs diarias / 15 hs semanales', 'No existe límite de horas'],
        correct: 0,
        explanation: 'El procedimiento indica: "El control más importante se realizará sobre las horas de manejo de los conductores en forma semanal, la cual no podrá superar 5 hs diarias / 30 hs semanales."'
      },
      {
        q: '¿Cada cuánto tiempo de manejo continuo se debe descansar 10 minutos para reducir la fatiga?',
        options: ['Cada 1 hora', 'Cada 2 horas', 'Cada 3 horas', 'Cada 4 horas', 'No se establece ninguna pausa'],
        correct: 1,
        explanation: 'El procedimiento indica: "En todos los casos se deberá cada 2 hs de manejo continuas descansar 10” para reducir la fatiga."'
      },
      {
        q: '¿Qué queda terminantemente prohibido respecto a la circulación sin identificación del conductor?',
        options: ['No identificarse cuando se utiliza un vehículo', 'Usar uniforme de la empresa', 'Llevar la licencia de conducir', 'Portar el DNI', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "QUEDA PROHIBIDO no identificarse cuando se utiliza un vehículo."'
      },
      {
        q: '¿Qué debe hacer el vigía antes del ingreso del vehículo o máquina a una instalación en servicio?',
        options: ['Realizar una recorrida a pie en conjunto con el chofer/maquinista identificando riesgos potenciales', 'Esperar dentro del vehículo', 'No es necesaria ninguna acción previa', 'Llamar únicamente por teléfono al chofer', 'Firmar solo el permiso de trabajo sin recorrer el lugar'],
        correct: 0,
        explanation: 'El procedimiento indica como tarea del vigía: "Realizar una recorrida a pie en conjunto con el chofer / maquinista del recorrido a realizar identificando potenciales riesgos, familiarizándose con el entorno de trabajo."'
      },
      {
        q: '¿Qué velocidad máxima de caravana se establece para el traslado de equipos especiales?',
        options: ['40 Km/h', '60 Km/h', '80 Km/h', '100 Km/h', 'No se especifica velocidad máxima'],
        correct: 1,
        explanation: 'El procedimiento indica: "Velocidad máxima de caravana 60 Km/h."'
      },
      {
        q: '¿Qué distancia mínima entre vehículos se debe mantener en el traslado de equipos especiales en caravana?',
        options: ['100 m', '250 m', '500 m', '1000 m', 'No se especifica distancia'],
        correct: 2,
        explanation: 'El procedimiento indica: "Distancia entre vehículos 500 m."'
      },
      {
        q: 'Ante un siniestro vial, ¿qué debe evitar hacer el conductor, sobre todo si existen lesionados?',
        options: ['Mover el vehículo', 'Llamar a emergencias', 'Hacer la denuncia policial', 'Acompañar a los lesionados', 'Dar aviso al rol de emergencias'],
        correct: 0,
        explanation: 'El procedimiento indica como paso a seguir ante un siniestro vial: "No mover el vehículo, sobre todo en casos que existan lesionados."'
      }
    ]
  },
  {
    id: 'gen008',
    name: 'OPS-PO-GEN N° 008 - Seguridad Basada en el Comportamiento',
    color: '#3498db',
    questions: [
      {
        q: '¿Qué significa la sigla MAPS en el contexto de este procedimiento?',
        options: ['Mejora la Actitud de las Personas en Seguridad', 'Manual de Acciones Preventivas de Seguridad', 'Metodología de Análisis de Peligros y Seguridad', 'Monitoreo de Accidentes y Prevención de Siniestros', 'Modelo de Auditoría de Procesos Seguros'],
        correct: 0,
        explanation: 'El procedimiento indica: "MAPS: Mejora la Actitud de las Personas en Seguridad."'
      },
      {
        q: '¿Cuál es el primer paso del Método MAPS para realizar una observación de seguridad?',
        options: ['DECIDIR hacer una observación de seguridad', 'ACTUAR de inmediato sin preparación', 'REPORTAR la tarjeta antes de observar', 'CORREGIR sin dialogar con el observado', 'No existe un primer paso definido'],
        correct: 0,
        explanation: 'El procedimiento indica que el Método MAPS consiste en: "DECIDIR hacer una observación de seguridad. DETENERSE y planificar la observación. OBSERVAR a las personas trabajando. ACTUAR... REPORTAR."'
      },
      {
        q: '¿Qué es un "Acto Inseguro" según las definiciones del procedimiento?',
        options: ['La omisión de actos necesarios para mantener la seguridad, incluyendo acciones y decisiones humanas que pueden causar una situación insegura', 'Un elemento del ambiente que representa un peligro, como una herramienta en mal estado', 'Una condición climática adversa', 'Un error de cálculo en la planificación de la obra', 'Una falla exclusivamente mecánica de un equipo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Acto Inseguro: omisión de actos necesarios para mantener la seguridad, se refiere a todas las acciones y decisiones humanas, que pueden causar una situación insegura o incidente."'
      },
      {
        q: '¿Cuántas tarjetas de observación mensual debe realizar como mínimo todo el personal operativo de la compañía?',
        options: ['Una', 'Dos', 'Tres', 'Cinco', 'No existe un mínimo mensual'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todo el personal Operativo de la compañía debe realizar como mínimo una tarjeta de observación mensual."'
      },
      {
        q: '¿Cuáles son las cuatro etapas de la metodología de detección de observaciones MAPS?',
        options: ['Realización de la Observación, Registro de la tarjeta, Evaluación y Control, Tratamiento', 'Planificación, Ejecución, Cierre, Archivo', 'Inspección, Sanción, Capacitación, Seguimiento', 'Detección, Reporte, Discusión, Olvido', 'Ninguna de las anteriores'],
        correct: 0,
        explanation: 'El procedimiento indica: "La metodología comprende cuatro etapas: Realización de la Observación. Registro de la tarjeta “MAPS”. Evaluación y Control. Tratamiento."'
      },
      {
        q: 'Según los ejemplos de ítems a observar, ¿qué sub-ítem se asocia a "Posiciones de las personas (Causa de lesiones)"?',
        options: ['Adoptar posiciones incómodas, realizar movimientos repetitivos, exposición a la línea de fuego', 'Falta de documentación del vehículo', 'Desconocimiento del procedimiento', 'Mal estado de la cartelería', 'Inadecuada gestión de residuos'],
        correct: 0,
        explanation: 'El procedimiento indica como sub-ítem evaluado de Posiciones de las personas: "Adopta Posiciones incomodas/Realiza Movimientos repetitivos/Realiza Sobreesfuerzo/Exposición a la línea de fuego/No Utiliza 3 puntos de apoyo."'
      },
      {
        q: '¿Qué actividad debe desarrollarse con naturalidad y nunca a escondidas, según las pautas de la observación MAPS?',
        options: ['La interacción con el personal durante la observación', 'La elaboración del informe anual de resultados', 'La carga del check-list vehicular', 'La firma del permiso de trabajo', 'La auditoría externa del sistema de gestión'],
        correct: 0,
        explanation: 'El procedimiento indica: "La actividad debe ser desarrollada con naturalidad, preferiblemente anunciada a la persona a observar y nunca a escondidas, pero tampoco debe provocar alteración alguna en la tarea observada."'
      },
      {
        q: '¿Qué se debe hacer inmediatamente finalizada la observación, según el procedimiento?',
        options: ['Entablar un diálogo entre observador y observado, creando un clima de confianza mutua', 'Enviar la tarjeta sin conversar con el trabajador', 'Sancionar automáticamente al trabajador observado', 'Ignorar el resultado si fue positivo', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Inmediatamente finalizada la Observación, debería entablarse el diálogo entre observador y observado, creando un clima de confianza mutua."'
      }
    ]
  },
  {
    id: 'gen009',
    name: 'OPS-PO-GEN N° 009 - Plan de Mantenimiento de Vehículos y Equipos',
    color: '#9b59b6',
    questions: [
      {
        q: 'Antes de realizar mantenimiento o reparar juntas o conexiones de equipos con energías acumuladas, ¿qué se debe asegurar?',
        options: ['El bloqueo y etiquetado de equipos, verificando que no haya energía almacenada', 'Que el equipo esté lleno de combustible', 'Que el equipo esté pintado', 'Que el clima sea soleado', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Deberá asegurarse de forma previa el bloqueo y etiquetado de equipos para su servicio o mantenimiento. Asegurar que los equipos estén apagados y hayan sido aislados, verificando y comprobando que no haya energía almacenada."'
      },
      {
        q: '¿Qué medida de control de seguridad y ambiente se debe asegurar en los mantenimientos menores realizados en Yacimientos ante potenciales derrames?',
        options: ['Sistema de contención y kit de emergencias ante derrames', 'Solo un extintor', 'Ningún control adicional', 'Un cartel de advertencia únicamente', 'Una carpa de lona'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todos los mantenimientos menores deberán efectuarse en sitios de obrador destinados a tal fin asegurando como medidas de control el uso de sistema de contención ante potenciales derrames y kit de emergencias ante derrames."'
      },
      {
        q: '¿Dónde se puede lavar un equipo que se encuentre en condiciones que exijan su lavado?',
        options: ['Solo en instalaciones habilitadas a tal efecto', 'En cualquier lugar de la obra', 'Directamente sobre la vía pública', 'En cualquier curso de agua cercano', 'No está permitido lavar equipos'],
        correct: 0,
        explanation: 'El procedimiento indica: "De encontrarse el equipo en condiciones que exijan su lavado, el mismo se realizará solo en instalaciones habilitadas a tal efecto."'
      },
      {
        q: '¿Según qué procedimiento se gestionan los residuos que surjan de los mantenimientos realizados en Yacimientos?',
        options: ['OPS-PO-GEN N°010 Gestión de Residuos', 'OPS-PO-GEN N°007 Uso de Vehículos', 'OPS-PO-GEN N°017 Espacio Confinado', 'OPS-PO-GEN N°032 Manipulación de Productos Químicos', 'No se menciona ningún procedimiento asociado'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los residuos que surjan de los mantenimiento realizados en Yacimientos se realizara conforme a lo establecido en el procedimiento OPS-PO-GEN N°010 Gestión de Residuos y sus registros correspondientes."'
      },
      {
        q: '¿En presencia de quién se libera la unidad una vez finalizado el mantenimiento y con la firma de qué documento?',
        options: ['En presencia del supervisor y con la firma del usuario del vehículo en la Orden de Trabajo', 'Sin ninguna supervisión', 'Solo con la firma del mecánico', 'Con la sola presencia del pañolero', 'No se requiere ninguna firma'],
        correct: 0,
        explanation: 'El procedimiento indica: "Al momento retirar la unidad, esta solo se liberará en presencia del supervisor y con la firma del usuario del vehiculo en la Orden de Trabajo."'
      }
    ]
  },
  {
    id: 'gen011',
    name: 'OPS-PO-GEN N° 011 - Programa de Acciones Disciplinarias',
    color: '#34495e',
    questions: [
      {
        q: '¿Cuáles son los tres tipos de sanciones disciplinarias que contempla el procedimiento según el art. 67 LCT?',
        options: ['Apercibimiento, suspensión y despido disciplinario con causa', 'Multa, reducción salarial y traslado', 'Advertencia verbal, capacitación obligatoria y cambio de turno', 'Amonestación, reentrenamiento y retiro de beneficios', 'Ninguna de las anteriores'],
        correct: 0,
        explanation: 'El procedimiento indica: "podrán ser: APERCIBIMIENTO... SUSPENSIÓN... DESPIDO DISCIPLINARIO CON CAUSA."'
      },
      {
        q: '¿Cuál es el máximo de días que puede durar una suspensión fundada en razones disciplinarias en un año?',
        options: ['15 días', '30 días', '45 días', '60 días', 'No existe límite'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las suspensiones fundadas en razones disciplinarias no podrán exceder de 30 días en 1 año."'
      },
      {
        q: '¿Qué política debe aplicarse siempre que se observe un desvío o incumplimiento al presente procedimiento?',
        options: ['La Política de Suspensión de Tareas', 'La Política de Sustentabilidad', 'La Política de Manejo Vehicular', 'La Política de Confidencialidad', 'Ninguna política en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de observar un desvío o incumplimiento al presente procedimiento se deberá aplicar en todos los casos la Política de Suspensión de Tareas."'
      },
      {
        q: '¿Qué lineamiento de OPS SRL incluye, entre otros, la Política de Alcohol y Drogas y las Reglas para Cuidar Vidas?',
        options: ['Las políticas internas de la compañía que son condición de empleo para todo el personal', 'Un simple recordatorio sin carácter obligatorio', 'Una guía opcional solo para nuevos empleados', 'Un documento exclusivo para contratistas', 'Ninguna de las anteriores'],
        correct: 0,
        explanation: 'El procedimiento indica: "OPS SRL cuenta con políticas internas... Dentro los lineamientos establecidos en OPS se encuentran los siguientes: Política de Sustentabilidad, Política de manejo vehicular, Política de Alcohol y Drogas, Política de suspensión de tareas... Su estricto cumplimiento es condición de empleo para todo nuestro personal."'
      },
      {
        q: '¿Qué aspectos se analizan para determinar el grado de sanción disciplinaria a aplicar?',
        options: ['El origen, causa y efecto del incumplimiento, incluyendo recurrencia y grado de formación del involucrado', 'Únicamente la antigüedad del empleado', 'Solo la opinión del cliente', 'El clima laboral general', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "El grado de sanción dependerá de la evaluación del origen, causa y efecto del incumplimiento... teniendo en cuenta la recurrencia, el grado de formación y toma de conciencia del involucrado."'
      }
    ]
  },
  {
    id: 'gen012',
    name: 'OPS-PO-GEN N° 012 - Ingreso, Egreso y Toma de Asistencia del Personal',
    color: '#16a085',
    questions: [
      {
        q: '¿Qué controles médicos incluye la etapa de preingreso para verificar el cumplimiento de las políticas de SSA?',
        options: ['Test de alcohol, detección de sustancias psicoactivas e índice de masa corporal (IMC)', 'Solo un análisis de sangre general', 'Únicamente control de presión arterial', 'Un examen de la vista', 'No se realiza ningún control en el preingreso'],
        correct: 0,
        explanation: 'El procedimiento indica: "el Departamento de Salud realiza los controles médicos establecidos, que incluyen: test de alcohol, detección de sustancias psicoactivas e índice de masa corporal (IMC), con el objetivo de verificar el cumplimiento de las políticas de Seguridad, Salud y Ambiente (SSA)."'
      },
      {
        q: '¿Qué estudios adicionales se incorporan en el examen para tareas con esfuerzo físico, trabajos en altura y espacios confinados?',
        options: ['Espirometría, examen equilibriométrico, electroencefalograma y examen psicotécnico', 'Solo un electrocardiograma', 'Únicamente análisis de orina', 'Una radiografía de tórax exclusivamente', 'No se agrega ningún estudio adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Examen para tareas con esfuerzo físico, trabajos en altura y espacios confinados: Comprende los estudios correspondientes al módulo de tareas livianas, incorporándose espirometría, examen equilibriométrico, electroencefalograma y examen psicotécnico."'
      },
      {
        q: '¿Qué certificación médica específica se debe contar cuando corresponda, además de la declaración jurada de antecedentes médicos?',
        options: ['Certificación médica de aptitud específica para trabajos en altura y espacios confinados', 'Un certificado de buena conducta', 'Una constancia de estudios secundarios', 'Un certificado de antecedentes penales únicamente', 'No se requiere ninguna certificación adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "En todos los casos se deberá contar con la declaración jurada de antecedentes médicos del/de la postulante y, cuando corresponda, con la certificación médica de aptitud específica para trabajos en altura y espacios confinados."'
      },
      {
        q: '¿Qué temas aborda la inducción obligatoria de todo el personal ingresante?',
        options: ['Calidad, Seguridad, Salud y Ambiente, Riesgos del Puesto de Trabajo y las Nueve Reglas de Vida', 'Solo la historia de la empresa', 'Únicamente el organigrama corporativo', 'Solo políticas de recursos humanos', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todo el personal ingresante debe realizar una inducción obligatoria en los siguientes ejes temáticos: Calidad, Seguridad, Salud y Ambiente, Riesgos del Puesto de Trabajo y las Nueve Reglas de Vida."'
      },
      {
        q: '¿Qué estudio complementario específico se añade para los conductores y operadores de maquinaria (maquinistas)?',
        options: ['Examen psicométrico adicional', 'Fondo de ojo', 'Prueba de alergias', 'Electrocardiograma de esfuerzo', 'Ninguno adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Conductores y operadores de maquinaria (maquinistas): examen psicométrico, adicional a los estudios contemplados en el módulo de tareas con esfuerzo físico."'
      }
    ]
  },
  {
    id: 'gen016',
    name: 'OPS-PO-GEN N° 016 - Áreas Clasificadas',
    color: '#f39c12',
    questions: [
      {
        q: '¿Qué es un "Área Peligrosa" según las definiciones del procedimiento de Áreas Clasificadas?',
        options: ['Aquella en donde existe la probabilidad de incendio, explosión por vapor de gases o líquidos volátiles u otros', 'Cualquier zona cercana a la oficina administrativa', 'Un área con señalización de tránsito vehicular', 'Un área donde se almacenan documentos', 'Una zona exclusivamente de uso peatonal'],
        correct: 0,
        explanation: 'El procedimiento indica: "Áreas peligrosas: Son aquellas en donde exista la probabilidad de incendio, explosión por vapor de gases o líquidos volátiles u otros."'
      },
      {
        q: '¿Qué caracteriza a la Zona 0 en la clasificación de áreas peligrosas?',
        options: ['Área donde está presente una atmósfera gaseosa explosiva en forma permanente o durante largos períodos', 'Área donde nunca puede haber atmósfera explosiva', 'Área exclusiva para trabajos administrativos', 'Área con prohibición de ingreso de vehículos únicamente', 'Área de almacenamiento de agua'],
        correct: 0,
        explanation: 'El procedimiento indica: "Zona 0: Área donde está presente una atmósfera gaseosa explosiva en forma permanente o durante largos períodos."'
      },
      {
        q: '¿Qué se considera un material "Inflamable" según la definición del procedimiento?',
        options: ['Un material líquido o gaseoso que tenga un punto de inflamación menor de 37.8°C (100°F)', 'Cualquier material sólido de origen metálico', 'Un material que no reacciona con el fuego', 'Un material con punto de inflamación mayor a 200°C', 'Un material que solo se enciende con explosivos'],
        correct: 0,
        explanation: 'El procedimiento indica: "Inflamable: Se asigna a un material líquido o gaseoso que tenga un punto de inflamación menor de 37.8 °C (100 °F)."'
      },
      {
        q: '¿Qué es obligatorio para cualquier tipo de soldadura o tarea que pueda generar chispa, fricción y/o llama abierta en áreas clasificadas?',
        options: ['El uso de carpas', 'El uso de música ambiental', 'El uso de un megáfono', 'El uso de un vehículo de apoyo', 'No se requiere ninguna medida especial'],
        correct: 0,
        explanation: 'El procedimiento indica: "Es obligatorio el uso de carpas para cualquier tipo de soldadura a realizar o tarea que pueda generar chispa, fricción y/o llama abierta."'
      },
      {
        q: '¿Qué queda estrictamente prohibido en áreas clasificadas, salvo autorización expresa por escrito del cliente?',
        options: ['El uso de celular, incluso en modo avión', 'El uso de casco de seguridad', 'El uso de botas de seguridad', 'El uso de guantes dieléctricos', 'El uso de ropa ignífuga'],
        correct: 0,
        explanation: 'El procedimiento indica: "Queda estrictamente prohibido el uso de celular en áreas clasificadas ni la utilización en cualquier otro modo como por ejemplo modo avión, salvo expresa autorización por escrito por parte del cliente."'
      },
      {
        q: '¿Qué deben tener en cuenta los cables de extensiones eléctricas y de electrodos para evitar contacto con conductores energizados?',
        options: ['NO deben tener empalmes', 'Deben estar pintados de rojo', 'Deben tener una longitud mínima de 50 metros', 'Deben estar enterrados', 'No existe ningún requisito especial'],
        correct: 0,
        explanation: 'El procedimiento indica: "Verificar que los enchufes, herramientas eléctricas y conexiones estén en perfecto estado para evitar contacto con conductores energizados. Los cables de extensiones eléctricas y cables de los electrodos. NO deben tener empalmes."'
      },
      {
        q: '¿Qué se debe hacer antes de iniciar un proceso de soldadura respecto a los equipos adyacentes?',
        options: ['Verificar que no contengan líquidos que emanen vapores inflamables', 'Pintarlos de color amarillo', 'Desconectarlos de la red eléctrica únicamente', 'Moverlos a otro sector sin verificación', 'No se requiere ninguna verificación'],
        correct: 0,
        explanation: 'El procedimiento indica: "Verificar desde el inicio, antes de iniciar un proceso de soldadura que los equipos adyacentes (Trampa de scraper, válvulas, pozos sumideros, otros) no contengan líquidos que emanen vapores inflamables."'
      },
      {
        q: '¿Qué se debe considerar respecto al viento antes de realizar trabajos de soldadura en áreas clasificadas?',
        options: ['La dirección del viento, para evitar que las chispas o vapores lleguen al sitio de la soldadura', 'La velocidad del viento es irrelevante', 'Solo importa la temperatura ambiente', 'El viento solo afecta a las tareas de pintura', 'No se menciona ningún control del viento'],
        correct: 0,
        explanation: 'El procedimiento indica: "Considerar la dirección del viento para evitar que las chispas viajen hacia las áreas clasificadas o que los vapores de las mismas lleguen al sitio de la soldadura. Efectuar el registro de medición de vientos y dirección."'
      },
      {
        q: '¿Sin qué documento no se pueden comenzar las tareas en un área clasificada, según los requisitos básicos?',
        options: ['Sin la autorización de un permiso de trabajo emitido por la comitente', 'Sin el manual del fabricante del equipo', 'Sin la factura de compra de materiales', 'Sin el organigrama de la empresa', 'No se requiere ningún documento'],
        correct: 0,
        explanation: 'El procedimiento indica: "No se comenzarán las tareas sin la autorización de un permiso de trabajo emitido por la comitente, donde constatará a qué tipo de área corresponde."'
      }
    ]
  },
  {
    id: 'gen017',
    name: 'OPS-PO-GEN N° 017 - Espacio Confinado',
    color: '#d35400',
    questions: [
      {
        q: '¿A partir de qué profundidad una excavación se considera un espacio confinado según los ejemplos del procedimiento?',
        options: ['Más de 0,50 m', 'Más de 1,20 m', 'Más de 2,50 m', 'Más de 3 m', 'Cualquier profundidad se considera espacio confinado'],
        correct: 1,
        explanation: 'El procedimiento indica como ejemplo de espacio confinado: "excavaciones de más de 1,20 m de profundidad."'
      },
      {
        q: '¿Qué caracteriza a un Espacio Confinado Clase A?',
        options: ['Existe un inminente peligro para la vida, generalmente por riesgos atmosféricos', 'No presenta ningún riesgo para la salud', 'Solo requiere el uso de calzado de seguridad', 'Es un espacio nuevo y limpio sin riesgos', 'Solo aplica a tanques pequeños'],
        correct: 0,
        explanation: 'El procedimiento indica: "Espacio confinado Clase A: Corresponde a aquellos donde existe un inminente peligro para la vida. Generalmente riesgos atmosféricos (gases inflamables y/o tóxicos, deficiencia o enriquecimiento de oxígeno, paredes o techo con peligro de derrumbe)."'
      },
      {
        q: '¿Por debajo de qué porcentaje de oxígeno en volumen de aire se considera que la atmósfera es asfixiante (deficiencia de oxígeno)?',
        options: ['19,5%', '21%', '23,5%', '16%', '10%'],
        correct: 0,
        explanation: 'El procedimiento indica: "Contenido de oxígeno: Es asfixiante al poseer menos del 19,5% de oxígeno en volumen del aire o sobreoxigenada con más del 23,5% de oxígeno en volumen del aire."'
      },
      {
        q: '¿Qué efecto produce en el organismo humano una concentración de oxígeno entre el 10% y el 6%?',
        options: ['Náuseas, vómitos, incapacidad de movimiento, inconsciencia seguida de muerte', 'Ningún efecto visible', 'Solo un leve aumento de la respiración', 'Mejora de la concentración mental', 'Picazón en la piel únicamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Entre un 10–6 %. Náuseas, vómitos. Incapacidad para desarrollar movimientos o pérdida del movimiento. Inconsciencia seguida de muerte."'
      },
      {
        q: '¿Qué tipo de equipo de protección respiratoria es normalmente el único adecuado para los riesgos de espacios confinados no ventilados?',
        options: ['El equipo de respiración aire asistido, que suministra aire descontaminado desde una fuente independiente', 'Una mascarilla de tela común', 'Lentes de seguridad con filtro', 'Tapones auditivos', 'Ningún equipo especial es necesario'],
        correct: 0,
        explanation: 'El procedimiento indica: "Normalmente el único EPR adecuado para los tipos de riesgos de los espacios confinados es el equipo de respiración aire asistido, que suministra al trabajador aire descontaminado desde una fuente independiente."'
      },
      {
        q: '¿Qué tipo de motores no deben nunca utilizarse en espacios confinados?',
        options: ['Motores de combustión interna, gasolina, diésel o gas', 'Motores eléctricos de baja tensión', 'Motores neumáticos', 'Ventiladores eléctricos', 'No existe ninguna restricción sobre motores'],
        correct: 0,
        explanation: 'El procedimiento indica: "Como norma general los motores de combustión interna, gasolina, diésel o gas, no deben nunca utilizarse en espacios confinados."'
      },
      {
        q: '¿Qué debe garantizar el sistema de consignación y señalización respecto a las fuentes de energía de un espacio confinado?',
        options: ['Evitar la puesta en servicio inadvertida y prematura de cualquier fuente de energía que pueda afectar al espacio', 'Permitir el encendido automático de los equipos', 'Facilitar el acceso sin restricciones', 'Nada en particular', 'Acelerar el proceso de ventilación'],
        correct: 0,
        explanation: 'El procedimiento indica: "El sistema de consignación y señalización debe evitar la puesta en servicio inadvertida y prematura de cualquier fuente de energía que pueda afectar al espacio confinado."'
      },
      {
        q: '¿Qué rol debe controlar en todo momento el ingreso y egreso del personal a un espacio confinado, dejando registro en el Anexo III?',
        options: ['El vigía', 'El chofer del camión', 'El pañolero', 'El administrador de obra', 'Ninguno en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deberá designar una persona como vigía, quien controlará en todo momento el ingreso y egreso del personal, dejando registro en el Anexo III."'
      },
      {
        q: '¿Qué debe realizar el Servicio Médico antes de comenzar cada tarea en espacio confinado, cuando corresponda?',
        options: ['Los controles médicos correspondientes y control de alcoholemia al personal', 'Solo una evaluación psicológica', 'Nada en particular', 'Únicamente medir la temperatura corporal', 'Solo verificar el estado de las vacunas'],
        correct: 0,
        explanation: 'El procedimiento indica: "Realizar los controles médicos correspondientes al personal que efectuará trabajos en espacios confinados y control de alcoholemia, cuando corresponda, y entregar un registro al Jefe de Obra, Supervisor y Técnico en Seguridad antes de comenzar cada tarea."'
      },
      {
        q: '¿Qué sucede con los Permisos de Trabajo relacionados si el Permiso de Entrada a un espacio confinado vence o se cancela?',
        options: ['Caducan también', 'Permanecen vigentes de todas formas', 'Se renuevan automáticamente', 'No existe relación entre ambos permisos', 'Se transfieren a otro espacio confinado'],
        correct: 0,
        explanation: 'El procedimiento indica: "El vencimiento o cancelación del Permiso de Entrada provocará la caducidad de los Permisos de Trabajo relacionados."'
      },
      {
        q: '¿Hasta qué distancia de visibilidad reducida por polvos o neblinas se considera un riesgo atmosférico en un espacio confinado?',
        options: ['Menos de 1,5 metros', 'Menos de 5 metros', 'Menos de 10 metros', 'Menos de 50 centímetros', 'No se considera un riesgo'],
        correct: 0,
        explanation: 'El procedimiento indica como riesgo atmosférico: "Residuos en forma de polvos o neblinas que oscurezcan el ambiente disminuyendo la visión a menos de 1,5 metros."'
      },
      {
        q: '¿Qué elemento de rescate se utiliza para la extracción en espacios confinados como excavaciones o cañerías cuando no se puede usar el trípode?',
        options: ['La tabla de inmovilización', 'Un megáfono', 'Una cuerda sin anclaje', 'Un extintor', 'Ningún elemento adicional es necesario'],
        correct: 0,
        explanation: 'El procedimiento indica: "Tabla de inmovilización: Esta será utilizada en la extracción de espacios confinados como excavaciones, cañerías o tuberías en las cuales la aplicación de un trípode no se puede contemplar."'
      }
    ]
  },
  {
    id: 'gen018',
    name: 'OPS-PO-GEN N° 018 - Gestión de Instrumentos de Medición',
    color: '#7f8c8d',
    questions: [
      {
        q: '¿Cada cuánto tiempo debe calibrarse un detector de gases según la tabla de validez de calibración?',
        options: ['3 meses', '6 meses', '12 meses', '24 meses', 'No requiere calibración periódica'],
        correct: 1,
        explanation: 'El procedimiento indica en la tabla de tiempo de calibración: "Detector de Gases: 6 meses."'
      },
      {
        q: '¿Cada cuánto tiempo debe calibrarse un alcoholímetro según la tabla de validez de calibración?',
        options: ['6 meses', '12 meses', '18 meses', '24 meses', 'No requiere calibración'],
        correct: 1,
        explanation: 'El procedimiento indica en la tabla de tiempo de calibración: "Alcoholímetro: 12 meses."'
      },
      {
        q: '¿Qué debe verificar el Técnico en Higiene y Seguridad antes de la ejecución de cualquier actividad respecto al instrumento solicitado?',
        options: ['Que el instrumento se encuentre calibrado y funcionando correctamente', 'Que el instrumento sea el más nuevo disponible', 'Que el instrumento tenga determinado color', 'Nada en particular', 'Que el instrumento sea de la marca Honeywell exclusivamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Previo a la ejecución de cualquier actividad debe verificar que el instrumento se encuentre calibrado y funcionando correctamente."'
      },
      {
        q: '¿Qué se debe hacer con un equipo de medición si se encuentra vencida su calibración, presenta falla o está en mal estado?',
        options: ['Enviarlo al administrador de instrumentos con su remito pertinente', 'Seguir utilizándolo igual', 'Desecharlo directamente', 'Prestarlo a otra obra sin informar', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de que el equipo no se encuentre en condiciones para ser utilizado, por estar vencida su calibración, presentar alguna falla o encontrarse en mal estado, el mismo se debe enviar al administrador de instrumentos, con su remito pertinente."'
      },
      {
        q: '¿Qué dato de identificación del equipo debe registrarse al realizar una medición, además de marca y modelo?',
        options: ['Fecha de calibración y vencimiento', 'El color del instrumento', 'El peso del instrumento', 'El idioma del manual', 'Ninguno en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "El personal que realiza mediciones, deberá identificar el equipo utilizado, Nº del instrumento, marca, modelo, rango si correspondiese, fecha de calibración y vencimiento en el registro de la medición."'
      }
    ]
  },
  {
    id: 'gen021',
    name: 'OPS-PO-GEN N° 021 - Control de Alcoholemia y Drogas',
    color: '#c0392b',
    questions: [
      {
        q: '¿Qué está expresamente prohibido respecto a presentarse a trabajar según el procedimiento de Control de Alcoholemia y Drogas?',
        options: ['Presentarse a trabajar bajo la influencia de bebidas alcohólicas y/o drogas', 'Llegar puntual al trabajo', 'Usar uniforme de la empresa', 'Portar documentación personal', 'Nada en particular'],
        correct: 0,
        explanation: 'El procedimiento indica: "Queda expresamente prohibido presentarse a trabajar y/o realizar actividades en nombre de la empresa, bajo la influencia de bebidas alcohólicas y/o drogas."'
      },
      {
        q: '¿A quién debe notificar el empleado el consumo de cualquier medicación que pudiese afectar su salud o seguridad?',
        options: ['Al servicio médico laboral y/o Dpto de RRHH y/o Dpto de SSA', 'Únicamente a sus compañeros de trabajo', 'A ninguna instancia, es información privada', 'Solo al cliente', 'Al sindicato exclusivamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los empleados deben notificar al servicio médico laboral y/o Dpto de RRHH y/o Dpto de SSA, del consumo de cualquier medicación que pudiese afectar su salud, seguridad."'
      },
      {
        q: '¿En qué circunstancias se pueden realizar los exámenes de alcohol y drogas según el procedimiento?',
        options: ['Al azar, por requerimiento del cliente, o con causa razonable', 'Únicamente una vez al año de forma programada', 'Solo si el empleado lo solicita voluntariamente', 'Solo después de un accidente grave', 'Nunca se realizan controles'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los mismos podrán realizarse: Al azar, Por requerimiento del cliente, Con causa razonable."'
      },
      {
        q: '¿Qué sucede si un empleado se niega a realizar los exámenes de alcohol, drogas o sustancias prohibidas?',
        options: ['Se considera una violación al procedimiento, quedando inhabilitado para prestar servicios en ese momento', 'No tiene ninguna consecuencia', 'Se le otorga un día libre', 'Se posterga el examen sin sanción', 'Se considera automáticamente negativo'],
        correct: 0,
        explanation: 'El procedimiento indica: "La negativa a realizar los exámenes de alcohol, y/o drogas o sustancias prohibidas, será considerada una violación a este procedimiento, quedando la persona involucrada inhabilitada para prestar servicios para la empresa en ese momento."'
      },
      {
        q: '¿Qué debe hacer la empresa si el resultado de la prueba de alcohol o drogas de un empleado es positivo?',
        options: ['Arbitrar los medios para que el empleado retorne a su domicilio de manera segura, sin continuar sus tareas', 'Permitir que el empleado siga trabajando con supervisión adicional', 'No informar a ningún área de la empresa', 'Realizar una contraprueba inmediata', 'Aplicar únicamente una advertencia verbal'],
        correct: 0,
        explanation: 'El procedimiento indica: "En este caso, el empleado no podrá iniciar o continuar con sus tareas y deberá dirigirse a su domicilio. La empresa deberá arbitrar los medios para que retorne a su domicilio de manera segura."'
      },
      {
        q: '¿Se realiza contraprueba en caso de que la prueba de alcohol o drogas resulte positiva?',
        options: ['No, no se realiza contraprueba', 'Sí, siempre se realiza una segunda prueba de control', 'Solo si el empleado la solicita por escrito', 'Solo si el resultado fue de drogas, no de alcohol', 'Depende exclusivamente del cliente'],
        correct: 0,
        explanation: 'El procedimiento indica tanto para la prueba de alcohol como de drogas: "No se realizará contraprueba."'
      },
      {
        q: '¿Cómo se considera una muestra de orina ante la sospecha de alteración de la misma?',
        options: ['Se considerará positivo y se enviarán los resultados para su resolución', 'Se descarta y no se toma ninguna medida', 'Se considera automáticamente negativo', 'Se repite sin ninguna consecuencia', 'Se ignora la sospecha'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de sospecha de alteración de la muestra de orina... se considerará positivo y se enviaran los resultados para su resolución."'
      },
      {
        q: '¿Quiénes acompañan al empleado al sanitario para la toma de la muestra de orina?',
        options: ['Personal del mismo sexo', 'Cualquier persona disponible, sin distinción', 'Nadie, se realiza en total soledad', 'Un representante sindical únicamente', 'El cliente exclusivamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "El empleado se dirigirá al sanitario acompañado por personal (del mismo sexo) donde deberá depositar su orina en el recipiente esterilizado destinado para tal fin."'
      }
    ]
  },
  {
    id: 'gen020',
    name: 'OPS-PO-GEN Nº 020 - Gerenciamiento de Viajes',
    color: '#bf5656',
    questions: [
      {
        q: '¿Cuál es el objetivo principal del procedimiento de Gerenciamiento de Viajes?',
        options: ['Reducir costos de combustible de la flota', 'Evitar accidentes vehiculares, controlar y brindar asistencia a los conductores en viajes no programados', 'Establecer el cronograma de mantenimiento de vehículos', 'Definir las rutas turísticas autorizadas para el personal', 'Controlar el consumo de neumáticos de la flota'],
        correct: 1,
        explanation: 'El procedimiento indica: "Con el fin de evitar accidentes vehiculares, controlar y brindar asistencia a los conductores se establece la confección obligatoria del Gerenciamiento de viaje para los conductores que realicen movimientos que no se hayan contemplado en la Hoja de Ruta o viaje no programado."'
      },
      {
        q: '¿Qué se entiende por "viaje no programado" según este procedimiento?',
        options: ['Un viaje realizado los fines de semana', 'Un viaje internacional sin autorización previa', 'Viajes que se realizan sin planificación previa, como asistencia a vehículos dañados o extensiones horarias de trabajo', 'Un viaje realizado por un conductor sin licencia', 'Un viaje con más de 3 pasajeros'],
        correct: 2,
        explanation: 'El procedimiento define: "Viaje no programado: Son viajes que se realizan sin planificación previa (asistencia a vehículos dañados, extensiones horarias de trabajo)."'
      },
      {
        q: 'Si el nivel de riesgo de un viaje fuera de programa supera los 20 puntos (Nivel 3), ¿qué sucede?',
        options: ['Lo aprueba directamente el Gerente de Proyecto', 'El viaje NO se realiza ya que no está autorizado por OPS SRL', 'Se aprueba solo con autorización telefónica', 'Se debe esperar 24 horas para reevaluar el riesgo', 'Se realiza únicamente en horario diurno'],
        correct: 1,
        explanation: 'El procedimiento establece: "Nivel 3 de riesgo (más de 20 puntos) el viaje NO se realiza ya que no está autorizado por OPS SRL."'
      },
      {
        q: '¿Quién puede aprobar un viaje de Nivel 1 de riesgo (hasta 17 puntos)?',
        options: ['El Gerente de SSMA únicamente', 'El Jefe de Obra / Base / Logística', 'El Coordinador de Seguridad Vial exclusivamente', 'Cualquier compañero de trabajo', 'El propio conductor'],
        correct: 1,
        explanation: 'El procedimiento indica: "Nivel 1 de riesgo (hasta 17 puntos) el viaje será aprobado por el Jefe de Obra / Base /Logística."'
      },
      {
        q: 'Según las recomendaciones de seguridad de cumplimiento obligatorio, ¿qué riesgos de la ruta debe conocer el conductor?',
        options: ['Solo el estado del pavimento', 'Estado de la ruta, clima, peatones, motociclistas y animales sueltos', 'Únicamente la ubicación de estaciones de servicio', 'Solo el horario de circulación permitido', 'Solo la cantidad de peajes en el recorrido'],
        correct: 1,
        explanation: 'El procedimiento establece: "El conductor deberá tener conocimiento de los riesgos de la ruta: Estado de la ruta, Clima, Peatones, Motociclistas, Animales Sueltos."'
      },
      {
        q: '¿Qué está prohibido durante la conducción vehicular según este procedimiento?',
        options: ['Usar el aire acondicionado', 'Fumar o consumir alimentos dentro de los vehículos', 'Escuchar la radio', 'Usar el GPS del vehículo', 'Llevar más de un acompañante'],
        correct: 1,
        explanation: 'El procedimiento indica: "No está permitido durante la conducción vehicular fumar o consumir alimentos dentro de los vehículos."'
      },
      {
        q: '¿Qué debe hacer el chofer si, durante la conducción nocturna, las luces del vehículo no están en condiciones?',
        options: ['Continuar el viaje reduciendo la velocidad', 'Detener el vehículo y dar aviso a Logística', 'Esperar a llegar a destino para informar', 'Utilizar las luces de emergencia hasta el final del viaje', 'Pedir a un acompañante que ilumine con una linterna'],
        correct: 1,
        explanation: 'El procedimiento establece: "En caso de conducción nocturna el chofer deberá verificar el funcionamiento de las luces y en caso de que las mismas no estén en condiciones detener el vehículo y dar aviso a Logística."'
      },
      {
        q: '¿Qué está explícitamente prohibido para el conductor en relación al transporte de personas?',
        options: ['Transportar personal ajeno a la empresa', 'Transportar herramientas', 'Transportar más de un bolso', 'Llevar agua potable', 'Usar cinturón de seguridad'],
        correct: 0,
        explanation: 'El procedimiento indica: "El conductor debe estar informado que se encuentra prohibido transportar personal ajeno a la empresa."'
      },
      {
        q: '¿Qué debe hacer el conductor si detecta que debe modificar la ruta aprobada en el Gerenciamiento de viaje (por ejemplo, por corte de ruta)?',
        options: ['Continuar el viaje por la ruta alternativa sin avisar', 'Comunicar los motivos al Coordinador de Seguridad Vial y/o Logística y esperar su aprobación antes de continuar', 'Regresar inmediatamente al punto de origen', 'Detener el vehículo y esperar indefinidamente sin comunicarse', 'Avisar únicamente al finalizar el viaje'],
        correct: 1,
        explanation: 'El procedimiento establece: "En caso de tener que modificar la ruta aprobada en el Gerenciamiento de viaje (corte de ruta, modificación de trabajos asignados, etc.) el conductor deberá comunicar los motivos al Coordinador de Seguridad Vial y/o Departamento de Logística, y esperar su aprobación antes de continuar el viaje."'
      },
      {
        q: '¿Qué ocurre si en una emergencia por accidente se necesita autorizar la salida de un vehículo fuera del procedimiento habitual?',
        options: ['No puede autorizarse bajo ninguna circunstancia', 'Únicamente el Jefe de Obra podrá autorizar la salida del vehículo', 'Lo autoriza cualquier empleado presente', 'Se requiere autorización del comitente', 'Se debe esperar a la Gerencia General'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de una emergencia ante un accidente únicamente el jefe de obra podrá autorizar la salida de un vehículo."'
      },
    ]
  },
  {
    id: 'gen022',
    name: 'OPS-PO-GEN Nº 022 - Armado y Uso de Andamio',
    color: '#bf5e56',
    questions: [
      {
        q: '¿Qué es un andamio según las definiciones de este procedimiento?',
        options: ['Una estructura permanente de hormigón armado', 'Una estructura de carácter temporal, compuesta de plataformas y defensas de protección, que se utiliza para realizar trabajos en altura', 'Un vehículo especial para transporte de materiales en altura', 'Un sistema de izaje mecánico', 'Una herramienta manual de corte'],
        correct: 1,
        explanation: 'El procedimiento define: "Andamio: Es una estructura de carácter temporal, compuesta de plataformas y defensas de protección, que se utiliza para realizar trabajos en altura."'
      },
      {
        q: '¿A partir de qué altura los andamios deben ser dimensionados en base a memorias de cálculo realizadas por personal calificado?',
        options: ['3 metros', '6 metros', '10 metros', '12 metros', 'No se requiere nunca memoria de cálculo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todos los andamios que superen los SEIS METROS (6 m.) de altura, a excepción de los colgantes o suspendidos, deben ser dimensionados en base a memorias de cálculos realizadas por personal calificado."'
      },
      {
        q: '¿A qué altura debe ubicarse la baranda superior de toda plataforma de trabajo de un andamio?',
        options: ['50 centímetros', '70 centímetros', '1 metro', '1,5 metros', '2 metros'],
        correct: 2,
        explanation: 'El procedimiento establece: "Toda plataforma de trabajo deberá tener una baranda superior ubicada a UN METRO (1 m.) de altura, una baranda intermedia a CINCUENTA CENTIMETROS (50 cm.) de altura, rodapié en todo el perímetro en contacto con la plataforma."'
      },
      {
        q: '¿Qué elementos de protección personal son obligatorios para todo montador de andamio?',
        options: ['Solo casco y guantes', 'Casco, guantes, calzado de seguridad, indumentaria de trabajo, anteojos de seguridad y arnés de seguridad con cola de amarre (cuando aplica)', 'Únicamente protección auditiva', 'Solo arnés de seguridad', 'Traje ignífugo completo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todo montador deberá utilizar en forma obligatoria Equipos de Protección Personal en óptimas condiciones estos serán: cascos, guantes, calzado de seguridad, indumentaria de trabajo, anteojos de seguridad y arnés de seguridad con cola de amarre con cola de amarre, este último, cuando se encuentre en un plano horizontal de trabajo mayor a 2 metros de altura."'
      },
      {
        q: '¿A partir de qué altura de trabajo en un plano horizontal es obligatorio el uso de arnés de seguridad con cola de amarre?',
        options: ['1 metro', '1,5 metros', '2 metros', '3 metros', '5 metros'],
        correct: 2,
        explanation: 'El procedimiento especifica que el arnés de seguridad con cola de amarre es obligatorio "cuando se encuentre en un plano horizontal de trabajo mayor a 2 metros de altura."'
      },
      {
        q: '¿Qué documento debe poseer todo trabajador que realice trabajos en altura en andamios?',
        options: ['Un examen médico apto para dicha tarea, emitido por medicina laboral', 'Un certificado de manejo de autoelevadores', 'Una licencia de conducir profesional', 'Un certificado de primeros auxilios únicamente', 'Un seguro de vida privado'],
        correct: 0,
        explanation: 'El procedimiento establece: "Todo trabajador que realice trabajos en altura deberá contar con un examen médico apto para dicha tarea, emitido por medicina laboral de OPS o de la contratista/proveedor."'
      },
      {
        q: '¿Qué se debe hacer si durante el desplazamiento de un andamio con ruedas se detectan interferencias aéreas críticas?',
        options: ['Continuar el movimiento con precaución extrema', 'Los andamios serán desarmados', 'Se debe bajar la velocidad de desplazamiento', 'Solo se reduce la altura del andamio', 'Se coloca una bandera de advertencia y se continúa'],
        correct: 1,
        explanation: 'El procedimiento establece como Regla de vida: "Antes de iniciar cada movimiento se debe verificar visualmente el área ya que de existir interferencias criticas los andamios serán desarmados."'
      },
      {
        q: '¿Está permitido que haya personas sobre la plataforma mientras se desplaza un andamio con ruedas?',
        options: ['Sí, siempre que usen arnés', 'No, nunca se debe desplazar con personas arriba de la plataforma', 'Sí, pero solo una persona', 'Sí, si el desplazamiento es menor a 2 metros', 'Solo el montador puede permanecer arriba'],
        correct: 1,
        explanation: 'El procedimiento indica: "El andamio que posea ruedas se podrá desplazar, nunca con personas arriba de la plataforma, posteriormente se deberán verificar las uniones del mismo luego del movimiento."'
      },
      {
        q: '¿Sobre qué tipo de piso solo pueden desplazarse los andamios con ruedas, según el procedimiento?',
        options: ['Sobre cualquier tipo de terreno natural', 'Sobre suelo hormigonado apto o, en caso de tanques, el piso metálico del tanque', 'Sobre terreno de ripio compactado', 'Sobre superficies de madera', 'Sobre cualquier superficie nivelada, sin restricción de material'],
        correct: 1,
        explanation: 'El procedimiento establece que "los andamios con ruedas solo podrán se desplazado sobre suelo hormigonado apto o en caso de tanques el piso metálico del tanque."'
      },
      {
        q: '¿Qué colores de tarjetas identifican el estado de un andamio según el procedimiento?',
        options: ['Verde, amarillo y rojo para habilitado, en construcción y prohibido', 'Tarjetas de identificación de estado: habilitado, no habilitado o en construcción (TA 01, 02, 03)', 'Solo tarjetas blancas para todos los estados', 'Azul para habilitado y naranja para no habilitado', 'No se requiere ningún tipo de identificación'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todo andamio deberá estar identificado en su estado, habilitado, no habilitado o en construcción. (ver anexo TA 01, 02, 03)."'
      },
      {
        q: '¿Qué color de tarjeta se coloca durante la etapa de construcción del andamio, al unir los elementos verticales?',
        options: ['Roja', 'Amarilla "construcción"', 'Verde', 'Azul', 'Negra'],
        correct: 1,
        explanation: 'El procedimiento indica: "En esta etapa se colocará una tarjeta identificativa de color amarillo \'construcción\' (Ver anexo TA 03)."'
      },
      {
        q: '¿Quién coloca la tarjeta de habilitación verde del andamio una vez finalizado el montaje?',
        options: ['Cualquier operario montador', 'El técnico de SSA con conocimiento en construcción de andamio, previo chequeo con el supervisor', 'El jefe de obra sin verificación previa', 'El proveedor del andamio', 'El ayudante de montadores'],
        correct: 1,
        explanation: 'El procedimiento establece: "El técnico de SSA con conocimiento en construcción de andamio colocara la tarjeta de habilitación color verde (ver anexo TA01), previo chequeo y control con el supervisor de la actividad."'
      },
      {
        q: '¿Qué recomienda el procedimiento respecto a las piezas y partes de andamios de distintas marcas?',
        options: ['Pueden intercambiarse si son de tamaño similar', 'Nunca deberán utilizarse o intercambiarse partes por más parecidas que sean, siguiendo siempre las recomendaciones del fabricante', 'Se pueden combinar libremente para abaratar costos', 'Solo se pueden mezclar piezas verticales', 'Es indiferente mientras se haga la prueba de carga'],
        correct: 1,
        explanation: 'El procedimiento establece: "PARA EL ARMADO Y USO DE ANDAMIO SE SEGUIRAN SIEMPRE LAS RECOMENDACIONES DEL FABRICANTE. NUNCA DEBERAN UTILIZARSE O INTERCAMBIARSE PARTES POR MAS PARECIDA QUE SEAN."'
      },
      {
        q: '¿Cuánto soporta de carga 1 m² de plataforma de madera según este procedimiento?',
        options: ['100 kg/m²', '150 kg/m²', '200 kg/m²', '300 kg/m²', '360 kg/m²'],
        correct: 2,
        explanation: 'El procedimiento indica: "1 mt2 de plataforma madera soportan 200 kg/m2."'
      },
      {
        q: '¿Cuánto soporta de carga 1 m² de plataforma de acero según este procedimiento?',
        options: ['200 kg/m²', '250 kg/m²', '300 kg/m²', '360 kg/m²', '400 kg/m²'],
        correct: 3,
        explanation: 'El procedimiento establece: "1 mt2 de plataforma de Acero soporta 360 Kg/m2."'
      },
      {
        q: '¿Qué función cumple el tablón de reparto bajo las bases del andamio?',
        options: ['Mejorar la estabilidad o nivelación del suelo', 'Asegurar el reparto de descarga de esfuerzos al terreno en forma uniforme, nunca mejorar la estabilidad o nivelación del suelo', 'Servir como escalera de acceso', 'Reemplazar a la base regulable', 'Actuar como baranda de protección'],
        correct: 1,
        explanation: 'El procedimiento indica: "se utilizarán tablones de reparto de la medida recomendada... solo para asegurar el reparto de descarga de esfuerzos al terreno en forma uniforme. Bajo ninguna circunstancia el tablón de reparto mejora la estabilidad o nivelación del suelo."'
      },
      {
        q: 'Al montar el segundo nivel del andamio, ¿cómo debe posicionarse el montador para evitar riesgos?',
        options: ['Puede ubicarse libremente en cualquier posición', 'Desde la escalera, sacando el tronco a través de la trampilla de la plataforma, quedando protegida la parte inferior del cuerpo', 'Debe trabajar colgado del exterior del andamio', 'Debe subir por el exterior usando las diagonales como apoyo', 'Solo puede acceder mediante una grúa'],
        correct: 1,
        explanation: 'El procedimiento describe: "El montador se posicionará desde la escalera y sacará el tronco a través de la trampilla de la plataforma, quedando protegida la parte inferior del cuerpo."'
      },
      {
        q: '¿A qué distancia máxima respecto al hombro, cabeza o cara debe trabajar el operario de montaje al conectar horizontales y diagonales?',
        options: ['Puede trabajar por encima del hombro o cabeza sin restricción', 'Nunca por encima del hombro o cabeza o a nivel de la cara', 'Hasta 50 cm por encima de la cabeza', 'Solo se permite a nivel de la cintura', 'No hay ninguna restricción indicada'],
        correct: 1,
        explanation: 'El procedimiento indica que el operario "deberá utilizar una plataforma segura y amplia para alcanzar esta altura y facilitar el montaje y ajustes a nivel seguro nunca por encima del hombro o cabeza o a nivel de la cara."'
      },
      {
        q: '¿Qué elementos se colocan al finalizar el montaje del andamio para señalizar el área de trabajo en altura?',
        options: ['Solo carteles de "Peligro"', 'Malla reticulada o cinta de peligro, para señalizar el área y la posible caída de objetos', 'Luces de emergencia parpadeantes', 'Un cerco eléctrico perimetral', 'Ninguna señalización adicional es necesaria'],
        correct: 1,
        explanation: 'El procedimiento indica: "Una vez finalizado el montaje se colocará malla reticulada o cinta de peligro, con el fin de señalizar el área de trabajo en altura y la posible caída de objetos."'
      },
      {
        q: '¿Qué se debe hacer con una herramienta que se encuentra dañada por golpes en la zona de resguardo de piezas de andamios?',
        options: ['Usarla igualmente si el daño es leve', 'Deberán ser reemplazadas por piezas originales', 'Repararla con cinta aisladora', 'Guardarla para usarla en otra obra menos exigente', 'Entregarla a un contratista externo'],
        correct: 1,
        explanation: 'El procedimiento señala que se debe evitar que las piezas sufran daños por golpes, "si esto ocurre deberán ser reemplazados por piezas originales."'
      },
      {
        q: '¿Qué debe hacer un operario que observa una anomalía durante la inspección visual de las partes de un andamio?',
        options: ['Ocultarlo para no demorar la tarea', 'Informarlo para que las piezas dañadas sean reemplazadas, sin ocultarlo en ningún caso', 'Reparar la pieza con herramientas improvisadas', 'Continuar trabajando normalmente', 'Esperar a que otro operario lo detecte'],
        correct: 1,
        explanation: 'El procedimiento establece: "Se deben inspeccionar visualmente las partes de los andamios siempre y realizar el check list del estado del mismo informando si hubiere daños para que sean reemplazadas. En ningún caso el operario que observe anomalías debe ocultarlo."'
      },
      {
        q: '¿Cuál es la "Recomendación segura" destacada en el punto 5.4 del procedimiento de andamios?',
        options: ['Usar siempre casco reforzado', 'Atarse a la vida', 'Trabajar siempre en pareja', 'No subir con herramientas', 'Mantener distancia social'],
        correct: 1,
        explanation: 'El procedimiento titula el punto 5.4 como: "RECOMENDACIÓN SEGURA: ATARSE A LA VIDA."'
      },
    ]
  },
  {
    id: 'gen023',
    name: 'OPS-PO-GEN Nº 023 - Lavado de Equipos',
    color: '#bf6656',
    questions: [
      {
        q: '¿Quién puede utilizar las instalaciones del lavadero de equipos según el procedimiento?',
        options: ['Cualquier persona que transite por la base', 'Solo el personal capacitado para las tareas', 'Únicamente personal contratista', 'Solo el jefe de base', 'Cualquier conductor de paso'],
        correct: 1,
        explanation: 'El procedimiento establece: "Solo utilizará las instalaciones el personal capacitado para las tareas."'
      },
      {
        q: '¿Qué condición debe cumplirse con el motor del vehículo al realizar el lavado?',
        options: ['Debe permanecer encendido para calentar el motor', 'El motor del vehículo deberá estar apagado y no habrá personas dentro del mismo', 'Debe estar en marcha mínima (ralentí)', 'Es indiferente el estado del motor', 'Debe estar encendido con el aire acondicionado funcionando'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para realizar el lavado el motor del vehículo deberá estar apagado y no habrá personas dentro del mismo."'
      },
      {
        q: '¿Qué se debe verificar en el equipo de lavado antes de su uso, como condición de seguridad?',
        options: ['Solo el color del equipo', 'Que esté en condiciones de uso, chequeando acoples, conexiones eléctricas, puesta a tierra y pérdidas', 'Únicamente el nivel de combustible', 'La antigüedad del fabricante', 'El peso del equipo'],
        correct: 1,
        explanation: 'El procedimiento establece: "Verificar que el equipo de lavado esté en condiciones de uso, chequear acoples, conexiones eléctricas, puesta a tierra, perdidas, entre otros."'
      },
      {
        q: '¿Qué se debe hacer si se detecta un desvío o condición insegura en las instalaciones del lavadero?',
        options: ['Continuar el lavado con precaución', 'Suspender el lavado y dar aviso al personal de mantenimiento', 'Reportarlo únicamente al finalizar la jornada', 'Resolverlo uno mismo sin avisar', 'Ignorarlo si no afecta directamente la tarea'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el caso de que se detecte algún desvío o condición insegura en las instalaciones, se deberá suspender el lavado y se dará aviso al personal de mantenimiento, quien deberá chequear el buen funcionamiento del mismo."'
      },
      {
        q: '¿Qué actividad está prohibida realizar en el sector del lavadero, además del lavado de vehículos?',
        options: ['Guardar herramientas menores', 'Mantenimientos de maquinarias y vehículos, ya que es de uso exclusivo para limpieza', 'Estacionar vehículos de forma temporal', 'Realizar inspecciones visuales', 'Reunirse con el personal de seguridad'],
        correct: 1,
        explanation: 'El procedimiento establece: "El lavadero es de uso exclusivo para la limpieza de los vehículos. No se realizarán mantenimientos de maquinarias y vehículos en este sector."'
      },
    ]
  },
  {
    id: 'gen024',
    name: 'OPS-PO-GEN Nº 024 - Control de Herramientas y Equipos',
    color: '#bf6e56',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento de Control de Herramientas y Equipos?',
        options: ['Reducir el costo de compra de herramientas nuevas', 'Establecer criterios de control mediante etiquetas adhesivas de colores mensuales para eliminar peligros y reducir riesgos de seguridad y salud', 'Definir el horario de uso del pañol', 'Establecer un ranking de operarios más productivos', 'Determinar el color institucional de la empresa'],
        correct: 1,
        explanation: 'El procedimiento establece: "Establecer y definir los criterios para el control de Herramientas/Accesorios y Equipos, utilizadas en Obra o en base, mediante la utilización de etiquetas adhesivas de colores mensuales con el objetivo de eliminar los peligros y reducir los riesgos de seguridad y salud al personal, proteger el ambiente y las instalaciones."'
      },
      {
        q: '¿Con qué frecuencia mínima se deben inspeccionar las herramientas y equipos en general?',
        options: ['Semanalmente', 'Mensualmente', 'Trimestralmente', 'Semestralmente', 'Anualmente'],
        correct: 1,
        explanation: 'El procedimiento indica: "mensualmente los mismos serán sometidos a una inspección exhaustiva por personal calificado y autorizado."'
      },
      {
        q: 'Para herramientas/equipos asociados a riesgos significativos o moderados (como amoladoras o tableros eléctricos), ¿cuándo debe efectuarse el control?',
        options: ['Solo una vez al mes, igual que el resto de las herramientas', 'Antes de iniciar la tarea, además de la inspección mensual', 'Solo cuando el pañol lo solicite', 'Una vez al año junto con la auditoría general', 'No requieren control adicional'],
        correct: 1,
        explanation: 'El procedimiento establece: "La frecuencia de control mensual no exime de que, en el caso de herramientas/equipos asociados a riesgos significativos o moderados tales como amoladoras, compactadores manuales, tableros eléctricos entre otros; el control se efectué antes de iniciar la tarea."'
      },
      {
        q: '¿Qué obligación tiene cada operario independientemente de las inspecciones periódicas programadas?',
        options: ['Ninguna, es responsabilidad exclusiva del pañol', 'Inspeccionar visualmente su equipo/herramienta antes de comenzar a utilizarlo y verificar su buen estado de funcionamiento', 'Comprar sus propias herramientas', 'Reportar solo si la herramienta es nueva', 'Firmar una planilla sin inspección física'],
        correct: 1,
        explanation: 'El procedimiento indica: "cada operario tiene la obligación de inspeccionar visualmente su equipo/herramienta antes de comenzar a utilizarlo y verificar que el mismo se encuentra en buenas condiciones de funcionamiento cumpliendo con toda la normativa de seguridad vigente."'
      },
      {
        q: '¿Qué está prohibido hacer con una herramienta que presenta un defecto o anomalía y no tiene la calcomanía del color del período correspondiente?',
        options: ['Utilizarla igualmente si la tarea es urgente', 'El operario en ningún caso deberá utilizarla', 'Utilizarla solo para tareas menores', 'Prestarla a otro operario', 'Usarla hasta el final de la jornada y luego reportarla'],
        correct: 1,
        explanation: 'El procedimiento establece: "En ningún caso el operario deberá utilizará una herramienta, equipo o accesorio que presente algún defecto, anomalía y que no disponga de la calcomanía autoadhesiva cuyo color sea el correspondiente al periodo de inspección."'
      },
      {
        q: 'Según el instructivo paso a paso, ¿qué ocurre si la herramienta se encuentra defectuosa o con falta de alguna protección?',
        options: ['Se repara en el lugar de trabajo por el mismo operario', 'Se retira de servicio para su posterior reparación o reemplazo', 'Se continúa usando hasta el final de la obra', 'Se destruye inmediatamente sin informar', 'Se le coloca la cinta del mes igualmente'],
        correct: 1,
        explanation: 'El procedimiento indica en el Paso 3: "En caso de encontrar la herramienta / accesorio defectuosa o con falta de alguna protección, se retirara de servicio para su posterior reparación o reemplazo."'
      },
      {
        q: '¿Qué color corresponde al mes de Abril según la tabla de colores mensuales del procedimiento?',
        options: ['Azul', 'Rojo', 'Verde', 'Amarillo', 'Negro'],
        correct: 3,
        explanation: 'La tabla de colores del procedimiento indica que para el mes de "Abril" el color es "Amarillo."'
      },
      {
        q: '¿Quién debe asegurar que se difundan al personal las medidas de seguridad del fabricante indicadas en manuales y fichas de uso de herramientas/equipos?',
        options: ['Solo el personal operativo', 'Los Coordinadores de SSA/Técnicos en Seguridad y los Supervisores', 'Únicamente el pañolero', 'El cliente comitente', 'El Gerente de RRHH'],
        correct: 1,
        explanation: 'El procedimiento asigna como tarea a los Coordinadores de SSA/Técnicos en Seguridad: "Asegurar que se difundan al personal las medidas de seguridad del fabricante indicadas en los manuales, especificaciones técnicas y fichas de uso de herramientas/equipos", responsabilidad que también tienen los Supervisores.'
      },
    ]
  },
  {
    id: 'gen025',
    name: 'OPS-PO-GEN Nº 025 - Carga y Descarga de Equipos',
    color: '#bf7656',
    questions: [
      {
        q: '¿Cuánto tiempo aproximado demora la inspección previa obligatoria del equipo de transporte, según el procedimiento?',
        options: ['Más de 30 minutos', 'No más de 5 minutos', '1 hora completa', '15 minutos exactos', 'No tiene un tiempo estimado'],
        correct: 1,
        explanation: 'El procedimiento indica: "La inspección previa del equipo es una obligación... Dicha inspección, que no demora más de 5 minutos, permite detectar potenciales defectos y, en consecuencia, solucionarlos antes de que se produzcan fallas mayores."'
      },
      {
        q: '¿Qué se debe evitar si el piso del carretón se encuentra mojado?',
        options: ['Cargar equipos con neumáticos', 'Cargar ningún equipo con orugas metálicas', 'Transportar cualquier tipo de carga', 'Utilizar rampas de carga', 'Conducir de noche'],
        correct: 1,
        explanation: 'El procedimiento establece: "En caso de que el piso del carretón se encontrase mojado no es aconsejable cargar ningún equipo con orugas metálicas."'
      },
      {
        q: '¿Con cuántos sistemas de sujeción externos como mínimo debe asegurarse un equipo cargado en el carretón, además de su propio sistema de bloqueo?',
        options: ['Uno', 'No menos de dos (cadenas y sus respectivos sistemas de ajuste)', 'Tres como mínimo obligatorio', 'No se requiere sujeción externa si el equipo tiene orugas', 'Cuatro sistemas independientes'],
        correct: 1,
        explanation: 'El procedimiento indica: "Una vez cargado el equipo, el mismo será inmovilizado por su propio sistema (bloqueos) y por no menos de dos sistemas de sujeción externo (cadenas y sus respectivos sistemas de ajuste)."'
      },
      {
        q: '¿Qué está terminantemente prohibido respecto a las líneas eléctricas aéreas durante maniobras con equipos?',
        options: ['Pasar a más de 10 metros de distancia', 'Que la máquina realice excavaciones en cercanías o cruce por debajo de líneas eléctricas sin los limitadores de altura o acercamiento', 'Detener el equipo cerca de las líneas', 'Circular en horario diurno cerca de líneas eléctricas', 'Usar grúas cerca de postes de madera'],
        correct: 1,
        explanation: 'El procedimiento establece: "Queda Terminantemente Prohibido que la maquina realice excavaciones en cercanías o que cruce por debajo de las líneas eléctricas sin los limitadores de altura o de acercamiento."'
      },
      {
        q: '¿Cuál es la distancia mínima de colocación de delimitador para líneas eléctricas de hasta 50 KV?',
        options: ['1 metro', '2 metros', '3 metros', '5 metros', '10 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "Para líneas hasta 50 KV, la distancia de colocación de delimitador no deberá ser menor de 3 metros."'
      },
      {
        q: '¿Cómo se calcula la distancia mínima de delimitador para líneas de más de 50 KV?',
        options: ['Siempre 3 metros fijos sin importar el voltaje', '3 metros más 1 cm por cada KV adicional', '5 metros fijos para cualquier voltaje superior', '1 metro por cada 10 KV adicionales', 'No se requiere delimitador adicional'],
        correct: 1,
        explanation: 'El procedimiento establece: "Para líneas de más de 50 KV, la distancia mínima de colocación de delimitador debe ser de 3 metros más 1 cm. por cada KV adicional."'
      },
      {
        q: '¿Qué se debe hacer si se encuentra un limitador de altura caído por acción del viento?',
        options: ['Continuar la actividad con precaución', 'Parar la actividad hasta que se restituyan las barreras de trabajo seguro', 'Reemplazarlo al finalizar la jornada', 'Informar solo si ocurre un incidente', 'Reducir la velocidad del equipo únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si encuentra un limitador caído por acción del viento la obligación es parar la actividad hasta que se restituyan las barreras de trabajo seguro."'
      },
      {
        q: '¿Qué documento es obligatorio completar y firmar antes de iniciar el transporte de una carga?',
        options: ['Un seguro de responsabilidad civil', 'El check list de aseguramiento de cargas y documentación (OPS-PO-GEN Nº025-03)', 'Un informe de clima', 'Una autorización del Ministerio de Trabajo', 'Un certificado de combustible'],
        correct: 1,
        explanation: 'El procedimiento establece: "Es Obligatorio, previo al inicio del transporte, completar el check list de aseguramiento de cargas (OPS-PO-GEN Nº025-03 Check-list Aseguramiento de cargas y documentación)... El transporte no puede iniciar, sin las firmas autorizantes."'
      },
      {
        q: '¿Quién autoriza la carga cuando se trata de una máquina vial u otra maquinaria pesada, considerando los pesos por eje?',
        options: ['El chofer del carretón', 'El jefe de Logística', 'Cualquier supervisor presente', 'El operador de la máquina', 'El cliente comitente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando la carga sea una maquina vial u otra maquinaria se debe tener en cuenta los valores de pesos por eje para no excederse y realizar una maniobra imprudente. La carga solo se autoriza por el jefe de Logística."'
      },
      {
        q: '¿Qué recaudo se debe tomar al descargar material húmedo en bateas para evitar el vuelco de la unidad?',
        options: ['Cargar el máximo peso posible para compensar la humedad', 'No exceder el peso permitido y que el piso de descarga esté firme y nivelado', 'Descargar siempre de noche', 'Usar únicamente bateas de acero inoxidable', 'Descargar con el motor apagado'],
        correct: 1,
        explanation: 'El procedimiento señala: "si está muy húmedo puede pegarse a la batea y al levantar se descarga desparejo y provocará el vuelco de la unidad. Recaudos a tomar; no exceder el peso permitido, que el piso donde se posiciona para descargar este firme y nivelado, para soportar el peso y no ceda."'
      },
      {
        q: '¿Por qué no se recomienda que los semirremolques-cisternas se desenganchen cargados?',
        options: ['Porque pierden la garantía del fabricante', 'Porque el peso de la carga puede vencer las patas de apoyo y hacer que caigan al piso', 'Porque se ensucian las conexiones eléctricas', 'Porque aumenta el consumo de combustible', 'No existe tal recomendación en el procedimiento'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los semirremolques-cisternas NO se recomienda que desenganchen cargados, ya que el peso de la carga pude vencer las patas de apoyo y hacer que este caiga al piso."'
      },
      {
        q: '¿Cuáles son las condiciones climáticas o ambientales bajo las cuales NO se debe efectuar carga y descarga?',
        options: ['Solo cuando hay niebla', 'Niveles de iluminación menores a 80 lux, vientos mayores a 40 km/h, hielo o nieve en rampa, lluvias intensas o descargas eléctricas atmosféricas', 'Únicamente de noche sin excepción', 'Solo si la temperatura supera los 35°C', 'No existen restricciones climáticas en el procedimiento'],
        correct: 1,
        explanation: 'El procedimiento establece: "No efectuar carga y descarga en condiciones inadecuadas o climáticas adversas, por ejemplo: Cuando los niveles de iluminación no superen los 80 lux..., Con velocidades de viento mayores a 40 km/h, Con hielo o nieve sobre la rampa, Con lluvias intensas o persistentes, Con descargas eléctricas atmosféricas."'
      },
      {
        q: '¿Está permitido realizar rampas provisorias de material para efectuar la carga de un equipo?',
        options: ['Sí, siempre que sean de madera resistente', 'No, está prohibido realizar rampas provisorias de material', 'Sí, si el jefe de obra lo autoriza expresamente', 'Solo para equipos livianos', 'Sí, siempre que el carretón esté detenido'],
        correct: 1,
        explanation: 'El procedimiento establece: "No está permitido realizar rampas provisorias de material para realizar la carga."'
      },
      {
        q: '¿Está permitido saltar desde el piso del carretón al nivel del terreno natural?',
        options: ['Sí, es una práctica habitual y autorizada', 'No está permitido', 'Sí, solo si la altura es menor a 1 metro', 'Sí, utilizando calzado de seguridad', 'Solo en caso de emergencia'],
        correct: 1,
        explanation: 'El procedimiento indica explícitamente: "No está permitido saltar desde el piso del carretón al nivel de terreno natural."'
      },
      {
        q: '¿Qué deben verificar los técnicos en SSA antes de comenzar los trabajos de carga y descarga de equipos?',
        options: ['Solo la documentación del vehículo', 'Los equipos de protección personal y colectiva a ser usados, y capacitar al personal sobre los riesgos de la tarea', 'Únicamente el estado del clima', 'Solo el combustible disponible', 'Nada, es responsabilidad exclusiva del chofer'],
        correct: 1,
        explanation: 'El procedimiento establece entre las tareas de Técnicos en SSA: "Realizar capacitación a todo el personal sobre los riesgos inherentes en la tarea de carga y descarga de equipos antes de comenzar los trabajos" y "Verificar los equipos de protección personal y colectiva a ser usados."'
      },
      {
        q: '¿Qué se debe hacer antes de efectuar un movimiento de equipos como side boom o tiende tubos en zonas de cruce con líneas eléctricas aéreas?',
        options: ['No es necesario tomar ninguna precaución adicional', 'Desarmar los equipos antes de su transporte, previa verificación de barreras físicas (delimitador de altura)', 'Aumentar la velocidad de cruce para minimizar el tiempo de exposición', 'Avisar solamente al finalizar el cruce', 'Utilizar únicamente señalización sonora'],
        correct: 1,
        explanation: 'El procedimiento indica: "Antes de efectuar un movimiento en zonas de cruces con líneas eléctricas aéreas, rutas, cruces, se deberá en el caso que aplique; desarmar los equipos (side boom, tiende tubos, otros) antes de su transporte. Esta maniobra deberá ser considerada en la planificación y previa verificación de barreras físicas (delimitador de altura en el sitio)."'
      },
      {
        q: '¿Qué se debe verificar sobre los operadores de máquina antes de la carga, según el procedimiento?',
        options: ['Que tengan licencia de conducir común', 'Que cuenten con equipos de protección personal y con elementos de protección colectiva', 'Que tengan más de 5 años de antigüedad en la empresa', 'Que porten un teléfono celular', 'Que conozcan el idioma del fabricante del equipo'],
        correct: 1,
        explanation: 'El procedimiento establece: "Verificar que los operadores de maquina cuentan con equipos de protección personal y con elementos de protección colectiva."'
      },
    ]
  },
  {
    id: 'gen026',
    name: 'OPS-PO-GEN Nº 026 - Permiso de Trabajo',
    color: '#bf7f56',
    questions: [
      {
        q: '¿A qué tipo de trabajos se aplica normalmente el Sistema de Permisos de Trabajo?',
        options: ['A todas las tareas administrativas de oficina', 'Al control de trabajos no rutinarios y con riesgos significativos', 'Solo a tareas de limpieza general', 'Únicamente a tareas realizadas por personal nuevo', 'A reuniones de planificación semanal'],
        correct: 1,
        explanation: 'El procedimiento indica: "Normalmente se aplica para el control de trabajos no rutinarios y con riesgos significativos."'
      },
      {
        q: '¿Qué se entiende por "Permiso de Trabajos en Caliente" según las definiciones del procedimiento?',
        options: ['Cualquier trabajo realizado en horario diurno con temperaturas elevadas', 'Trabajos donde las actividades y equipos generan energía suficiente (chispa, fricción, llama abierta) capaz de producir ignición de mezclas inflamables', 'Trabajos realizados dentro de oficinas climatizadas', 'Trabajos de soldadura exclusivamente bajo techo', 'Cualquier tarea que dure más de 8 horas'],
        correct: 1,
        explanation: 'El procedimiento define: "Permisos de Trabajos en Caliente: se aplicará a trabajos donde las actividades y equipos utilizados generan o son capaces de generar la energía suficiente (chispa, fricción, llama abierta.) para producir la ignición de mezclas de gases, vapores y polvos combustibles e inflamables."'
      },
      {
        q: '¿Qué significa que una persona sea "Personal Competente" según las definiciones del procedimiento?',
        options: ['Que tenga más de 10 años de antigüedad en la empresa', 'Que tenga capacidades técnicas para interpretar procedimientos, identificar peligros y evaluar riesgos, y detener una actividad riesgosa', 'Que posea título universitario en ingeniería', 'Que hable varios idiomas', 'Que sea mayor de 40 años'],
        correct: 1,
        explanation: 'El procedimiento define: "Personal Competente: Personal que tiene las capacidades técnicas de poder interpretar procedimientos, identificación de peligros y evaluación de riesgo, plano de instalaciones en servicio y nuevas. Tener la capacidad de detener una actividad riesgosa."'
      },
      {
        q: '¿Qué rol del sistema de permisos de trabajo debe estar presente en la apertura y cierre del permiso?',
        options: ['Solo el ejecutante', 'El autorizante', 'Solo el vigía', 'El analista de gas únicamente', 'El cliente comitente exclusivamente'],
        correct: 1,
        explanation: 'El procedimiento indica que el Autorizante "Debe estar presente en la apertura y cierre del permiso de trabajo."'
      },
      {
        q: '¿Cuántas copias del Permiso de Trabajo existen y quiénes las conservan?',
        options: ['Una sola copia que queda con el autorizante', 'Tres copias: una para el autorizante, una para el solicitante y la copia original para el ejecutante', 'Dos copias, una para cada parte', 'Cuatro copias distribuidas entre distintos departamentos', 'No se especifican copias en el procedimiento'],
        correct: 1,
        explanation: 'El procedimiento indica que el autorizante "Se quedará con una de las tres copias del permiso de trabajo", y que el ejecutante tendrá "bajo su resguardo la copia original del permiso de trabajo."'
      },
      {
        q: '¿Durante cuánto tiempo después de finalizado un trabajo en caliente el vigía debe permanecer atento a que no se produzca fuego?',
        options: ['10 minutos', '15 minutos', '20 minutos', '30 minutos', '60 minutos'],
        correct: 3,
        explanation: 'El procedimiento establece que el Vigía es la "Persona designada para que, durante la realización de un trabajo en caliente, luego del mismo... y hasta 30 minutos después de finalizada la última acción de trabajo en caliente, esté atenta a que no se produzca fuego en el área."'
      },
      {
        q: '¿Qué actividades considera OPS SRL como tareas/actividades críticas?',
        options: ['Solo las tareas administrativas de más de 8 horas', 'Excavaciones, trabajos en altura, espacios confinados, tareas eléctricas, izaje, ensayos no destructivos, SIMOPS, arenado y pintura, entre otras', 'Únicamente las tareas de limpieza de oficinas', 'Solo las reuniones gerenciales', 'Solo el transporte de pasajeros'],
        correct: 1,
        explanation: 'El procedimiento indica: "OPS SRL considera tareas/actividades críticas a las siguientes: excavaciones, trabajos en altura, espacios confinados, tareas eléctricas (trabajos con y sin tensión), izaje, izaje de personas, ensayos no destructivos (gammagrafía), pruebas de pérdidas y presurización de líneas/equipos/instalaciones, Operaciones Simultaneas (SIMOPS), trabajos de arenado y pintura, trabajo en frio / caliente."'
      },
      {
        q: 'Según la matriz de decisión, si una actividad es crítica, muy frecuente y el impacto del factor humano es bajo, ¿se requiere permiso de trabajo?',
        options: ['Sí, siempre con permiso', 'No, sin permiso', 'Solo si lo pide el cliente', 'Depende del clima', 'Solo en instalaciones nuevas'],
        correct: 1,
        explanation: 'Según la matriz de decisión del procedimiento, para "Actividad crítica", "Muy frecuente" e "Impacto del factor humano Bajo" el resultado es "Sin permiso."'
      },
      {
        q: '¿Cuál es la validez máxima de un permiso de trabajo cuando la actividad demanda más de una jornada laboral?',
        options: ['Tres días consecutivos', 'Seis días consecutivos sin interrupción, revalidando todos los días', 'Un mes calendario completo', 'Diez días hábiles', 'No existe límite de días'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de que la actividad demande más de una jornada laboral se podrá autorizar el permiso de trabajo por seis (6) días consecutivos sin interrupción. Los permisos de trabajo deben ser revalidados todos los días."'
      },
      {
        q: '¿Cuánto tiempo de extensión horaria se puede otorgar a un permiso de trabajo dentro del mismo turno?',
        options: ['1 hora', '2 horas, solo una vez por formulario', '4 horas sin límite de repeticiones', '6 horas', '8 horas adicionales'],
        correct: 1,
        explanation: 'El procedimiento establece: "Se podrá realizar la extensión de dos horas (2hs) en cada formulario de permiso de trabajo y la misma debe darse dentro de un mismo turno de trabajo (12 hs)... Solo podrá darse dicha solicitud una vez en cada formulario de permiso de trabajo."'
      },
      {
        q: '¿Puede una misma persona firmar como autorizante y como ejecutante del mismo permiso de trabajo?',
        options: ['Sí, si tiene suficiente experiencia', 'No, el autorizante no podrá ser ni solicitante ni ejecutante de la actividad (Regla N°6)', 'Sí, siempre que lo autorice el jefe de obra', 'Sí, en instalaciones aisladas Modo 3', 'Solo si es personal jerárquico'],
        correct: 1,
        explanation: 'El procedimiento establece la Regla N° 6: "El autorizante no podrá ser, ni solicitante, ni ejecutante de la actividad."'
      },
      {
        q: '¿Qué situación obliga a cancelar o suspender un Permiso de Trabajo?',
        options: ['Que el clima mejore durante la tarea', 'Que surjan nuevas situaciones de riesgo, se declare una emergencia, o se produzcan interrupciones superiores a 2 horas, entre otras', 'Que el ejecutante tenga sed', 'Que cambie el color de la tarjeta de identificación', 'Que finalice el horario de almuerzo'],
        correct: 1,
        explanation: 'El procedimiento indica que el permiso debe cancelarse o suspenderse cuando: "Surgieran nuevas situaciones de riesgo en el área donde se ejecuta el trabajo... Ocurran interrupciones del trabajo superior a 2 (dos) horas. Se declare una situación de Emergencia y/o contingencia."'
      },
      {
        q: '¿Qué valor máximo permitido de LEL (mezcla explosiva) se establece en la medición de gases antes de iniciar tareas?',
        options: ['0%', '5%', '10%', '15%', '20%'],
        correct: 0,
        explanation: 'La tabla de mediciones de gases del procedimiento indica que el valor máximo permitido de LEL (Mezcla Explosiva) es "0"%.'
      },
      {
        q: '¿Cuál es el rango de oxígeno (O2) considerado como valor máximo permitido según la planilla de medición de gases?',
        options: ['15% a 19%', '19,5% < O2 > 23%', '25% a 30%', '10% a 15%', 'No se especifica un rango'],
        correct: 1,
        explanation: 'La tabla de mediciones de gases del procedimiento indica que el valor máximo permitido de Oxígeno (O2) es "19,5% < O2 > 23%."'
      },
      {
        q: '¿Cuál es el valor máximo permitido de H2S (ácido sulfhídrico) en la medición de gases?',
        options: ['5 PPM', '10 PPM', '15 PPM', '20 PPM', '25 PPM'],
        correct: 1,
        explanation: 'La tabla de mediciones de gases del procedimiento indica que el valor máximo permitido de H2S (Ácido Sulfhídrico) es "10" PPM.'
      },
      {
        q: '¿Cuál es el valor máximo permitido de CO (monóxido de carbono) en la medición de gases?',
        options: ['10 PPM', '15 PPM', '20 PPM', '25 PPM', '30 PPM'],
        correct: 3,
        explanation: 'La tabla de mediciones de gases del procedimiento indica que el valor máximo permitido de CO (Monóxido de Carbono) es "25" PPM.'
      },
      {
        q: '¿Quién debe participar y aprobar la capacitación para realizar mediciones de gases?',
        options: ['Cualquier operario sin requisitos previos', 'El personal autorizado, que debe participar y aprobar la capacitación brindada por OPS SRL o un proveedor homologado', 'Solo el jefe de obra', 'Únicamente personal con título universitario', 'El cliente comitente directamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "El personal autorizado para realizar la medición de gases deberá participar y aprobar la capacitación brindada por el personal de OPS SRL o un proveedor homologado por los clientes."'
      },
      {
        q: '¿Qué regla establece que no puede existir en el mismo sitio permisos de trabajo firmados por distintos autorizantes?',
        options: ['Regla N°1', 'Regla N°2', 'Regla N°3', 'Regla N°5', 'Regla N°6'],
        correct: 1,
        explanation: 'El procedimiento establece: "REGLA N°2: No podrá existir en el mismo sitio, permisos de trabajo firmados por distintos autorizantes."'
      },
      {
        q: '¿Qué debe suceder con todos los Permisos de Trabajo si alguno de los firmantes es reemplazado?',
        options: ['Continúan vigentes sin cambios', 'Deberán cerrarse y volver a emitirse (Regla N°5)', 'Se suspenden por 24 horas únicamente', 'Se transfieren automáticamente al nuevo firmante', 'Solo se actualiza el nombre en el formulario'],
        correct: 1,
        explanation: 'El procedimiento establece la Regla N° 5: "En caso de que alguno de los firmantes sea reemplazado, todos los Permiso de Trabajo deberán cerrarse y vueltos a emitir."'
      },
      {
        q: '¿Durante qué actividad el Autorizante debe tener especialmente en cuenta reducir riesgos de SIMOPS?',
        options: ['Cuando coordina todos los permisos para un área determinada', 'Solo durante la firma del cierre del permiso', 'Únicamente al inicio del proyecto', 'Solo cuando hay visitas del cliente', 'Al finalizar el turno nocturno'],
        correct: 0,
        explanation: 'El procedimiento indica que el Autorizante "Debe asegurar la coordinación de todos los permisos para un área determinada, a los efectos de reducir riesgos de actividades simultáneas (SIMOPS)."'
      },
      {
        q: '¿Qué deben verificar el autorizante, solicitante y ejecutante antes de firmar el Permiso de Trabajo?',
        options: ['Solo la fecha del formulario', 'Que en el lugar de trabajo se han cumplido las precauciones y condiciones establecidas', 'Únicamente el estado del clima', 'Solo el nombre del cliente', 'El color de la vestimenta del personal'],
        correct: 1,
        explanation: 'El procedimiento establece: "Antes de firmar el Permiso de Trabajo el autorizante / solicitante / ejecutante deben verificar en el lugar de trabajo que se han cumplido las precauciones y condiciones establecidas."'
      },
      {
        q: '¿Cómo se clasifica el nivel de riesgo "Alto" según la Matriz de Evaluación de riesgos de OPS SRL?',
        options: ['Insignificante', 'Tolerable', 'Moderados, importantes', 'Inexistente', 'Solo administrativo'],
        correct: 2,
        explanation: 'El procedimiento indica: "Riesgo alto: moderados, importantes."'
      },
      {
        q: '¿Qué se requiere adicionalmente para las actividades evaluadas como de riesgo alto?',
        options: ['Nada adicional a lo habitual', 'Procedimientos específicos asociados a cada actividad y supervisión permanente', 'Solo una firma adicional en el formulario', 'Reducir el personal al mínimo posible', 'Trabajar únicamente de noche'],
        correct: 1,
        explanation: 'El procedimiento establece: "Las actividades evaluadas como de riesgo alto en función a la definición anterior deberán contar con procedimientos específicos que están asociados a cada actividad / subactividad. Además... para las actividades de riesgo alto se deberá contar con supervisión permanente."'
      },
    ]
  },
  {
    id: 'gen027',
    name: 'OPS-PO-GEN Nº 027 - Uso de Amoladoras',
    color: '#bf8756',
    questions: [
      {
        q: '¿Qué debe presentar el operador de amoladora como antecedente de su adiestramiento?',
        options: ['Un título universitario', 'Un certificado ocupacional vigente que lo certifique como operador de amoladoras, el cual debe portar en todo momento', 'Una constancia de antigüedad laboral', 'Un certificado médico anual únicamente', 'Ninguna certificación es requerida'],
        correct: 1,
        explanation: 'El procedimiento indica: "Operador: Como antecedente de su adiestramiento, debe presentar un certificado ocupacional que lo certifique como operador de amoladoras. Esta certificación debe estar vigente y ser portada por el operador en todo momento que esté operando el equipo."'
      },
      {
        q: '¿Qué tipo de protección auditiva es obligatoria para el uso de amoladoras manuales?',
        options: ['Tapones de espuma descartables', 'Protector auditivo a copa', 'No es obligatoria la protección auditiva', 'Auriculares con cancelación de ruido', 'Cualquier tipo de algodón en los oídos'],
        correct: 1,
        explanation: 'El procedimiento establece: "PROTECCIÓN AUDITIVA: Es obligatoria la utilización de protector auditivo a copa."'
      },
      {
        q: '¿Qué característica deben tener los guantes de protección para el uso de amoladoras?',
        options: ['Ser de puño corto para mayor movilidad', 'Ser de puño largo, que protejan de cortaduras, rotura del disco, proyección de partículas y quemaduras', 'Ser de tela liviana sin protección específica', 'Ser transparentes para visibilidad', 'No se especifica ninguna característica particular'],
        correct: 1,
        explanation: 'El procedimiento indica: "GUANTES DE PROTECCION:... deberán tener características que: protejan al operario de cortaduras en mano por manejo erróneo de la herramienta, rotura del disco, proyección de partículas y eviten quemaduras... los guantes deberán ser de puño largo."'
      },
      {
        q: '¿Qué recomendación de aspecto personal se indica para quienes usan amoladoras?',
        options: ['Usar el cabello recogido si es largo y no usar joyas ni accesorios colgantes', 'Usar el cabello suelto para mayor comodidad', 'Usar anillos para mejor sujeción de la herramienta', 'No hay restricciones sobre accesorios personales', 'Usar bufandas para protegerse del frío'],
        correct: 0,
        explanation: 'El procedimiento establece: "ACCESORIOS Y ASPECTO PERSONAL: Usar el cabello recogido si se tiene el cabello largo. No usar joyas ni accesorios colgantes que pudiesen engancharse con el disco o la herramienta."'
      },
      {
        q: '¿Dónde debe ubicarse la amoladora respecto al cuerpo del operador durante su uso?',
        options: ['Entre las piernas para mayor estabilidad', 'Al costado de su cuerpo, nunca entre las piernas ni por encima de los hombros', 'Por encima de los hombros para mejor visión', 'Apoyada sobre el pecho', 'No existe una recomendación de posición'],
        correct: 1,
        explanation: 'El procedimiento indica: "La máquina debe quedar al costado de su cuerpo, NUNCA entre las piernas, nunca por encima de sus hombros."'
      },
      {
        q: '¿Está permitido trabajar con amoladoras en zonas de almacenamiento de productos inflamables o áreas clasificadas?',
        options: ['Sí, siempre que se use protección respiratoria', 'Queda estrictamente prohibido', 'Sí, con autorización verbal del supervisor', 'Solo en horario nocturno', 'Sí, si se ventila previamente el área'],
        correct: 1,
        explanation: 'El procedimiento establece: "Queda estrictamente prohibido trabajar en zonas de almacenamiento de productos inflamables y/o áreas clasificadas y/o tóxicos."'
      },
      {
        q: '¿Durante cuánto tiempo mínimo se debe hacer girar el disco antes de comenzar a trabajar?',
        options: ['5 segundos', '10 segundos', '15 segundos', '30 segundos', '1 minuto'],
        correct: 2,
        explanation: 'El procedimiento indica: "Se hará girar el disco por lo menos durante 15 seg. antes de comenzar a trabajar."'
      },
      {
        q: '¿Qué dispositivo de seguridad debe tener la amoladora para que, al soltar el pulsador ante un imprevisto, el equipo se detenga?',
        options: ['Sistema de frenado rápido', 'Dispositivo "Hombre Muerto"', 'Embrague mecánico/electrónico', 'Segunda empuñadura', 'Protector contra rotura de disco'],
        correct: 1,
        explanation: 'El procedimiento establece: "Deberá tener Dispositivo \'Hombre Muerto\': El Dispositivo para que el pulsador de arranque no quede tomado de manera que al soltarlo ante un imprevisto el equipo se detenga."'
      },
      {
        q: '¿Para qué sirve el embrague mecánico/electrónico de la amoladora?',
        options: ['Para aumentar la velocidad de corte', 'Ante un eventual atascamiento del disco, lo libera del motor y/o lo detiene, evitando la pérdida de control', 'Para reducir el consumo eléctrico', 'Para facilitar el cambio de disco sin herramientas', 'Para iluminar la zona de trabajo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Deberá tener Embrague mecánico / electrónico: Este dispositivo ante eventual atascamiento del disco lo libera del motor y/o lo detiene evitando la pérdida de control del equipo."'
      },
      {
        q: '¿Está permitido utilizar una amoladora angular como amoladora de banco (estacionaria)?',
        options: ['Sí, es una práctica habitual recomendada', 'No se utilizará una amoladora angular como estacionaria (de banco) o para trabajos no indicados', 'Sí, siempre que se fije correctamente', 'Solo para cortar madera', 'Sí, con autorización del supervisor'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se utilizará una amoladora angular como estacionaria (de banco) o para trabajos que no estén indicados (Ej. corte de madera)."'
      },
      {
        q: '¿Qué ángulos de trabajo correctos se deben mantener al amolar/desbastar y al cortar respectivamente?',
        options: ['15° a 45° para amolar/desbastar y 90° para cortar', '90° para amolar y 15° para cortar', '0° a 10° para ambas tareas', '45° fijos para cualquier tarea', 'No se especifican ángulos en el procedimiento'],
        correct: 0,
        explanation: 'El procedimiento establece: "Se deberán mantener los ángulos correctos de trabajo durante la operación (15° a 45° para amolar o desbastar y 90° para cortar)."'
      },
      {
        q: '¿Está permitido trasladar la amoladora con el cable alimentador conectado a la red?',
        options: ['Sí, para ahorrar tiempo entre tareas', 'No se trasladará la amoladora con el cable alimentador conectado a la red', 'Sí, si la distancia es corta', 'Solo si el cable está protegido', 'No hay restricción indicada'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se trasladará la amoladora con el cable alimentador conectado a la red."'
      },
      {
        q: '¿Qué se debe verificar respecto a las RPM antes de montar un disco?',
        options: ['Que las RPM de la herramienta no superen las máximas indicadas en la etiqueta del disco', 'Que el disco gire más rápido que la máquina', 'Que el disco tenga las mismas RPM que la batería', 'No es necesario verificar las RPM', 'Que las RPM sean superiores a 10.000'],
        correct: 0,
        explanation: 'El procedimiento establece: "Se deberá verificar que las RPM de la herramienta no superen las máximas indicadas en la etiqueta del disco."'
      },
      {
        q: '¿Qué sucede si el número de revoluciones del disco es menor que el número de revoluciones del equipo?',
        options: ['No hay problema, el disco se adapta automáticamente', 'No se podrá trabajar en estas condiciones porque el disco se romperá', 'Solo disminuye el rendimiento de corte', 'Se debe aumentar la presión para compensar', 'Es la condición ideal de trabajo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si el número de revoluciones del disco es menor que el número de revoluciones del equipo, no se podrá trabajar en estas condiciones, ya que el disco se romperá al ser sometido a un número mayor de revoluciones para el cual fue diseñado."'
      },
      {
        q: '¿Está permitido usar un disco que ha estado sumergido en agua o en cualquier otro líquido?',
        options: ['Sí, luego de secarlo completamente', 'No se deberá usar un disco que ha estado sumergido en agua o en cualquier otro líquido', 'Sí, si se seca al sol', 'Solo para tareas de desbaste', 'No hay indicación al respecto'],
        correct: 1,
        explanation: 'El procedimiento establece: "No se deberá usar un disco que ha estado sumergido en agua o en cualquier otro líquido."'
      },
      {
        q: '¿Qué proporción mínima debe tener el diámetro de los platos o bridas de sujeción respecto al diámetro del disco?',
        options: ['Un tercio del diámetro del disco', 'Al menos la mitad del diámetro del disco', 'Dos tercios del diámetro del disco', 'Igual al diámetro total del disco', 'No existe una proporción mínima establecida'],
        correct: 1,
        explanation: 'El procedimiento indica: "El diámetro de los platos o bridas de sujeción deberá ser al menos igual a la mitad del diámetro del disco. No se deberá sustituir las bridas originales."'
      },
      {
        q: '¿Qué parte del disco abrasivo debe estar cubierta por el protector en máquinas portátiles?',
        options: ['Un cuarto del disco', 'La mitad superior del disco debe estar completamente cubierta', 'Solo los bordes laterales', 'No se requiere protector si el operario usa guantes', 'Toda la circunferencia excepto el centro'],
        correct: 1,
        explanation: 'El procedimiento establece: "Los discos abrasivos utilizados en las máquinas portátiles deberán disponer de un protector. La mitad superior del disco debe estar completamente cubierta."'
      },
      {
        q: '¿Está permitido quitar la carcasa de protección de la amoladora bajo alguna circunstancia?',
        options: ['Sí, para tareas de precisión', 'Está prohibido quitar la carcasa de protección bajo ninguna circunstancia', 'Sí, si se coloca otra protección improvisada', 'Solo para limpieza interna del equipo', 'Sí, con autorización del jefe de obra'],
        correct: 1,
        explanation: 'El procedimiento indica: "Está prohibido quitar la carcasa de protección bajo ninguna circunstancia."'
      },
      {
        q: '¿Qué se debe utilizar para la colocación y cambio de disco, y qué está prohibido emplear para ese fin?',
        options: ['Se utilizará la llave adecuada; no se utilizará punzón y martillo ni golpear el disco', 'Se puede usar un martillo si no se cuenta con la llave', 'Es indiferente la herramienta que se utilice', 'Se debe calentar el disco previamente con soplete', 'Se utiliza únicamente la mano para ajustar'],
        correct: 0,
        explanation: 'El procedimiento establece: "Para la colocación y cambio de disco, se utilizará siempre la llave adecuada, no se utilizará punto y martillo o golpear el disco."'
      },
      {
        q: '¿Qué se debe hacer con los discos que se descarten por uso, defecto o vencimiento?',
        options: ['Tirarlos en cualquier contenedor de residuos comunes', 'Disponerlos en un recipiente único para luego ser entregados al pañol para su reposición', 'Reutilizarlos en tareas de menor exigencia', 'Quemarlos en el lugar de trabajo', 'Dejarlos junto a la amoladora para la próxima tarea'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todos los discos que se descarten por uso, defecto o vencimiento deberán disponerse en un recipiente único para luego ser entregados al sector de pañol donde se realizara el cambio para su reposición."'
      },
      {
        q: 'En caso de emergencia durante el uso de amoladoras, ¿qué acción se debe ejecutar respecto al personal en general?',
        options: ['Continuar trabajando hasta que llegue ayuda', 'Ejecutar la evacuación inmediata de todo el personal al Punto de Reunión', 'Esperar instrucciones sin moverse del lugar', 'Solo evacuar al personal herido', 'Llamar primero a la familia del accidentado'],
        correct: 1,
        explanation: 'El procedimiento establece: "Se ejecutará la evacuación inmediata de todo el personal al Punto de Reunión."'
      },
      {
        q: '¿Qué EPP es de uso obligatorio para protección respiratoria al trabajar con amoladoras?',
        options: ['Nunca es obligatorio el uso de protección respiratoria', 'Cuando se trabaja con materiales que producen polvos perjudiciales o micropartículas, es de uso obligatorio', 'Solo para trabajos nocturnos', 'Únicamente si lo solicita el operario', 'Solo en áreas con clima frío'],
        correct: 1,
        explanation: 'El procedimiento indica: "PROTECCION RESPIRATORIA: Cuando se trabaja con materiales que producen polvos perjudiciales a la salud o cuando se generen micropartículas será de uso obligatorio dicho elemento."'
      },
    ]
  },
  {
    id: 'gen028',
    name: 'OPS-PO-GEN Nº 028 - Operaciones Simultaneas',
    color: '#bf8f56',
    questions: [
      {
        q: '¿Quién es la Autoridad de Área (AA) en las zonas donde se desarrolle OPS SRL durante SIMOPS?',
        options: ['El cliente comitente siempre', 'Siempre el Jefe de Obra', 'El primer supervisor que llega al lugar', 'El técnico de seguridad de turno', 'Cualquier operario con más antigüedad'],
        correct: 1,
        explanation: 'El procedimiento define: "AA: Autoridad del área SIMOPS: En las Áreas donde se desarrolle OPS SRL, siempre la autoridad es el Jefe de Obra."'
      },
      {
        q: '¿Qué establece la Regla N°1 de este procedimiento de Operaciones Simultáneas?',
        options: ['Que se debe avisar al cliente antes de cada tarea', 'Que no podrán ejecutarse tareas simultáneas de dos tareas críticas en la misma zona y sector durante la misma franja horaria', 'Que todas las tareas deben documentarse en inglés', 'Que solo puede haber un supervisor por obra', 'Que las tareas críticas deben realizarse de noche'],
        correct: 1,
        explanation: 'El procedimiento establece: "REGLA N°1: NO PODRAN EJECUTARSE TAREAS SIMULTANEAS DE DOS TAREAS CRITICAS EN LA MISMA ZONA Y SECTOR DURANTE LA MISMA FRANJA HORARIA."'
      },
      {
        q: '¿Qué debe hacer el Jefe de Obra si debe retirarse del lugar durante actividades SIMOPS?',
        options: ['Dejar el área sin autoridad hasta su regreso', 'Designar un reemplazo y dejar registro en el Anexo II', 'Suspender todas las actividades hasta su regreso', 'Delegar la autoridad al primer operario disponible sin registro', 'No es necesario ningún trámite adicional'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de ser necesario deberá designar el reemplazo y dejando el registro en el Anexo II."'
      },
      {
        q: '¿Qué documento se debe completar en forma diaria con las actividades que se desarrollan en un sector o área?',
        options: ['El Anexo II – Listado de Tareas prioritarias para SIMOPS', 'El manual de gestión integrado', 'Un informe mensual de novedades', 'La planilla de asistencia del personal', 'El registro de capacitaciones'],
        correct: 0,
        explanation: 'El procedimiento indica: "El Anexo II deberá confeccionarse en forma diaria y solo deberá contar con las actividades que se desarrollan en ese sector / área o locación."'
      },
      {
        q: '¿Qué ocurre ante una situación imprevista o no planificada durante operaciones simultáneas?',
        options: ['Se continúa la actividad evaluando el riesgo sobre la marcha', 'Se deben suspender las actividades y confeccionar nuevamente el Anexo II evaluando las posibilidades de SIMOPS', 'Solo se informa al finalizar la jornada', 'Se ignora si no afecta la actividad principal', 'Se delega la decisión al personal operativo'],
        correct: 1,
        explanation: 'El procedimiento establece: "Ante cualquier situación imprevista o no planificada se deben suspender las actividades y confeccionar nuevamente el Anexo II evaluando nuevamente las posibilidades de SIMOPs."'
      },
      {
        q: '¿Qué sucede cuando una actividad crítica es iniciada en un área de SIMOPS?',
        options: ['Pueden ejecutarse en paralelo otras tareas críticas si son de bajo riesgo', 'Deberán detenerse el resto de las actividades hasta finalizar la misma; no podrán ejecutarse en paralelo tareas críticas', 'Solo se detienen las tareas de menor prioridad administrativa', 'Continúan todas las tareas sin cambios', 'Se reduce el personal a la mitad'],
        correct: 1,
        explanation: 'El procedimiento indica como recomendación general: "Cuando una actividad critica es iniciada en un área de SIMOPS deberán detenerse el resto de las actividades hasta finalizar la misma, es decir, no podrán ejecutarse en paralelo Tareas Criticas."'
      },
      {
        q: '¿Con qué debe contar el ingreso a sectores con vehículos pesados o máquinas viales durante SIMOPS?',
        options: ['Solo con señalización luminosa', 'En todos los casos con un Vigía entrenado e identificado para dicha actividad', 'Con la autorización verbal de cualquier supervisor', 'No se requiere ningún control adicional', 'Con un cartel de "Precaución" únicamente'],
        correct: 1,
        explanation: 'El procedimiento establece: "Cuando sea necesario ingresar al sectores con vehículos pesados o maquinas viales deberá hacerlo en todos los casos con un Vigía entrenado e identificado para dicha actividad."'
      },
      {
        q: '¿Qué deben estar siempre libres de obstáculos, según el procedimiento, para asegurar el movimiento del personal?',
        options: ['Los pañoles de herramientas', 'Las salidas de las áreas y de emergencia', 'Los estacionamientos de vehículos livianos', 'Las oficinas administrativas', 'Los comedores de obra'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las salidas de las áreas y de emergencia deberán estar siempre libres de obstáculos para asegurar que el movimiento del personal sea fácil."'
      },
      {
        q: '¿Cómo se deben planificar en lo posible las áreas de riesgo alto, como las tareas de gammagrafía?',
        options: ['Sin ninguna planificación especial', 'De forma programada y en horarios en que no haya personal, entre otros', 'Únicamente durante el horario de almuerzo', 'Solo los fines de semana', 'Con el menor número de controles posibles'],
        correct: 1,
        explanation: 'El procedimiento establece: "Las áreas de riesgo alto deberán en lo posible efectuarse de forma programada y planificarse en horarios en que no haya personal entre otros como por ejemplo las tareas de gammagrafía."'
      },
      {
        q: '¿Qué elementos se deben colocar para delimitar las áreas asignadas a cada operación en SIMOPS?',
        options: ['Solo carteles informativos genéricos', 'Señalizadores y cinta de seguridad', 'Únicamente conos de tránsito', 'Vallas metálicas permanentes', 'No se requiere delimitación si el personal está capacitado'],
        correct: 1,
        explanation: 'El procedimiento indica: "El personal asignado a cada operación no deberá transitar o permanecer en las áreas asignadas a las demás operaciones. Estas áreas se delimitarán con señalizadores y cinta de seguridad."'
      },
      {
        q: '¿Qué debe hacer el personal operativo respecto a la política de suspensión de tareas en operaciones simultáneas?',
        options: ['Ignorarla si la tarea está casi finalizada', 'Aplicarla y controlar que las barreras de seguridad implementadas sean efectivamente colocadas', 'Delegarla exclusivamente al jefe de obra', 'Aplicarla solo si lo indica el cliente', 'No es una responsabilidad del personal operativo'],
        correct: 1,
        explanation: 'El procedimiento establece entre las tareas del Personal Operativo: "Controlar que las barreras implementadas en seguridad y ambiente sean efectivamente colocadas" y "Aplicar la política de suspensión de tareas."'
      },
      {
        q: '¿Qué debe hacerse cuando dos tareas críticas interfieren en su ejecución según el Anexo II?',
        options: ['Ambas se ejecutan simultáneamente reduciendo personal', 'Solo podrá realizarse una de ellas según la prioridad definida por la Autoridad del Área', 'Se suspenden ambas de forma indefinida', 'Se consulta al cliente antes de cada turno', 'Se ejecutan por orden de llegada de las cuadrillas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando dos tareas criticas interfieran en su ejecución solo podrá realizarse una de ellas según la prioridad definida por la Autoridad del Área."'
      },
    ]
  },
  {
    id: 'gen029',
    name: 'OPS-PO-GEN Nº 029 - Trabajos Electricos',
    color: '#bf9756',
    questions: [
      {
        q: '¿Cuáles son las 5 Reglas de Oro Eléctricas que se deben aplicar siempre en los trabajos eléctricos?',
        options: ['Planificación, EPP, permiso, aislación y rescate', 'Desconexión, bloqueo y señalización, verificar ausencia de tensión, puesta a tierra y cortocircuito, y señalización de la zona de trabajo', 'Inspección, limpieza, orden, mantenimiento y disciplina', 'Carga, descarga, transporte, almacenamiento y disposición', 'Identificación, evaluación, control, comunicación y revisión'],
        correct: 1,
        explanation: 'El procedimiento detalla las 5 reglas de oro eléctricas: "1ª R.O. Desconexión. Corte efectivo", "2ª R.O. Prevenir cualquier posible realimentación. Bloqueo y señalización", "3ª R.O. Verificar ausencia de tensión", "4ª R.O. Puesta a tierra y cortocircuito" y "5ª R.O. Señalización de la zona de trabajo."'
      },
      {
        q: '¿Qué se entiende por "corte efectivo" en la primera regla de oro?',
        options: ['La separación comprobable ocularmente entre dos puntos de la línea', 'La apertura de un circuito que no permite su comprobación visual, pero cuya posición abierta es comprobable y señalado por un medio seguro', 'Desconectar solo el interruptor principal del tablero general', 'Cortar la energía de toda la planta', 'Usar un multímetro para medir la tensión residual únicamente'],
        correct: 1,
        explanation: 'El procedimiento define: "Se entiende por corte efectivo la apertura de un circuito que no permite su comprobación visual, pero su posición abierto es comprobable y señalado por un medio seguro."'
      },
      {
        q: '¿Con qué instrumento se debe verificar la ausencia de tensión en la tercera regla de oro?',
        options: ['Un amperímetro de pinza', 'Un multímetro o tester calibrado, con certificado en el lugar de trabajo', 'Un termómetro infrarrojo', 'Una linterna de inspección', 'Un manómetro de presión'],
        correct: 1,
        explanation: 'El procedimiento indica: "se verificará la ausencia de tensión de todos los conductores activos de la instalación eléctrica de la zona de trabajo, mediante un multimetro o tester calibrado y con el contando con el certificado en el lugar de trabajo."'
      },
      {
        q: '¿En cuántas fases del sistema trifásico se debe comprobar la ausencia de tensión?',
        options: ['Solo en una fase, la más cercana al operario', 'En todos los conductores o aparatos, es decir en las tres fases', 'Solo en la fase neutra', 'En dos fases alternadas', 'No es necesario verificar las fases si el sistema está apagado'],
        correct: 1,
        explanation: 'El procedimiento indica: "Comprobar la ausencia de tensión en todos los conductores o aparatos, por lo tanto, en las tres fases del sistema trifásico."'
      },
      {
        q: '¿Qué equipo de protección debe usarse al verificar la ausencia de tensión, según el procedimiento?',
        options: ['Pértiga aislante con detector de tensión, guantes aislantes, casco, gafas y alfombra aislante', 'Solo guantes de cuero comunes', 'Casco y calzado de seguridad sin otros elementos', 'Ropa ignífuga exclusivamente', 'No se requiere equipo adicional si la instalación está desenergizada'],
        correct: 0,
        explanation: 'El procedimiento indica que el equipo de protección debe consistir en: "Pértiga aislante con el detector de tensión. Guantes aislantes. Casco de protección. Gafas. Alfombra aislante."'
      },
      {
        q: '¿Qué resistencia eléctrica máxima debe asegurarse en las conexiones a tierra?',
        options: ['1 ohm', '5 ohm', '10 ohm', '20 ohm', '50 ohm'],
        correct: 1,
        explanation: 'El procedimiento establece: "Debe asegurarse una resistencia eléctrica máxima de 5 ohm en las conexiones a tierra."'
      },
      {
        q: '¿Qué tipo de extintor nunca se debe utilizar para incendios en instalaciones o equipos eléctricos?',
        options: ['CO2', 'PQS ABC', 'Extintores de agua o espuma', 'Extintores de polvo químico seco', 'Extintores de nitrógeno'],
        correct: 2,
        explanation: 'El procedimiento indica: "Para incendios en instalaciones o en equipos eléctricos, nunca utilizar extintores de agua o espuma. utilice CO2 – PQS ABC."'
      },
      {
        q: '¿Qué se debe hacer al retirarse del área mojada mientras se realizan trabajos en líneas o equipos eléctricos?',
        options: ['No pararse sobre sitios mojados cuando se efectúen trabajos en líneas o equipos eléctricos', 'Usar calzado de goma y continuar normalmente', 'Colocar una alfombra de madera sobre el agua', 'No existe ninguna recomendación al respecto', 'Esperar a que se seque antes de continuar sin otra medida'],
        correct: 0,
        explanation: 'El procedimiento indica como otra medida de seguridad: "No pararse sobre sitios mojados, cuando este efectuando trabajos en líneas o equipos eléctricos."'
      },
      {
        q: '¿En qué orden se deben retirar los elementos al finalizar un trabajo eléctrico para normalizar la instalación?',
        options: ['Cerrar los circuitos primero y luego retirar la señalización', 'Retirada de la señalización, retirada de puesta a tierra y cortocircuito, desbloqueo y retirada de señalización en elementos de corte, y cierre de circuitos', 'Se puede hacer en cualquier orden según conveniencia', 'Solo se requiere cerrar el interruptor principal', 'Se deben retirar todos los elementos simultáneamente'],
        correct: 1,
        explanation: 'El procedimiento establece el orden: "Retirada de la señalización de los límites de la zona de trabajo. Retirada de los dispositivos de puesta a tierra y en cortocircuito. Desbloqueo y retirada de la señalización en los elementos de corte. Cierre de los circuitos para reponer el servicio."'
      },
      {
        q: '¿Qué se debe hacer si las medidas complementarias de seguridad (pantallas aislantes, vigilancia) no pueden implementarse al trabajar cerca de instalaciones con tensión?',
        options: ['Continuar el trabajo con mayor rapidez', 'Deberán dejarse sin tensión las partes próximas al punto o zona de trabajo', 'Reducir la distancia de trabajo a la mitad', 'Suspender el trabajo únicamente si lo pide el cliente', 'Utilizar únicamente guantes de cuero'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si estas medidas no pueden implementarse, deberán dejarse sin tensión las partes próximas al punto o zona de trabajo."'
      },
      {
        q: '¿Qué color se utiliza para la delimitación de la zona de trabajo o de peligro en la quinta regla de oro?',
        options: ['Azul', 'Verde', 'Rojo', 'Blanco', 'Negro'],
        correct: 2,
        explanation: 'El procedimiento indica: "La delimitación de la zona de trabajo o de peligro consiste en marcar sus límites mediante vallas, cintas, cadenas. estos elementos son de color rojo reflectantes o fosforescentes."'
      },
      {
        q: '¿Qué debe realizar el Supervisor en conjunto con el Técnico en Seguridad antes de iniciar actividades eléctricas?',
        options: ['El chequeo del cumplimiento de las 5 Reglas de Oro Eléctricas', 'Solo la firma del permiso de trabajo', 'La entrega de combustible al equipo', 'La verificación del clima del día', 'La revisión de documentos contables'],
        correct: 0,
        explanation: 'El procedimiento indica como tarea del Supervisor: "Realizar el chequeo del cumplimiento de las 5 reglas de Oro Eléctricas previo al inicio de las actividades", y del Técnico en Seguridad: "Revisión en conjunto con el Supervisor del cumplimiento de las 5 reglas de oro eléctricas."'
      },
      {
        q: '¿Qué deben conocer y entender obligatoriamente los operarios según sus responsabilidades en este procedimiento?',
        options: ['Las 5 reglas de Oro eléctricas', 'El manual del fabricante de todas las herramientas', 'Solo el reglamento interno de convivencia', 'El organigrama completo de la empresa', 'Las políticas de recursos humanos'],
        correct: 0,
        explanation: 'El procedimiento establece entre las tareas de los Operarios: "Conocer y entender las 5 reglas de Oro eléctricas."'
      },
      {
        q: 'En áreas clasificadas con presencia de atmósferas inflamables, ¿qué tipo de equipos eléctricos no se deben instalar?',
        options: ['Equipos eléctricos comunes u otros productores de chispas o calor, salvo que estén certificados para esas áreas', 'Cualquier equipo eléctrico, sin excepción', 'Solo lámparas LED', 'No existe restricción sobre equipos en áreas clasificadas', 'Solo equipos de más de 220V'],
        correct: 0,
        explanation: 'El procedimiento indica: "Dentro de áreas con presencia permanente o probable de atmósferas inflamables o explosivas no se deben instalar equipos eléctricos comunes u otros productores de chispas o calor. A menos que tengan características de construcción especiales y por tanto sean aprobados y certificados para ser instalados en tales áreas."'
      },
      {
        q: '¿Qué certificación acreditada debe poseer el Supervisor Eléctrico según su perfil de competencias?',
        options: ['Certificación acreditada por IERIC', 'Matrícula de ingeniero civil', 'Certificación de buceo industrial', 'Licencia de piloto comercial', 'Ninguna certificación es necesaria'],
        correct: 0,
        explanation: 'El procedimiento establece en Formación del Supervisor Eléctrico: "Certificación acreditada por IERIC."'
      },
    ]
  },
  {
    id: 'gen030',
    name: 'OPS-PO-GEN Nº 030 - Trabajos en Caliente',
    color: '#bf9f56',
    questions: [
      {
        q: '¿Cómo define el procedimiento a un "Trabajo en Caliente"?',
        options: ['Cualquier tarea realizada bajo el sol durante el verano', 'Actividad que con el uso de equipos o herramientas puede generar fuente de ignición de materiales inflamables o combustibles presentes en el entorno', 'Una tarea que requiere más de 8 horas de trabajo continuo', 'Cualquier actividad realizada dentro de un espacio confinado', 'Una tarea realizada en zonas de alta temperatura ambiente'],
        correct: 1,
        explanation: 'El procedimiento define: "Trabajo en Caliente: Actividad que con el uso de equipos o herramientas puede generar fuente de ignición (chispa o puntos calientes) de materiales inflamables o combustibles presentes en el entorno de trabajo."'
      },
      {
        q: '¿Hasta cuánto tiempo después de finalizada la última acción de trabajo en caliente debe el vigía estar atento a que no se produzca fuego?',
        options: ['10 minutos', '15 minutos', '20 minutos', '30 minutos', '45 minutos'],
        correct: 3,
        explanation: 'El procedimiento indica: "Persona designada para que, durante la realización de un trabajo en caliente, luego del mismo,... y hasta 30 minutos después de finalizada la última acción de trabajo en caliente, esté atenta a que no se produzca fuego en el área."'
      },
      {
        q: '¿A qué distancia mínima debe ubicarse el vigía de fuego, alejado de la línea de fuego en presencia de vientos preponderantes?',
        options: ['Entre 2 y 4 metros', 'Entre 5 y 6 metros', 'Entre siete y diez metros', 'Entre 15 y 20 metros', 'A más de 30 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "El vigía de fuego designado debe controlar el matafuego y mantenerse alerta durante la actividad a una distancia entre siete y diez metros; alejado de la línea de fuego en presencia de vientos preponderantes."'
      },
      {
        q: '¿Puede realizarse un trabajo en caliente en una zona clasificada según este procedimiento?',
        options: ['Sí, siempre que se use ropa ignífuga', 'No se deben ejecutar trabajos en caliente en zonas clasificadas, salvo que se desclasifique ante un paro de planta y con aislamiento de energía asegurado', 'Sí, sin ninguna restricción adicional', 'Solo si el trabajo dura menos de 30 minutos', 'Sí, si se cuenta con un extintor adicional'],
        correct: 1,
        explanation: 'El procedimiento establece: "No se deben ejecutar trabajos en calientes en zonas clasificadas, si la zona es clasificada esta solo se puede desclasificar ante un paro de planta total o parcial, adecuada ventilación de equipos / instalaciones y el correspondiente aseguramiento de aislamiento de energía."'
      },
      {
        q: '¿Qué documento se debe confeccionar siempre en todos los trabajos en caliente?',
        options: ['Un informe de costos de la tarea', 'Permiso de Trabajo, aplicando el procedimiento OPS-PO-GEN N°026', 'Solo una nota firmada por el cliente', 'Un acta de reunión semanal', 'Ningún documento adicional es necesario'],
        correct: 1,
        explanation: 'El procedimiento indica: "NOTA IMPORTANTE: En todos los trabajos en caliente se debe confeccionar Permiso de Trabajo, aplicando el procedimiento OPS-PO-GEN N°026 - Permiso de trabajo."'
      },
      {
        q: '¿Qué tipo de indumentaria debe utilizar todo el personal que realice trabajos en caliente?',
        options: ['Ropa de calle normal', 'Mamelucos ignífugos', 'Ropa de algodón sin tratamiento especial', 'Overoles de nylon', 'No se especifica indumentaria particular'],
        correct: 1,
        explanation: 'El procedimiento establece: "Todo el personal que realice trabajos en caliente utilizara mamelucos ignífugos."'
      },
      {
        q: '¿Qué está estrictamente prohibido respecto al uso de celulares en trabajos en caliente?',
        options: ['Usarlos únicamente en modo silencioso', 'El uso de celular en áreas clasificadas y áreas de almacenamiento de material combustible e inflamable, incluso en modo avión', 'Usarlos solo para llamadas de emergencia', 'Está permitido sin restricciones', 'Solo está prohibido durante la noche'],
        correct: 1,
        explanation: 'El procedimiento indica: "Queda estrictamente prohibido el uso de celular en áreas clasificadas y áreas de almacenamiento de material combustible e inflamable" y agrega "Queda estrictamente prohibido el uso de celular en áreas clasificadas ni de la utilización en cualquier otro modo como por ej. En modo avión."'
      },
      {
        q: '¿Qué se debe hacer con los detectores de llama o humo de una instalación mientras se realiza un trabajo en caliente en ella?',
        options: ['Deben permanecer siempre activos sin excepción', 'Pueden ser bloqueados o inhibidos por el tiempo que demore la ejecución de la actividad', 'Se deben retirar definitivamente de la instalación', 'No se menciona nada sobre los detectores en el procedimiento', 'Deben reemplazarse por detectores manuales'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de instalaciones que posean detectores de llama o humo, los mismos deberán ser bloqueados o inhibidas por el tiempo que demore la ejecución de la actividad."'
      },
      {
        q: '¿Cuál es la velocidad de viento a partir de la cual se debe suspender la actividad de trabajo en caliente, según las buenas prácticas de dirección del viento?',
        options: ['No se especifica un valor numérico; se debe suspender siempre que las emanaciones gaseosas lleguen al sitio de generación de energía', '10 km/h', '20 km/h', '50 km/h', '80 km/h'],
        correct: 0,
        explanation: 'El procedimiento indica: "Verificar siempre la dirección de vientos predominante para evitar que durante la actividad las emanaciones gaseosas lleguen al sitio de generación de energía, siempre se debe suspender la actividad si esta situación se manifiesta."'
      },
      {
        q: '¿Qué distancia mínima se debe despejar de material inflamable alrededor de una carpa de contención en todas direcciones?',
        options: ['2 metros', '5 metros', '10 metros', '15 metros', '20 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "Se debe despejar alrededor de 10 metros de la carpa en todas direcciones, todo tipo de material inflamable y tomar medidas efectivas sobre las fuentes de mezcla explosiva o de incendio."'
      },
      {
        q: '¿Está permitido comer o preparar comida dentro de las carpas de contención de trabajos en caliente?',
        options: ['Sí, si la carpa está ventilada', 'No será posible comer ni preparar comida en el interior de las carpas', 'Sí, únicamente durante la pausa de almuerzo', 'Solo si el supervisor lo autoriza', 'No hay ninguna restricción al respecto'],
        correct: 1,
        explanation: 'El procedimiento establece: "No será posible comer ni preparar comida en el interior de las carpas."'
      },
      {
        q: '¿Cuántas personas pueden permanecer dentro de la carpa de contención por actividad?',
        options: ['Hasta tres personas simultáneamente', 'Solo una persona por actividad, debiendo usar filtros respiratorios adecuados e hidratarse siempre', 'No hay límite de personas si todas usan EPP', 'Hasta cinco personas si la carpa es grande', 'Ninguna, las carpas son solo para equipos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Que siempre permanezca en la carpa uno solo por actividad. El operario debe utilizar filtros respiratorios adecuados e hidratarse siempre."'
      },
      {
        q: '¿Qué se debe hacer con la carpa de contención si las condiciones climáticas se vuelven desfavorables?',
        options: ['Dejarla armada para no perder tiempo', 'Recoger la carpa y atar la lona para evitar voladuras', 'Reforzarla con más estacas y continuar trabajando', 'Cambiarla de lugar sin desarmarla', 'No se menciona ninguna acción en el procedimiento'],
        correct: 1,
        explanation: 'El procedimiento indica como lección aprendida y recomendación: "No dejar carpas armadas cuando las condiciones climáticas son desfavorables para evitar voladuras" y "En caso de que las condiciones climáticas sean desfavorables se debe recoger la carpa y atar la lona para evitar voladuras."'
      },
      {
        q: '¿Qué deben tener todos los equipos/vehículos al ingresar a una planta en servicio, según las recomendaciones de seguridad?',
        options: ['Un extintor adicional atado al parabrisas', 'Arresta llama, quedando restringido el paso a las áreas clasificadas', 'Pintura reflectante en toda la carrocería', 'Una bandera de identificación de la empresa', 'No se menciona ningún requisito para vehículos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todos los equipos / vehículos deberán contar con arresta llama cuando ingresan a una planta en servicio, pero queda restringido el paso a las áreas clasificadas."'
      },
      {
        q: '¿Qué actividades se enumeran como ejemplo de trabajos que generan energía de ignición con materiales combustibles?',
        options: ['Tareas de soldadura, corte con oxicorte y amoladoras, tratamientos térmicos, izajes con grúas y uso de tableros eléctricos no APEX, entre otras', 'Únicamente tareas de pintura con rodillo', 'Solo tareas administrativas de oficina', 'Únicamente el uso de computadoras portátiles', 'Solo tareas de jardinería en el predio'],
        correct: 0,
        explanation: 'El procedimiento enumera entre otras: "Tareas de soldadura con máquinas eléctricas, autógena y con moto soldadoras... Tareas de corte con equipos de oxicorte, amoladoras... Izajes con grúas, hidro grúas... Uso de tableros eléctricos no APEX."'
      },
      {
        q: '¿Qué deben estar antes de realizar trabajos en caliente, respecto a equipos y tuberías?',
        options: ['Deben estar llenos para evitar el colapso', 'Deben estar drenados y purgados antes de realizar los trabajos', 'Deben estar pintados de color rojo', 'Deben estar desconectados de la red eléctrica únicamente', 'No requieren preparación previa'],
        correct: 1,
        explanation: 'El procedimiento indica: "Verificar que todos los equipos y tuberías estén drenados y purgados antes de realizar trabajaos en caliente."'
      },
    ]
  },
  {
    id: 'gen031',
    name: 'OPS-PO-GEN Nº 031 - Operacion de Maquinas Viales',
    color: '#bfa856',
    questions: [
      {
        q: '¿Qué licencia debe poseer el personal que opera equipos viales, según el procedimiento?',
        options: ['Licencia Nacional de Conducir categoría B1', 'Licencia Nacional de Conducir (LNC) categoría E2, maquinaria especial no agrícola, vigente', 'Carnet de conducir provincial cualquiera', 'No se requiere licencia específica si se tiene experiencia', 'Licencia internacional de conducir'],
        correct: 1,
        explanation: 'El procedimiento establece: "Todo el personal de OPS SRL y contratistas que operen equipos viales deberán poseer LNC (Licencia Nacional de Conducir) categoría E2. (Maquinaria especial no agrícola) vigente."'
      },
      {
        q: '¿Qué debe hacer siempre el operador antes de realizar cualquier maniobra con el equipo vial?',
        options: ['Avisar únicamente al finalizar la jornada', 'Realizar una inspección 360° para chequear que no hay presencia de personas ni obstáculos', 'Solicitar autorización escrita del cliente', 'Encender la radio del vehículo', 'Nada en particular si el área está despejada'],
        correct: 1,
        explanation: 'El procedimiento indica: "El operador debe realizar una inspección 360° para chequear que no hay presencia de personas ni cualquier obstáculo antes de realizar cualquier maniobra."'
      },
      {
        q: '¿Qué se debe hacer antes de comenzar a mover el equipo vial para advertir a las personas cercanas?',
        options: ['No se requiere ninguna advertencia si el área parece despejada', 'Hacer sonar la alarma de retroceso o hacer una señal para que la gente no se acerque', 'Tocar bocina continuamente durante todo el trayecto', 'Encender las balizas únicamente', 'Avisar por radio al jefe de obra solamente'],
        correct: 1,
        explanation: 'El procedimiento establece: "Antes de comenzar a moverse, haga sonar la alarma de retroceso o haga una señal para que la gente no se acerque al vehículo o puedan percibir que la maquina está por iniciar una maniobra."'
      },
      {
        q: '¿Hasta qué pendiente máxima está permitido conducir el equipo vial, debido al peligro de volcadura?',
        options: ['15°', '20°', '25°', '30°', '45°'],
        correct: 3,
        explanation: 'El procedimiento indica: "No conduzca sobre pendientes de más de 30°, ya que existe el peligro de que vuelque el vehículo."'
      },
      {
        q: '¿Qué se debe hacer si el vehículo comienza a deslizarse o pierde estabilidad?',
        options: ['Acelerar para recuperar el control', 'Frenar la maniobra inmediatamente', 'Girar bruscamente hacia el lado contrario', 'Continuar normalmente sin alterar la velocidad', 'Apagar el motor de inmediato'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si el vehículo comienza a deslizarse o pierde estabilidad, frene la maniobra inmediatamente."'
      },
      {
        q: '¿A qué distancia mínima está prohibido circular de una excavación abierta con personal en su interior?',
        options: ['2 metros', '5 metros', '10 metros', '15 metros', '20 metros'],
        correct: 2,
        explanation: 'El procedimiento establece: "Queda prohibida circular a menos de 10 mts. de una excavación abierta con personal en el interior de la misma."'
      },
      {
        q: '¿Está permitido operar una máquina vial si hay personal dentro de la excavación existente?',
        options: ['Sí, siempre que se reduzca la velocidad', 'No se podrá operar la máquina si se encuentra personal dentro de la misma', 'Sí, con autorización del jefe de obra', 'Solo si el personal usa casco', 'Sí, si la excavación tiene menos de 1 metro de profundidad'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se podrá operar la maquina si se encuentra personal dentro de la misma."'
      },
      {
        q: '¿Qué distancia mínima de seguridad se debe respetar al trabajar cerca de instalaciones en servicio?',
        options: ['1 metro', '2 metros como mínimo', '5 metros', '10 metros', '15 metros'],
        correct: 1,
        explanation: 'El procedimiento establece: "En caso de trabajos cercanos a instalaciones en servicio, se deberá respetar como mínimo 2 metros de distancia como distancia de seguridad."'
      },
      {
        q: '¿Cuál es la distancia mínima de seguridad para líneas eléctricas que debe respetar un equipo vial, incluyendo las protecciones mecánicas correspondientes?',
        options: ['1 metro', '2 metros', '3 metros', '4 metros', '6 metros'],
        correct: 3,
        explanation: 'El procedimiento indica: "DISTANCIAS MINIMAS DE SEGURIDAD PARA LINEAS ELECTRICAS. En todos los casos se tomará como mínimo 4 mts. y con las protecciones mecánicas correspondientes."'
      },
      {
        q: '¿Qué debe hacer el operario de máquina vial respecto al control operativo del equipo antes de la operación?',
        options: ['No es necesario ningún control si el equipo es nuevo', 'Realizar el control (Check-List Maquinas Viales) informando el control de fluidos, lubricantes, ajustes y horas de trabajo', 'Solo verificar el nivel de combustible', 'Delegar el control al mecánico de taller exclusivamente', 'Realizar el control solo una vez por semana'],
        correct: 1,
        explanation: 'El procedimiento establece: "El operario de máquinas viales es responsable de realizar el control (OPS-PO-GEN N°001-07 Check-List Maquinas Viales) de la maquina a utilizar. Debe informar en el documento, el control de fluidos y lubricantes, ajustes en general, como así también, el control de las horas de trabajo."'
      },
      {
        q: '¿Dónde debe ubicarse siempre el vigía respecto al maquinista durante la operación de equipos viales?',
        options: ['Detrás del equipo, fuera de la vista del maquinista', 'En una posición donde el maquinista pueda observarlo en todo momento', 'Dentro de la cabina del equipo', 'A más de 50 metros de distancia', 'No se especifica una posición concreta'],
        correct: 1,
        explanation: 'El procedimiento indica: "El vigía siempre debe ubicarse en una posición donde el maquinista pueda observarlo" y reitera "Es indispensable que siempre se encuentre ubicado en un punto donde el maquinista tenga visión constante con él."'
      },
      {
        q: '¿Qué curso adicional debe poseer el vigía según el procedimiento, relacionado con instalaciones enterradas?',
        options: ['Curso de manejo defensivo', 'Curso de interpretación de planos de Detección de Utilidades Enterradas', 'Curso de primeros auxilios únicamente', 'Curso de idiomas extranjeros', 'No se requiere ningún curso adicional'],
        correct: 1,
        explanation: 'El procedimiento establece: "El vigía deberá: Contar con el curso interno de señas de la compañía. Contar con curso de interpretación de planos de Detección de Utilidades Enterradas."'
      },
    ]
  },
  {
    id: 'gen032',
    name: 'OPS-PO-GEN Nº 032 - Manipulacion Productos Quimicos',
    color: '#bfb056',
    questions: [
      {
        q: '¿Qué es la Ficha de Datos de Seguridad (FDS) según este procedimiento?',
        options: ['Un formulario de reclamo al proveedor', 'Un documento técnico esencial que detalla peligros, propiedades físicas, químicas y toxicológicas de una sustancia, para garantizar un manejo, almacenamiento, transporte y eliminación seguros', 'Un inventario de productos químicos en stock', 'Un certificado de calidad del producto', 'Un manual de instrucciones de uso del envase'],
        correct: 1,
        explanation: 'El procedimiento define: "Ficha de datos de seguridad (FDS): Documento técnico esencial que detalla los peligros, propiedades físicas, químicas y toxicológicas de una sustancia o mezcla química. Su objetivo principal es garantizar un manejo, almacenamiento, transporte y eliminación seguros."'
      },
      {
        q: '¿Mediante qué medios se realiza la identificación de sustancias peligrosas o tóxicas según el procedimiento?',
        options: ['Solo mediante el color del envase', 'Etiquetas (para recipientes), Fichas de Datos de Seguridad (FDS) y Placas (para instalaciones fijas)', 'Únicamente por el olor característico', 'Solo mediante el nombre comercial del producto', 'No se requiere identificación formal'],
        correct: 1,
        explanation: 'El procedimiento indica: "La identificación se hace por medio de: Etiquetas (para recipientes), Fichas de datos de seguridad (FDS), Placas (solo para instalaciones fijas)."'
      },
      {
        q: '¿Está permitido usar envases de líquidos o alimentos para el almacenamiento de productos químicos?',
        options: ['Sí, si se lavan previamente', 'No está permitido el uso de envases de líquidos o alimentos para el almacenamiento temporal o definitivo de productos químicos', 'Sí, solo para pequeñas cantidades', 'Sí, si se etiqueta correctamente el nuevo contenido', 'No se menciona ninguna restricción al respecto'],
        correct: 1,
        explanation: 'El procedimiento establece: "NOTA IMPORTANTE: No está permitido el uso de envases de líquidos o alimentos para el almacenamiento temporal o definitivo de productos químicos."'
      },
      {
        q: '¿Qué palabras de advertencia emplea el SGA para indicar la gravedad de un peligro?',
        options: ['"Riesgo" y "Cuidado"', '"Peligro" y "Atención"', '"Alerta" y "Precaución"', '"Grave" y "Leve"', '"Rojo" y "Amarillo"'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las palabras empleadas en el SGA son \'Peligro\' y \'Atención\'. La primera se utiliza para las categorías más graves de peligros, mientras que la segunda se reserva para categorías menos graves."'
      },
      {
        q: '¿En qué idioma deben estar disponibles las Fichas de Datos de Seguridad (FDS)?',
        options: ['En el idioma del país de origen del fabricante únicamente', 'En idioma español, además de estar legibles y actualizadas', 'En inglés técnico exclusivamente', 'No es necesario que estén traducidas', 'En el idioma que decida cada supervisor'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las FDS deben ser legibles, estar disponibles en idioma español, actualizadas y estar disponibles en el lugar de uso, almacenamiento y una copia en el Departamento de SSA."'
      },
      {
        q: '¿Para qué sirve la matriz de compatibilidad química mencionada en el procedimiento?',
        options: ['Para calcular el costo de los productos almacenados', 'Para identificar y evaluar posibles incompatibilidades entre productos químicos según sus propiedades de peligro y comportamiento ante eventos adversos', 'Para definir el proveedor de cada sustancia', 'Para programar el mantenimiento de los tanques', 'Para medir la temperatura ambiente del depósito'],
        correct: 1,
        explanation: 'El procedimiento indica: "La matriz de compatibilidad química constituye una herramienta técnica esencial en la gestión de sustancias peligrosas, diseñada para identificar y evaluar posibles incompatibilidades entre diferentes productos químicos con base en sus propiedades de peligro y comportamiento ante eventos adversos."'
      },
      {
        q: '¿Qué distancia mínima debe existir entre sustancias inflamables y cilindros de gas en áreas de almacenamiento, según la Nota 2?',
        options: ['1 metro', '2 metros', '5 metros', '10 metros', '15 metros'],
        correct: 2,
        explanation: 'El procedimiento indica en la Nota 2: "Adicionalmente, la distancia entre las sustancias inflamables y los cilindros de gas debe ser de cinco metros como mínimo."'
      },
      {
        q: '¿Qué significa la frase H314 según la tabla de frases H del procedimiento?',
        options: ['Provoca irritación cutánea leve', 'Provoca quemaduras graves en la piel y lesiones oculares graves', 'Nocivo en caso de ingestión', 'Puede provocar somnolencia o vértigo', 'Mortal en contacto con la piel'],
        correct: 1,
        explanation: 'La tabla de Frases H del procedimiento indica: "H 314: Provoca quemaduras graves en la piel y lesiones oculares graves."'
      },
      {
        q: '¿Qué representa el código P271 en los Consejos de Prudencia del SGA?',
        options: ['Mantener fuera del alcance de los niños', 'Utilizar únicamente en exteriores o en un lugar bien ventilado', 'No comer, beber ni fumar durante su utilización', 'Llevar guantes de protección obligatorios', 'Almacenar en un lugar seco'],
        correct: 1,
        explanation: 'La tabla de Frases P del procedimiento indica: "P 271: Utilizar únicamente en exteriores o en un lugar bien ventilado."'
      },
      {
        q: '¿Quién debe intervenir en caso de un derrame o fuga de una sustancia química?',
        options: ['Cualquier trabajador disponible en el lugar', 'Solamente el personal que ha recibido entrenamiento; el personal no entrenado debe evacuar el área sin intervenir', 'Únicamente el gerente de proyecto', 'El primer supervisor que llegue, sin excepción', 'Nadie debe intervenir, se espera a los bomberos siempre'],
        correct: 1,
        explanation: 'El procedimiento establece: "Solamente debe intervenir en un derrame o fuga de una sustancia química el personal que ha recibido entrenamiento, el personal que no ha sido entrenado debe evacuar el área sin intervenir en el incidente."'
      },
      {
        q: '¿Qué se considera residuo peligroso según el procedimiento, además de la sustancia misma?',
        options: ['Solo los líquidos derramados', 'Los envases, empaques y embalajes que hayan estado en contacto con sustancias peligrosas', 'Únicamente los guantes usados', 'Solo el polvo generado en la manipulación', 'Nada adicional, solo la sustancia original'],
        correct: 1,
        explanation: 'El procedimiento indica: "Así mismo, se considera residuo o desecho peligroso los envases, empaques y embalajes que hayan estado en contacto con ellos."'
      },
      {
        q: '¿Qué se debe verificar antes de mover un cilindro de gas con un carro manual, según los controles operacionales de transporte?',
        options: ['Que el cilindro esté lleno al máximo', 'Que la válvula principal esté cerrada y el capuchón/sombrerete esté firmemente ajustado', 'Que el cilindro tenga pintura nueva', 'Que el carro tenga ruedas neumáticas', 'No se requiere ninguna verificación previa'],
        correct: 1,
        explanation: 'El procedimiento indica: "Verificación de válvulas: Antes de mover el cilindro, compruebe que la válvula principal esté cerrada y que el capuchón, sombrerete o tulipa protectora esté firmemente ajustado."'
      },
      {
        q: '¿Cómo debe tomar el operario el cilindro de gas al acoplarlo al carro manual?',
        options: ['Levantándolo directamente desde la tapa o la válvula', 'Inclinando ligeramente el cilindro y deslizando la base del carro debajo, nunca usando la tapa o válvula como punto de apoyo', 'Rodándolo por el piso hasta el carro', 'Arrastrándolo por el asa superior', 'Levantándolo entre dos personas sin carro'],
        correct: 1,
        explanation: 'El procedimiento indica: "Acople al carro: Incline ligeramente el cilindro y deslice la base del carro debajo de este. Nunca levante el cilindro utilizando directamente la tapa o la válvula como punto de apoyo."'
      },
      {
        q: '¿En qué posición debe permanecer siempre el cilindro de gas durante el traslado con el carro manual?',
        options: ['Acostado para mayor estabilidad', 'En posición vertical en todo momento, nunca rodarlo acostado sobre el piso', 'Inclinado a 45 grados', 'Es indiferente la posición', 'Boca abajo para evitar fugas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Posición vertical: El cilindro debe permanecer en posición vertical en todo momento. Nunca ruede el cilindro acostado sobre el piso."'
      },
      {
        q: '¿Qué EPP debe utilizar el operario durante el transporte manual de cilindros de gas?',
        options: ['Solo guantes de cualquier tipo', 'Calzado de seguridad con puntera de acero, guantes de protección libres de grasa y aceite, y gafas de seguridad', 'Únicamente casco de protección', 'Ropa de calle habitual', 'No se especifica EPP para esta tarea'],
        correct: 1,
        explanation: 'El procedimiento indica: "El operario debe utilizar calzado de seguridad con puntera de acero, guantes de protección (libres de grasa y aceite) y gafas de seguridad, así como también los EPP básicos."'
      },
      {
        q: '¿Qué distancia mínima se debe mantener entre cilindros de gases inflamables (ej. acetileno) y comburentes (ej. oxígeno) en salas de almacenamiento?',
        options: ['0,5 metros', '1 metro', '2 metros aproximadamente', '5 metros', '10 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "Mantener una distancia de aprox. 2 m entre los cilindros de gas que contienen los gases inflamables (ej.: acetileno) y los comburentes (ej.: oxígeno)."'
      },
      {
        q: '¿Está permitido el consumo de alimentos en las áreas donde se almacenan o manipulan sustancias químicas?',
        options: ['Sí, si se lavan las manos después', 'Está prohibido el consumo de alimentos en dichas áreas', 'Sí, únicamente durante el horario de descanso', 'Solo bebidas, no alimentos sólidos', 'No se menciona ninguna restricción'],
        correct: 1,
        explanation: 'El procedimiento establece: "Está prohibido el consumo de alimentos en las áreas donde se almacenen o manipulen las sustancias químicas."'
      },
    ]
  },
  {
    id: 'gen033',
    name: 'OPS-PO-GEN Nº 033 - Conducta de Orden y Limpieza',
    color: '#bfb856',
    questions: [
      {
        q: '¿Qué elementos de protección personal merecen un cuidado especial y conservación responsable según el procedimiento?',
        options: ['Los uniformes de trabajo en general', 'En especial los arneses y accesorios', 'Solo los cascos de seguridad', 'Únicamente los guantes de cuero', 'No se menciona ningún EPP en particular'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los elementos de protección deben ser cuidados para mantenerlos en condiciones apto para su uso; en especial los arneses y accesorios que merecen un especial cuidado y conservación responsable."'
      },
      {
        q: '¿Qué se debe hacer con los soportes de materiales y accesorios de izado que no cumplan con la aptitud técnica requerida?',
        options: ['Guardarlos para emergencias futuras', 'Deben ser retirados y destruidos', 'Repararlos con materiales improvisados', 'Prestarlos a otra obra', 'Continuar usándolos con precaución adicional'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los soportes de materiales, accesorios de izado que se utilicen en los puestos de trabajo y que sean manipulables por los colaboradores deben estar ensayados y analizadas su aptitud técnica para ser utilizado. En caso de no cumplir deben ser retirados y destruidos."'
      },
      {
        q: '¿Qué condición deben cumplir los tableros, cables de extensiones y equipos eléctricos en los puestos de trabajo?',
        options: ['Solo deben estar pintados de un color institucional', 'Deben estar en condiciones técnicas e íntegras, evaluadas por personal idóneo, para que ningún colaborador esté expuesto a ese peligro', 'Deben renovarse cada 6 meses sin excepción', 'Deben estar etiquetados con el nombre del proveedor únicamente', 'No se menciona ninguna condición en el procedimiento'],
        correct: 1,
        explanation: 'El procedimiento establece: "Los tableros, cables de extensiones y equipos eléctricos deben estar en condiciones técnicas e integras, evaluadas por personal idóneo en la disciplina para que ningún colaborador pueda estar expuesto a ese peligro."'
      },
      {
        q: '¿Qué elementos de seguridad deben mantenerse siempre en condiciones en los vehículos y equipos pesados?',
        options: ['Solo el aire acondicionado', 'El matafuego cargado e inmovilizado y el botiquín de primeros auxilios completo, además de mantenimientos preventivos al día', 'Únicamente la radio del vehículo', 'Solo los neumáticos de repuesto', 'No se menciona ningún elemento de seguridad para vehículos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cumplimiento del orden y limpieza en los vehículos y equipos pesados, los cuales deben mantenerse siempre con los mantenimientos preventivos al día, con el matafuego cargado e inmovilizado, botiquín de primeros auxilios completo, limpios externa e interiormente, sin elementos sueltos en su interior."'
      },
      {
        q: '¿Qué principio establece la regla de Orden de la metodología 5S respecto a la prevención de accidentes?',
        options: ['No tiene relación con la prevención de accidentes', 'Minimiza los movimientos con mayor seguridad y menor esfuerzo, y se eliminan condiciones inseguras', 'Solo mejora la estética del lugar de trabajo', 'Reduce exclusivamente los costos de inventario', 'Aumenta la cantidad de materiales almacenados'],
        correct: 1,
        explanation: 'El procedimiento indica entre las ventajas de ordenar: "Minimiza los movimientos con mayor seguridad y menor esfuerzo. Se eliminan condiciones inseguras."'
      },
      {
        q: '¿Qué actividades deben ser aprobadas por los comitentes en el caso de obras en yacimientos, ligadas al cumplimiento de procedimientos propios?',
        options: ['Solo las actividades administrativas', 'Las actividades planificadas, incluyendo permisos de trabajo, aislamientos de energía y aprobación del cliente', 'Únicamente los horarios de almuerzo', 'Solo el uso de uniformes', 'No se requiere aprobación de ningún tipo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Ningún empleado de la Compañía puede realizar actividades que no hayan sido planificada y ordenada por el mando del cual depende... Estas están ligadas al cumplimiento de procedimientos propios y del Comitente entre las cuales podemos citar permisos de trabajo, aislamientos de energía, aprobación del cliente y otras."'
      },
    ]
  },
  {
    id: 'gen036',
    name: 'OPS-PO-GEN Nº 036 - Carga y Descarga de Aridos',
    color: '#bdbf56',
    questions: [
      {
        q: '¿Quién tiene la facultad exclusiva de asignar la cuadrilla de trabajo (equipos/choferes/maquinistas) a cada obra?',
        options: ['El Jefe de Obra', 'El Dpto. de Logística', 'El Técnico SSA', 'El Socio Gerente', 'El Supervisor de movimiento de suelo'],
        correct: 1,
        explanation: 'El procedimiento indica: "La asignación de la cuadrilla de trabajo afectada a cada obra (equipos / choferes y maquinistas) solo podrá ser realizada por el Dpto. de Logística y no podrá ser modificada por otro sector."'
      },
      {
        q: '¿Qué debe hacer el chofer antes de salir de la base operativa y de la cantera?',
        options: ['Firmar la hoja de ruta', 'Realizar un giro de 360º del tractor y batea para chequear su estado', 'Esperar la autorización del cliente', 'Cargar combustible completo', 'Medir la presión de los neumáticos únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Antes de salir de la base operativa y de la cantera Realizar un giro 360º del tractor y batea para poder chequear el estado de los mismos (ej.: indicadores de torque de tuercas, cubiertas, mangueras)."'
      },
      {
        q: '¿Con qué frecuencia mínima debe efectuarse el check-list del equipo?',
        options: ['Una vez al mes', 'Una vez al día', 'Una vez a la semana', 'Una vez por viaje', 'Una vez cada 15 días'],
        correct: 2,
        explanation: 'El procedimiento indica: "Efectuar Check-list como mínimo una vez a la semana."'
      },
      {
        q: 'Durante la maniobra de carga, ¿a qué distancia mínima debe permanecer el chofer de la batea respecto del área de circulación de la máquina o de posible vuelco?',
        options: ['3 metros', '5 metros', '10 metros', '15 metros', '20 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "El chofer de la batea durante la maniobra de carga deberá estar fuera del camión, a no menos de 10 mts. del área de circulación de la máquina o del área de posible vuelco del equipo."'
      },
      {
        q: 'En caso de viento, ¿hasta qué velocidad máxima se permite continuar trabajando según lo medido con anemómetro?',
        options: ['20 km/hr', '30 km/hr', '40 km/hr', '50 km/hr', '60 km/hr'],
        correct: 2,
        explanation: 'El procedimiento indica: "En el caso de viento, el mismo será evaluado con instrumento de medición (anemómetro) y se permitirá trabajar con una velocidad de hasta 40 km/hr., caso contrario se deberá suspender la tarea."'
      },
      {
        q: '¿Qué elemento debe colocar el chofer antes de comenzar el viaje para evitar la proyección de material sobre terceros?',
        options: ['Un cono de señalización', 'Una media sombra o lona que cubra la carga', 'Un cartel de carga pesada', 'Una baliza giratoria', 'Una lona solo en caso de lluvia'],
        correct: 1,
        explanation: 'El procedimiento indica: "El chofer, no deberá comenzar con el viaje sin antes haber colocado una media sombra o lona, que cubra la carga, evitando la proyección del material de la carga sobre terceros en circulación."'
      },
      {
        q: '¿Cuál es la distancia de seguridad mínima entre camiones que viajan en caravana (ruta)?',
        options: ['Más de 50 metros', 'Más de 100 metros', 'Más de 150 metros', 'Más de 200 metros', 'Más de 30 metros'],
        correct: 1,
        explanation: 'El procedimiento indica: "La distancia de seguridad entre camiones (viajes en caravana) en ruta debe ser al menos de más de 100 metros, no adelantarse cuando se transportan cargas en filas de camiones."'
      },
      {
        q: '¿Qué incremento en la distancia de frenado genera el exceso de carga según el procedimiento?',
        options: ['10% más', '20% más', '30% más', '40% más', '50% más'],
        correct: 3,
        explanation: 'El procedimiento indica: "Considerar que con exceso de carga se necesita un 40 % más de distancia de frenado."'
      },
      {
        q: 'En caso de contacto del camión con líneas eléctricas, ¿qué debe hacer primero el chofer?',
        options: ['Descender inmediatamente del camión', 'Permanecer en la cabina y mantener la calma hasta verificar que la línea pueda ser consignada por personal autorizado', 'Tocar la carrocería para verificar si hay tensión', 'Llamar a los bomberos y abandonar el vehículo de inmediato', 'Intentar cortar la línea eléctrica con un elemento aislante'],
        correct: 1,
        explanation: 'El procedimiento indica: "Permanecer en la cabina y mantener la calma, hasta verificar que la tensión de la línea puede ser consignada por personal autorizado."'
      },
      {
        q: 'Si el chofer debe desocupar la cabina por un incendio originado por contacto eléctrico, ¿cómo debe descender?',
        options: ['Bajando normalmente por el estribo', 'Saltando, sin tocar al mismo tiempo el suelo y alguna parte del camión', 'Deslizándose apoyado en la carrocería', 'Esperando a que un compañero lo asista', 'Bajando de espaldas sujetado del volante'],
        correct: 1,
        explanation: 'El procedimiento indica: "el chofer deberá descender de la cabina saltando, en ningún caso tocando al mismo tiempo el suelo y alguna parte del camión. Después de esto, con los pies juntos debe realizar saltos de intervalos cortos, hasta alejarse de la zona afectada."'
      },
      {
        q: '¿Qué está expresamente prohibido si el camión queda atascado en el camino?',
        options: ['Comunicarse con logística', 'Circular sin la evaluación previa de maniobras y pasos a seguir', 'Inmovilizar el equipo', 'Utilizar eslinga de remolque', 'Descargar la unidad para alivianar la tracción'],
        correct: 1,
        explanation: 'El procedimiento indica: "QUEDA PROHIBIDA LA CIRCULACIÓN SIN LA EVALUACIÓN PREVIA DE MANIOBRAS Y PASOS A SEGUIR."'
      },
      {
        q: '¿Para qué debe utilizarse exclusivamente la batea según el procedimiento?',
        options: ['Para la carga y descarga de áridos, y no con otro fin como transporte de maquinarias y/o equipos', 'Para cualquier tipo de carga que autorice el jefe de obra', 'Para transporte de maquinarias livianas', 'Para almacenamiento temporal de materiales', 'Para transporte de personal en caso de emergencia'],
        correct: 0,
        explanation: 'El procedimiento indica: "Utilizar la batea solo para la carga y descarga de áridos, y no con otro fin, como ser transporte de maquinarias y/o equipos."'
      },
      {
        q: '¿Qué se prohíbe circular cerca de, según la verificación del terreno que debe hacer el jefe de obra?',
        options: ['Zonas urbanas', 'Precipicios, desniveles y suelos sin compactar', 'Zonas de estacionamiento', 'Caminos pavimentados', 'Áreas de carga de combustible'],
        correct: 1,
        explanation: 'El procedimiento indica: "se prohíbe circular cerca de precipicios, desniveles y suelos sin compactar, ya que esto incrementará la probabilidad de vuelco del equipo."'
      },
      {
        q: 'Luego de la descarga de los áridos, ¿qué está terminantemente prohibido hacer con la batea?',
        options: ['Estacionarla en terreno nivelado', 'Circular con ella en forma elevada / con la caja levantada', 'Lavarla inmediatamente', 'Revisar los elásticos de la caja', 'Comunicar a logística su estado'],
        correct: 1,
        explanation: 'El procedimiento indica: "Luego de la descarga de los áridos, la batea, no deberá por ningún motivo circular con ella en forma elevada. Bajo ningún motivo emprenderá el movimiento con la caja levantada."'
      },
      {
        q: '¿Qué elemento de protección debe utilizar el vigía para ser identificado como responsable de guiar al vehículo/máquina?',
        options: ['Casco con antena', 'Chaleco reflectivo', 'Protector auditivo', 'Guantes de cuero', 'Botas de seguridad con puntera reforzada'],
        correct: 1,
        explanation: 'El procedimiento indica: "El vigía deberá utilizar chaleco reflectivo, el cual permita identificar que es la persona responsable del vehículo / máquina que deberá ser guiado."'
      },
      {
        q: '¿Qué largo mínimo debe tener la eslinga de remolque (7/8” o 1”) a utilizar en caso de que el camión quede atascado?',
        options: ['2 metros', '3 metros', '4.5 metros', '6 metros', '8 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "Eslinga de 7/8” o 1” de remolque con sus grilletes correspondientes mínimo de 4.5 mts. de largo."'
      },
    ]
  },
  {
    id: 'gen037',
    name: 'OPS-PO-GEN Nº 037 - Limpieza y Desinfeccion Dispenser',
    color: '#b5bf56',
    questions: [
      {
        q: '¿Qué EPP recuerda el procedimiento tener disponibles antes de comenzar la limpieza del dispenser?',
        options: ['Casco, arnés, barbijo y protector auditivo', 'Mameluco/ambo, guantes, gafas y botines de seguridad', 'Solo guantes de látex', 'Protección respiratoria con filtro químico únicamente', 'Traje Tyvek completo'],
        correct: 1,
        explanation: 'El procedimiento indica: "RECUERDE CONTAR CON LOS EPP (MAMELUCO/AMBO, GUANTES, GAFAS, BOTINES DE SEGURIDAD) E INSUMOS Y ELEMENTOS DE LIMPIEZA... ANTES DE COMENZAR CON LA MISMA."'
      },
      {
        q: '¿Qué debe hacerse con los interruptores eléctricos del dispenser antes de limpiarlo?',
        options: ['Dejarlos encendidos para que el agua se mantenga fría', 'Colocarlos en posición 0 (apagado) y desconectar el dispensador de agua', 'No es necesario tocarlos', 'Solo apagar el interruptor de agua caliente', 'Desconectarlos únicamente si hay niños cerca'],
        correct: 1,
        explanation: 'El procedimiento indica: "Coloque los interruptores eléctricos (que se encuentran en la parte posterior del dispensador) en la posición 0 (apagado) y desconecte el dispensador de agua antes de limpiar."'
      },
      {
        q: '¿Qué recomienda el procedimiento respecto del uso de blanqueador (lavandina) sobre el dispensador?',
        options: ['Agregarlo primero y directamente en el dispensador para mayor efectividad', 'No agregarlo primero o directamente en el dispensador, ya que el blanqueador concentrado puede dañar el plástico', 'Usarlo únicamente puro sin diluir', 'Mezclarlo con alcohol puro antes de aplicar', 'Rociarlo sobre el separador sin diluir'],
        correct: 1,
        explanation: 'El procedimiento indica: "NO AGREGUE BLANQUEADOR PRIMERO O DIRECTAMENTE EN EL DISPENSADOR. El blanqueador concentrado puede dañar el plástico."'
      },
      {
        q: '¿Qué tipo de producto está prohibido usar para limpiar las partes internas y externas del gabinete del dispenser?',
        options: ['Jabón y agua', 'Solución diluida de lavandina', 'Polvos pulidores abrasivos', 'Solución de oxígeno activo (percarbonato de sodio)', 'Agua-detergente-vinagre'],
        correct: 2,
        explanation: 'El procedimiento indica: "Lave bien con agua limpia y una esponja limpia, para secar utilice un paño de microfibra limpio. Nunca use polvos pulidores abrasivos."'
      },
    ]
  },
  {
    id: 'gen038',
    name: 'OPS-PO-GEN Nº 038 - Practicas de Simulacro',
    color: '#adbf56',
    questions: [
      {
        q: '¿Cuál es el objetivo principal de las prácticas de simulacro según el procedimiento?',
        options: ['Cumplir un trámite administrativo anual', 'Regular la realización de prácticas o simulación de emergencias para evaluar la capacidad de respuesta ante un evento anormal o inesperado', 'Evaluar el desempeño laboral del personal', 'Capacitar únicamente a nuevos ingresos', 'Medir el tiempo de llegada de ambulancias externas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Regular la realización de prácticas o simulación de emergencias a fin de evaluar nuestra capacidad de respuesta ante un evento anormal o inesperado, con el fin de que el personal tenga los conocimientos y entrenamiento adecuados en situaciones de emergencia."'
      },
      {
        q: '¿Quién es el responsable de designar a las personas encargadas de asegurar la evacuación hacia los puntos de reunión?',
        options: ['El Comité de Gestión', 'El Evaluador de Simulacro', 'El Jefe de Base / Jefe de Obra', 'El Observador de Simulacro', 'El Socio Gerente'],
        correct: 2,
        explanation: 'El procedimiento indica que el Jefe de Base / Jefe de Obra debe "Designar a las personas encargadas de asegurar la evacuación, a los puntos de reunión determinados."'
      },
      {
        q: '¿Cuáles son las tres actividades principales en las que se basa la metodología de los simulacros?',
        options: ['Diagnóstico, Capacitación y Auditoría', 'Planificación, Ejecución, Evaluación y Cierre', 'Convocatoria, Alarma y Desalojo', 'Registro, Comunicación y Archivo', 'Riesgo, Control e Inspección'],
        correct: 1,
        explanation: 'El procedimiento indica: "basándose en tres actividades principales: Planificación. Ejecución. Evaluación y Cierre."'
      },
      {
        q: '¿A qué tipos de simulacros se hace referencia como los que se llevarán a cabo según el plan anual?',
        options: ['Únicamente simulacros de incendio', 'Simulacros enfocados a ambiente, seguridad y salud y evacuación', 'Solo simulacros de manejo defensivo', 'Simulacros exclusivos para visitas de clientes', 'Solo simulacros de primeros auxilios'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se llevarán a cabo diferentes tipos de simulacros enfocados a ambiente, seguridad y salud y evacuación; con el objetivo principal de preparar a los trabajadores para la atención de emergencias."'
      },
      {
        q: 'Una vez confeccionado y cerrado el informe de simulacro, ¿en qué plazo máximo debe ser cargado en el sistema SIGO?',
        options: ['24 horas', '3 días hábiles', '7 días hábiles', '15 días hábiles', '30 días corridos'],
        correct: 2,
        explanation: 'El procedimiento indica: "Una vez confeccionado y cerrado el informe de simulacro, deberá ser cargado en el sistema SIGO por el coordinador/referente de SSMA de obra/base en un plazo no mayor de 7 días hábiles."'
      },
      {
        q: '¿Quién debe tener experiencia en prácticas/ejercicios en materia de seguridad y ambiente, además de liderar las distintas etapas del simulacro?',
        options: ['El Observador de Simulacro', 'El Coordinador de Simulacro', 'El Socio Gerente', 'El Comité de Gestión', 'El personal de maestranza'],
        correct: 1,
        explanation: 'El procedimiento indica: "El coordinador será el responsable de Liderar las distintas etapas del simulacro (Tareas de Gabinete, Ejecución, Evaluación y Cierre)... Deberá tener experiencia en prácticas/ejercicios en materia de seguridad y ambiente."'
      },
      {
        q: '¿Qué debe hacer la persona encargada de la planificación antes de realizar el ejercicio de simulacro?',
        options: ['Mantenerlo en secreto para evaluar la reacción espontánea', 'Informar previamente del ejercicio a realizar a todo el personal que pueda verse afectado durante el desarrollo de la práctica', 'Notificar solo al comité de gestión', 'Suspender todas las actividades de la obra sin aviso', 'Avisar únicamente al cliente'],
        correct: 1,
        explanation: 'El procedimiento indica: "La persona encargada de la planificación deberá informar previamente del ejercicio a realizar a todo el personal que pueda verse afectado durante el desarrollo de la práctica."'
      },
      {
        q: '¿Qué función cumple el Evaluador de Simulacro respecto del desempeño observado?',
        options: ['Activar el rol de llamadas según el sitio', 'Analizar el comportamiento de personas y grupos durante los simulacros y elaborar un informe escrito detallando todo lo observado', 'Brindar los recursos necesarios para cumplir el procedimiento', 'Cargar el plan anual de simulacros en el sistema', 'Determinar el punto de reunión de la obra'],
        correct: 1,
        explanation: 'El procedimiento indica que el Evaluador de Simulacro debe "Analizar el comportamiento de personas y grupos durante los simulacros..." y "Elaborar informe escrito detallando todo lo observado."'
      },
      {
        q: '¿Qué tipo de desvíos frecuentes menciona el procedimiento que pueden surgir del proceso de simulacros?',
        options: ['Errores de facturación', 'Falta de alarmas/deficiencia en comunicaciones y radio, falta de equipamiento/botiquines y recursos de respuesta como kit de derrames', 'Ausentismo del personal administrativo', 'Fallas en el sistema de nómina', 'Retrasos en la entrega de uniformes'],
        correct: 1,
        explanation: 'El procedimiento indica: "los desvíos más frecuentes que surjan del proceso de simulacros tales como: Planificación, capacitación, comunicaciones y radio (falta de alarmas/deficiencia), falta de equipamiento/botiquines, recursos de respuesta como kit de derrames, entre otros."'
      },
    ]
  },
  {
    id: 'gen039',
    name: 'OPS-PO-GEN Nº 039 - Plan de Rescate en Ambientes Acuaticos',
    color: '#a5bf56',
    questions: [
      {
        q: '¿Cuál es el objetivo del Plan de Rescate en Ambientes Acuáticos?',
        options: ['Capacitar personal en natación recreativa', 'Establecer la metodología y pasos a seguir para efectuar el rescate de un operario que potencialmente podría caer al agua durante trabajos en borde de un estanque acuático', 'Regular el mantenimiento de piletas', 'Definir las normas de limpieza de estanques', 'Establecer horarios de trabajo cerca del agua'],
        correct: 1,
        explanation: 'El procedimiento indica: "Establecer la metodología y pasos a seguir para efectuar un rescate de operario que potencialmente podría caer al agua durante la ejecución de trabajos en borde de un estanque acuático; con el fin de establecer métodos de seguridad, minimizar o eliminar los riesgos pertinentes en dicha operación."'
      },
      {
        q: '¿Cuántas personas deben componer el grupo de rescatistas que permanece en la locación durante el trabajo crítico?',
        options: ['1 persona', '2 personas', '3 personas', '4 personas', 'No se especifica una cantidad'],
        correct: 1,
        explanation: 'El procedimiento indica: "El grupo de rescatistas estará compuesto por 2 personas, las cuales deberán permanecer en la locación mientras se realiza el trabajo crítico."'
      },
      {
        q: '¿Qué condición exige el procedimiento respecto de la cantidad mínima de operarios al realizar tareas en inmediaciones de la pileta?',
        options: ['Puede trabajar un solo operario si usa chaleco salvavidas', 'Nunca debe haber un solo operario y siempre debe haber un vigía', 'Se permite trabajar solo si hay cámaras de seguridad', 'Basta con informar al jefe de obra', 'Un solo operario puede trabajar si sabe nadar'],
        correct: 1,
        explanation: 'El procedimiento indica: "Es importante que cuando se efectúen tareas en inmediaciones de la pileta, nunca haya un solo operario y siempre deberá haber un vigía."'
      },
      {
        q: '¿Hasta qué peso debe tener homologada su flotabilidad reglamentaria el chaleco salvavidas, según Prefectura Naval Argentina?',
        options: ['80 kg', '100 kg', '120 kg', '150 kg', '200 kg'],
        correct: 2,
        explanation: 'El procedimiento indica: "Flotabilidad reglamentaria homologada por Prefectura Naval Argentina hasta 120 kg."'
      },
      {
        q: '¿Qué longitud debe tener el cabo de vida vinculado al Aro Salvavidas?',
        options: ['10 metros', '15 metros', '20 metros', '30 metros', '50 metros'],
        correct: 3,
        explanation: 'El procedimiento indica: "Debe tener un cabo de vida de 30 mts, vinculado a la misma."'
      },
      {
        q: '¿Para qué se utilizan las mantas térmicas incluidas en el kit de rescate?',
        options: ['Para proteger del sol a los rescatistas', 'Para evitar la hipotermia reteniendo el calor corporal', 'Para secar los equipos de rescate', 'Para cubrir el aro salvavidas', 'Para servir de camilla improvisada'],
        correct: 1,
        explanation: 'El procedimiento indica: "Mantas térmicas. Permite ante una emergencia evitar la hipotermia. La misma deberá ser aplicada en caso de ser necesario con el fin de retener el calor corporal."'
      },
      {
        q: 'Al aplicar la manta térmica a una persona rescatada, ¿qué parte del cuerpo se debe tapar primero?',
        options: ['Los pies', 'Las piernas', 'La cabeza, ya que es por donde más calor se pierde', 'El torso', 'Las manos'],
        correct: 2,
        explanation: 'El procedimiento indica: "Se deberá proceder primero tapando la cabeza ya que es por donde más calor se pierde."'
      },
      {
        q: 'Según el procedimiento, ¿qué NUNCA se debe hacer si la persona caída al agua se encuentra consciente y con su chaleco salvavidas?',
        options: ['Avisar a la empresa de emergencias', 'Tirarse al agua para prestar ayuda', 'Arrojarle el aro salvavidas', 'Dar la alarma de hombre al agua', 'Desplegar la escalera enrollable'],
        correct: 1,
        explanation: 'El procedimiento indica: "Nunca tirarse al agua para prestar ayuda en caso de que la persona se encuentre consciente y con su chaleco salvavidas."'
      },
      {
        q: '¿Cuál es el modo correcto de lanzar el Aro Salvavidas hacia la persona que se encuentra en el agua?',
        options: ['Directamente encima de la persona para que lo sujete rápido', 'Atrás de él o hacia los lados, nunca encima de la persona', 'Desde el lado opuesto al viento únicamente', 'Lanzarlo lo más lejos posible sin importar la dirección', 'Atado a una piedra para que se hunda cerca de la víctima'],
        correct: 1,
        explanation: 'El procedimiento indica: "Nunca debe tirar el ARO salvavidas encima de la persona, ya que, puede golpearlo produciéndole una contusión o hasta dejarlo inconsciente. El modo correcto de lanzamiento hacia la persona que se encuentra en el agua es atrás de él o hacia los lados."'
      },
      {
        q: 'Si la persona se encuentra inconsciente en el agua, ¿qué debe hacer uno de los dos rescatistas?',
        options: ['Esperar en la orilla a que la persona reaccione', 'Ingresar al agua para vincular al operario dentro del aro salvavidas, mientras el otro rescatista tira de la cuerda', 'Llamar primero a la ambulancia y no actuar hasta que llegue', 'Lanzar varios aros salvavidas al mismo tiempo', 'Esperar instrucciones del Socio Gerente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Rescate de persona inconsciente: Si la persona se encuentra inconsciente, uno de los dos rescatistas deberá ingresar al agua a poder vincular al operario dentro del aro salvavidas, para que pueda ser evacuado. El otro rescatista será quien tira de la cuerda."'
      },
      {
        q: 'Al extraer al accidentado del estanque hacia la plataforma (talud), ¿de qué partes del cuerpo se lo debe tomar?',
        options: ['Del cuello o la cabeza', 'De la cintura, chaleco salvavidas o ropa, nunca del cuello ni la cabeza', 'Únicamente de los brazos', 'De los pies para izarlo boca abajo', 'De cualquier parte disponible sin restricciones'],
        correct: 1,
        explanation: 'El procedimiento indica: "Tomar a la persona desde la cintura o chaleco salvavidas o ropa para ser subido a la Plataforma (talud), nunca del cuello ni la cabeza."'
      },
      {
        q: '¿Qué se debe hacer de inmediato si la persona rescatada se encuentra inconsciente?',
        options: ['Trasladarla en vehículo particular al hospital sin atención previa', 'Comenzar de inmediato RCP o utilizar el DEA si es necesario', 'Esperar a que respire por sí sola antes de actuar', 'Darle agua para que reaccione', 'Quitarle el chaleco salvavidas inmediatamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Dar atención de primeros auxilios, si la persona esta inconsciente comenzará de inmediato RCP o utilizar el DEA si es necesario. Personal rescatista siempre estará presente en lugar del evento."'
      },
      {
        q: '¿Qué especificación debe cumplir la cuerda utilizada para el descenso y ascenso del rescatista cuando el operario se encuentra inconsciente?',
        options: ['Menos de 8 milímetros, sin nudos', 'Más de 11 milímetros, con nudos realizados a 1 metro aproximadamente entre ellos', 'Cualquier cuerda disponible en el pañol', 'Cuerda elástica de escalada deportiva', 'Cuerda de algodón de 5 milímetros'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuerda de más de 11milimetros, con nudos realizados a 1 metro aproximadamente entre ellos. Para poder ser colocada en un anclaje fijo en el extremo superior."'
      },
      {
        q: 'En caso de producirse un incidente con caída de personal en una pileta sin contenido de agua, ¿a qué procedimiento se debe remitir la respuesta?',
        options: ['Al Plan de rescate en ambientes acuáticos de todas formas', 'Al procedimiento específico de Plan de rescate en espacios confinados OPS-PO-GEN N° 041', 'A ningún procedimiento, se resuelve de manera improvisada', 'Al procedimiento de trabajos en altura', 'Al procedimiento de excavación mecánica'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de producirse un incidente con caída de personal en la pileta sin agua, se deberá proceder conforme a lo establecido en el procedimiento especifico de Plan de rescate en espacios confinados OPS-PO-GEN N° 041."'
      },
      {
        q: '¿Qué competencias debe tener el Rescatista según las definiciones del procedimiento?',
        options: ['Solo conocimientos de electricidad', 'Conocimiento de procedimientos ante accidentes acuáticos, técnicas y estrategias de salvamento, uso de materiales, método de extracción y haber participado en prácticas y simulacros', 'Únicamente experiencia como buzo profesional', 'Certificación de piloto de lancha', 'Conocimientos de mecánica naval'],
        correct: 1,
        explanation: 'El procedimiento indica que el Rescatista debe cumplir con las siguientes competencias: "conocimiento de procedimientos ante accidentes acuáticos, técnicas y estrategias de salvamento, salvamento aplicado: etapas del rescate, uso de materiales, método de extracción, haber participado en prácticas y simulacros."'
      },
      {
        q: '¿Qué cualidades personales se espera que demuestre el Personal Rescatista además de sus competencias técnicas?',
        options: ['Ser una persona empática, saber nadar, ser organizado y saber pedir ayuda cuando la situación se sale de control', 'Tener formación universitaria en medicina', 'Ser mayor de 40 años', 'Contar con licencia de conducir profesional', 'Hablar inglés fluido'],
        correct: 0,
        explanation: 'El procedimiento indica: "Debe ser una persona empática, saber nadar y ser organizado... Saber pedir ayuda cuando la situación sale o puede salirse de control."'
      },
    ]
  },
  {
    id: 'gen040',
    name: 'OPS-PO-GEN Nº 040 - Plan de Rescate para Trabajos en Altura',
    color: '#9dbf56',
    questions: [
      {
        q: '¿Cuál es el objetivo del Plan de Rescate para Trabajos en Altura?',
        options: ['Definir las acciones para las tareas de recuperación de manera segura a una persona que ha caído de una superficie de trabajo elevada y queda suspendida en un arnés de cuerpo completo', 'Establecer el cronograma de mantenimiento de andamios', 'Regular los horarios de trabajo en altura', 'Certificar al personal nuevo en alturas', 'Definir el uso de vehículos para transporte vertical'],
        correct: 0,
        explanation: 'El procedimiento indica: "El presente plan de rescate tiene como objetivo definir las acciones para las tareas de recuperación de manera segura a una persona que ha caído de una superficie de trabajo elevada y queda suspendido en un arnés de cuerpo completo."'
      },
      {
        q: 'Según el procedimiento, ¿cuántos minutos como máximo se tienen para rescatar a una persona suspendida en un sistema de detención contra caídas antes de que pueda sufrir consecuencias en su salud?',
        options: ['5 minutos', '10 minutos', '14 minutos', '20 minutos', '30 minutos'],
        correct: 2,
        explanation: 'El procedimiento indica: "Se debe tener en cuenta que si una persona, que tiene un sistema de detención contra caídas, cae/quedase suspendido, se tienen como máximo 14 minutos para rescatarla; de lo contrario podría sufrir consecuencias en su salud."'
      },
      {
        q: '¿Qué porcentaje de trabajadores podría realizar un auto rescate si ha seleccionado y utilizado correctamente su equipo de protección contra caídas?',
        options: ['50%', '70%', '80%', '90%', '100%'],
        correct: 3,
        explanation: 'El procedimiento indica: "Si la persona que trabaja en alturas ha seleccionado y utilizado correctamente su equipo de protección contra caídas, el 90% de los trabajadores podrán realizar un auto rescate."'
      },
      {
        q: 'En el rescate asistido mecánicamente, ¿para qué capacidad mínima de carga debe estar clasificado el ancla a la que se asegura la escalera de rescate sintética u otro dispositivo de rescate y descenso?',
        options: ['500 kilos', '800 kilos', '1000 kilos', '1361 kilos', '2000 kilos'],
        correct: 3,
        explanation: 'El procedimiento indica: "La escalera de rescate sintética con escalones rígidos reforzados u otro dispositivo de rescate y descenso compatible se asegurará a un ancla que esté clasificado para al menos para 1361 kilos."'
      },
      {
        q: '¿Cuántos operarios certificados deben manejar, como mínimo, la plataforma de elevación de personas (PEP) con doble mando durante un rescate?',
        options: ['Uno solo, desde la canasta', 'Dos operadores certificados', 'Tres operadores', 'No se requiere certificación', 'Cuatro operadores, uno por cada esquina'],
        correct: 1,
        explanation: 'El procedimiento indica: "Contar con doble operador certificado: en caso de que uno de estos no pueda operar el equipo desde la canasta, el otro operador podrá activar el equipo desde la superficie inferior."'
      },
      {
        q: '¿Qué elementos debe tener preparados como mínimo el asistente en tierra para trasladar a un accidentado desmayado en la canasta de la PEP hacia la ambulancia?',
        options: ['Solo un botiquín de primeros auxilios', 'Cuello ortopédico y camilla rígida de primeros auxilios', 'Una manta térmica únicamente', 'Un desfibrilador externo automático solamente', 'Un arnés de repuesto'],
        correct: 1,
        explanation: 'El procedimiento indica: "El asistente en tierra deberá contar como mínimo, con cuello ortopédico y camilla rígida de primeros auxilios preparados para trasladar al accidentado hacia la ambulancia."'
      },
      {
        q: '¿Qué clase de arnés debe utilizarse para protección contra caídas de altura según el procedimiento?',
        options: ['Arnés clase A', 'Arnés clase B', 'Arnés de seguridad clase "C" (arnés completo)', 'Cinturón de sujeción liniero', 'Cualquier arnés sin clasificación'],
        correct: 2,
        explanation: 'El procedimiento indica: "deben utilizarse arneses de seguridad clase “C” (arnés completo), especialmente diseñados para retener caídas."'
      },
      {
        q: '¿Para qué está destinado exclusivamente el Cinturón de Sujeción Liniero?',
        options: ['Para prevenir caídas de altura en cualquier situación', 'Para su utilización como cinturón de posicionamiento (en extensión o suspensión) en postes u otras estructuras, no para prevenir caídas', 'Para izar cargas pesadas', 'Para rescates acuáticos', 'Para trabajos en espacios confinados'],
        correct: 1,
        explanation: 'El procedimiento indica: "El Cinturón de Sujeción Liniero, es de uso exclusivo para su utilización como cinturón de posicionamiento (en extensión o suspensión) para trabajos en postes u otras estructuras. No debe ser utilizado como elemento para prevenir caídas de alturas."'
      },
      {
        q: '¿Qué regla deben seguir los trabajadores al usar cabos de vida dobles para desplazarse?',
        options: ['Desenganchar primero la línea que traían antes de enganchar la nueva', 'Enganchar primero la segunda línea a un nuevo punto de anclaje antes de desenganchar la que venía usando', 'Usar solo una línea en todo momento', 'No es necesario usar mosquetones con doble traba', 'Desconectarse completamente al cambiar de posición'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando el trabajador debe desplazarse usa una línea, al cambiar de lugar primero engancha la segunda a un nuevo punto de anclaje antes de desenganchar la que venía usando."'
      },
      {
        q: '¿Qué diferencia fundamental existe entre un sistema de restricción de caídas y un sistema de detención de caídas?',
        options: ['Son exactamente lo mismo', 'El sistema de restricción evita la posibilidad de caída imposibilitando llegar a la zona de riesgo, mientras que el de detención no elimina el riesgo pero detiene la caída total permitiendo el rescate', 'El sistema de restricción se usa solo en espacios confinados', 'El sistema de detención no requiere cabo de vida', 'El sistema de restricción solo aplica a trabajos acuáticos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Un sistema de restricción de caídas evita la posibilidad de caída ya que el trabajador queda imposibilitado de llegar a una zona de riesgo. Un sistema de detención de caídas no elimina el riesgo de caída, sin embargo, detiene la caída total del usuario permitiendo el rescate."'
      },
      {
        q: '¿Qué se debe evaluar para determinar la distancia libre de caída al utilizar un cabo de vida con amortiguador de impacto?',
        options: ['La distancia que se requiere por debajo de la plataforma de trabajo para que el usuario no se golpee contra el primer obstáculo vertical', 'El peso corporal del trabajador únicamente', 'La temperatura ambiente', 'El color del arnés', 'La cantidad de mosquetones disponibles'],
        correct: 0,
        explanation: 'El procedimiento indica: "Para ello, es preciso hacer una evaluación de la distancia libre de caída, es decir, evaluar la distancia que se requiere por debajo de la plataforma de trabajo para que el usuario no se golpee contra el primer obstáculo vertical (habitualmente el suelo) cuando ocurre un accidente."'
      },
      {
        q: 'En caso de que el punto de anclaje se encuentre inaccesible al usar un salva caídas retráctil, ¿qué diámetro de soga de maniobra se recomienda utilizar?',
        options: ['3 mm', '4 mm', '6 mm', '10 mm', '12 mm'],
        correct: 2,
        explanation: 'El procedimiento indica: "Se recomienda utilizar una soga de 6 mm. de diámetro como maniobra en los casos en que el punto de anclaje se encuentre inaccesible."'
      },
      {
        q: 'Durante el ascenso del Rescatista 1, ¿cómo debe posicionar y mantener la cola de amarre doble?',
        options: ['Por debajo de la cintura', 'Siempre por encima de su cabeza', 'Enrollada en el brazo', 'Suelta sin conectar', 'Atada a los pies'],
        correct: 1,
        explanation: 'El procedimiento indica: "Debe posicionarse y mantener cola de amarre doble siempre por encima de su cabeza."'
      },
      {
        q: '¿Qué deben hacer todos los presentes mientras se espera la llegada del servicio de emergencia, respecto del compañero accidentado?',
        options: ['Alejarse para no estorbar al personal médico', 'Es fundamental la contención del compañero: no alejarse, abrigarlo si es necesario y mantenerlo siempre alerta', 'Retirarle el arnés de inmediato', 'Darle agua para que se reanime', 'Moverlo a un lugar más cómodo sin evaluación previa'],
        correct: 1,
        explanation: 'El procedimiento indica: "Mientras se espera el servicio de emergencia es fundamental la contención del compañero. No se deben alejar, abrigarlo si es necesario y mantenerlo siempre alerta."'
      },
      {
        q: '¿Cuánto debe sobrepasar la escalera, como mínimo, desde el borde superior donde apoya para el ascenso y descenso al lugar de trabajo en altura?',
        options: ['0,5 metro', '1 metro', '1,5 metros', '2 metros', 'No se especifica'],
        correct: 1,
        explanation: 'El procedimiento indica: "El ascenso y descenso a dicho lugar de trabajo se realizará a través de una escalera esta deberá sobrepasar mínimo 1 metro desde el borde superior donde apoya la misma."'
      },
      {
        q: '¿Qué EPP es obligatorio durante la ejecución de las tareas de trabajo en altura según las consideraciones previas?',
        options: ['Solo casco y guantes', 'Mameluco, calzado de seguridad, casco, gafas y guantes apropiados para la tarea', 'Únicamente arnés sin otros elementos', 'Ropa de calle habitual', 'Chaleco reflectivo solamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Será obligatorio el uso de elementos de protección personal durante la ejecución de las tareas: mameluco, calzado de seguridad, casco, gafas y guantes apropiados para la tarea."'
      },
    ]
  },
  {
    id: 'gen041',
    name: 'OPS-PO-GEN Nº 041 - Plan de Rescate en Espacios Confinados',
    color: '#94bf56',
    questions: [
      {
        q: '¿Cuál es el objetivo del Plan de Rescate en Espacios Confinados?',
        options: ['Definir el mantenimiento de tanques industriales', 'Efectuar la recuperación de manera segura a una persona dentro de un espacio confinado', 'Establecer horarios de limpieza de excavaciones', 'Regular el ingreso de visitantes a la obra', 'Capacitar en manejo de maquinaria pesada'],
        correct: 1,
        explanation: 'El procedimiento indica: "El presente Plan de rescate tiene como objetivo efectuar la recuperación de manera segura a una persona dentro de un espacio confinado."'
      },
      {
        q: '¿Con qué frecuencia mínima debe practicarse, mediante simulacros, las labores de rescate en espacios confinados?',
        options: ['Mensual', 'Trimestral', 'Semestral', 'Anual', 'Bianual'],
        correct: 2,
        explanation: 'El procedimiento indica: "Practicar, a través de simulacros, labores de rescate en espacios confinados, con frecuencia semestral como mínimo."'
      },
      {
        q: '¿Quién debe permanecer en el exterior del espacio confinado de manera permanente, atento a todo lo que suceda en el interior?',
        options: ['El Socio Gerente', 'El Vigía', 'El Técnico en Seguridad únicamente', 'El Ayudante de Rescatista solamente en emergencias', 'El Jefe de Base'],
        correct: 1,
        explanation: 'El procedimiento indica que el Vigía "Debe permanecer en el exterior del espacio confinado de manera permanente atento a todo lo que suceda en el interior de este y visualizar el exterior."'
      },
      {
        q: '¿Qué debe hacer el vigía si detecta una condición variable de presencia o deficiencia de oxígeno mediante el detector de gases?',
        options: ['Esperar la confirmación de un segundo detector', 'Impartir la orden de evacuación de manera inmediata', 'Anotarlo en la planilla y continuar observando', 'Avisar solo al finalizar la jornada', 'Ingresar al espacio confinado para verificar personalmente'],
        correct: 1,
        explanation: 'El procedimiento indica que el Vigía debe "Impartir orden de evacuación de manera inmediata en caso que se presenten algunas de las siguientes situaciones... Se detecta una condición variable de presencia o deficiencia de oxigeno o cualquier variación que demuestre a través de detector la presencia de gases."'
      },
      {
        q: '¿Qué tipo de rescate consiste en que la propia persona evacue el espacio confinado sin ayuda de nadie al primer indicio de un problema?',
        options: ['Rescate con ingreso', 'Rescate sin ingreso al espacio confinado', 'Autorrescate', 'Rescate asistido mecánicamente', 'Rescate hombre a hombre'],
        correct: 2,
        explanation: 'El procedimiento indica: "El auto rescate: Cuando la persona o personas que estén adentro evacuan el espacio sin la ayuda de nadie al primer indicio de que hay un problema."'
      },
      {
        q: 'En el "rescate sin ingreso al espacio confinado", ¿qué equipamiento necesita la persona encargada del rescate?',
        options: ['Un bote salvavidas', 'Un sistema de recuperación que conste de sistemas de anclajes (brazo pescante, trípode o poste elevador), arnés corporal y dispositivos de conexión', 'Únicamente un extintor', 'Un sistema de ventilación portátil solamente', 'Solo una radio de comunicación'],
        correct: 1,
        explanation: 'El procedimiento indica: "La persona que se encargue de realizar el rescate necesitará un sistema de recuperación que conste de sistemas de anclajes tales como un brazo pescante, trípode o poste elevador, arnés corporal, y dispositivos de conexión."'
      },
      {
        q: '¿Cuándo es viable realizar un "rescate con ingreso al espacio confinado"?',
        options: ['Siempre, como primera opción', 'Solo cuando ninguna de las opciones de autorrescate o rescate sin ingreso es posible', 'Únicamente si lo autoriza el cliente', 'Cuando el vigía esté ausente', 'Solo los fines de semana'],
        correct: 1,
        explanation: 'El procedimiento indica: "Esta opción es viable cuando ninguna de las dos anteriores es posible. En este caso los miembros del equipo de rescate deben de contar con la debida formación sobre trabajos de rescate en espacios confinados y, al menos, una persona con certificación en RCP y primeros auxilios."'
      },
      {
        q: '¿Qué categoría de espacio confinado presenta una situación inmediatamente peligrosa para la vida o la salud (deficiencia de oxígeno, atmósfera combustible o sustancias tóxicas)?',
        options: ['Clase A', 'Clase B', 'Clase C', 'Clase D', 'No se clasifican por clases'],
        correct: 0,
        explanation: 'El procedimiento indica: "Clase A. La situación que presenta un espacio de esta categoría es inmediatamente peligrosa para la vida o la salud. Estos incluyen, pero no se limitan a la deficiencia de oxígeno, atmósfera combustible o explosiva y/o concentración de sustancias tóxicas."'
      },
      {
        q: 'En un espacio confinado Clase A, ¿qué se requiere para el ingreso según el procedimiento?',
        options: ['Ingreso de más de una persona equipada con sistema autónomo de respiración, manteniendo comunicación permanente y personal de guardia en el exterior además del vigía', 'Ingreso libre sin equipo especial', 'Solo barbijo quirúrgico', 'Ingreso de una sola persona sin acompañamiento', 'Ninguna medida adicional al procedimiento normal'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se requiere el ingreso de más de una persona equipada con sistema de autónomo de respiración. Mantener sistema de comunicación permanente. Personal de guardia permanente en el exterior además el vigía."'
      },
      {
        q: 'Si los datos arrojados por el detector de gases no son confiables, ¿qué indica el procedimiento que se debe hacer?',
        options: ['Bajar de todas formas con precaución', 'No bajar', 'Bajar solo si el supervisor lo autoriza verbalmente', 'Utilizar otro instrumento sin certificación', 'Ingresar sin equipo de respiración autónoma'],
        correct: 1,
        explanation: 'El procedimiento indica: "SI LOS DATOS NO SON CONFIABLES NO BAJAR."'
      },
      {
        q: '¿Qué debe hacer la persona que se encuentra en el interior del espacio confinado ante la presencia inesperada de gases?',
        options: ['Permanecer inmóvil hasta recibir instrucciones', 'Abandonar el espacio', 'Colocarse una máscara y continuar la tarea', 'Esperar a que el vigía ingrese a asistirlo', 'Subir el volumen de la radio y avisar'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de presencia inesperada de gases en el interior del espacio confinado: La persona que se encuentre en el interior abandonará el espacio."'
      },
      {
        q: '¿Cuánto debe sobrepasar la escalera, en su extremo superior, del punto de apoyo para el ingreso y salida del espacio confinado?',
        options: ['0,5 metro', 'Mínimo 1 metro', '2 metros', '3 metros', 'No se especifica'],
        correct: 1,
        explanation: 'El procedimiento indica: "El ingreso y salida a dicho lugar de trabajo se realizará a través de escaleras, que deberán sobrepasar del punto de apoyo en su extremo superior mínimo 1 metro, anclada a un punto fijo a fin de evitar deslizamiento y posterior caída."'
      },
      {
        q: '¿Qué EPP es obligatorio durante la ejecución de las tareas en espacios confinados según el procedimiento?',
        options: ['Solo guantes y botas', 'Mameluco, calzado de seguridad, casco, gafas, guantes apropiados para la tarea y arnés con punto de amarre trasero y delantero', 'Traje de buceo completo', 'Ropa de trabajo habitual sin elementos adicionales', 'Chaleco salvavidas únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Será obligatorio el uso de elementos de protección personal durante la ejecución de las tareas: mameluco, calzado de seguridad, casco, gafas, guantes apropiados para la tarea y arnés con punto de amarre trasero y delantero."'
      },
      {
        q: '¿Quién debe realizar las lecturas de los instrumentos de medición de la atmósfera interna del espacio confinado?',
        options: ['Cualquier operario disponible en el momento', 'Una persona capacitada en el uso de estos equipos, que haya realizado curso de analista de gases', 'El cliente o comitente', 'El Socio Gerente exclusivamente', 'El personal de maestranza'],
        correct: 1,
        explanation: 'El procedimiento indica: "Quien realice las lecturas de estos instrumentos deberá ser una persona, capacitada en el uso de estos equipos, haber realizado curso de analista de gases."'
      },
      {
        q: '¿Qué debe verificarse antes de permitir el ingreso del rescatista a un espacio confinado durante un rescate con ingreso?',
        options: ['Que el cliente esté presente', 'Las condiciones del lugar mediante la medición de gas correspondiente; si los parámetros son normales se permite el ingreso', 'Que haya luz solar directa', 'Que el espacio esté completamente seco', 'Que no haya herramientas dentro'],
        correct: 1,
        explanation: 'El procedimiento indica: "Previo al ingreso siempre se deberán verificar las condiciones del lugar, realizando la medición de gas correspondiente. Si los parámetros son los normales se permitirá el ingreso del rescatista, en caso contrario no se podrá ingresar hasta no contar con los medios adecuados que aseguren la protección del rescatista."'
      },
      {
        q: '¿Qué competencia específica debe tener, al menos, uno de los miembros del equipo en un rescate con ingreso al espacio confinado?',
        options: ['Licencia de conducir profesional', 'Certificación en RCP y primeros auxilios', 'Título de ingeniero', 'Curso de buceo avanzado', 'Certificación en manejo de grúas'],
        correct: 1,
        explanation: 'El procedimiento indica: "En este caso los miembros del equipo de rescate deben de contar con la debida formación sobre trabajos de rescate en espacios confinados y, al menos, una persona con certificación en RCP y primeros auxilios."'
      },
    ]
  },
  {
    id: 'gen043',
    name: 'OPS-PO-GEN Nº 043 - Ensayo a Interruptores Diferenciales',
    color: '#8cbf56',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento de Ensayo a Interruptores Diferenciales?',
        options: ['Reemplazar los tableros eléctricos antiguos', 'Establecer condiciones para realizar testeos de funcionamiento electromecánico de dispositivos diferenciales', 'Capacitar en instalación de tableros nuevos', 'Determinar el consumo energético de la obra', 'Certificar proveedores de material eléctrico'],
        correct: 1,
        explanation: 'El procedimiento indica: "Establecer condiciones para realizar testeos de funcionamientos electromecánico de dispositivos diferenciales."'
      },
      {
        q: '¿Cuál es la periodicidad establecida para el Ensayo Mecánico (activación del pulsador Test) del Interruptor Diferencial?',
        options: ['Semanal', 'Mensual', 'Trimestral', 'Semestral', 'Anual'],
        correct: 1,
        explanation: 'El procedimiento indica: "Ensayo Mecánico: Activación del pulsador Test para verificar el funcionamiento mecánico (sin necesidad de instrumentos)... Periodicidad de Prueba: Mensual."'
      },
      {
        q: '¿Cuál es la periodicidad establecida para el Ensayo de Fuga, que aplica corriente diferencial al dispositivo mediante un equipo?',
        options: ['Mensual', 'Trimestral', 'Semestral', 'Anual', 'Bianual'],
        correct: 3,
        explanation: 'El procedimiento indica: "Ensayo de Fuga: Se debe realizar mediante la utilización de un equipo que aplica corriente diferencial al D.I... Periodicidad de Prueba: Anual."'
      },
      {
        q: '¿Qué debe poseer todo el personal que realiza el ensayo a interruptores diferenciales?',
        options: ['Licencia de conducir', 'Capacitación sobre seguridad eléctrica', 'Certificado de buceo', 'Experiencia en soldadura', 'Curso de manejo defensivo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todo el personal que realiza esta tarea deberá poseer capacitación sobre seguridad eléctrica."'
      },
      {
        q: 'Antes del inicio de la tarea, ¿qué se debe verificar primero respecto del tablero eléctrico?',
        options: ['Que esté pintado correctamente', 'Presencia de cubre borneras (evita contactos directos), disposición de cable de P.A.T en puerta de tablero y ausencia de material ajeno en su interior', 'Que tenga wifi disponible cerca', 'La marca del fabricante del tablero', 'El color de los cables únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Antes del inicio de tarea se deberá evidenciar primero: Presencia de cubre borneras (evita contactos directos), disposición de cable de P.A.T en puerta de tablero eléctrico y presencia de cualquier material en interior de tablero eléctrico ajeno al mismo."'
      },
      {
        q: '¿Qué función cumplen los cubre borneras en el tablero eléctrico, según el procedimiento?',
        options: ['Mejorar la estética del tablero', 'Evitar contactos directos', 'Reducir el consumo eléctrico', 'Facilitar el cableado', 'Enfriar los componentes internos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Presencia de cubre borneras (evita contactos directos)."'
      },
      {
        q: '¿Qué debe disponer el personal antes de iniciar el ensayo, además de la capacitación en seguridad eléctrica?',
        options: ['Un seguro de vida adicional', 'Los E.P.P. necesarios', 'Un vehículo de respaldo', 'Un generador eléctrico portátil', 'Una segunda persona de la gerencia'],
        correct: 1,
        explanation: 'El procedimiento indica: "Disponer de los E.P.P. necesarios."'
      },
    ]
  },
  {
    id: 'gen045',
    name: 'OPS-PO-GEN Nº 045 - Mantenimiento Electromecanico de Equipos y Herramientas Electricas',
    color: '#84bf56',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento de mantenimiento electro mecánico de equipos y herramientas eléctricas?',
        options: ['Reducir los costos operativos de la empresa', 'Determinar las responsabilidades de mantener las herramientas y equipos eléctricos en condiciones operativas para evitar accidentes y mantener las operaciones en forma segura y eficiente', 'Establecer el cronograma de compras de herramientas nuevas', 'Capacitar al personal en electricidad básica', 'Definir el régimen de turnos de mantenimiento'],
        correct: 1,
        explanation: 'El procedimiento indica: "El propósito es determinar las responsabilidades de mantener las herramientas y equipos eléctricos en condiciones operativas en Obras y Bases de OPS SRL, preservando los recursos de manera adecuada para evitar accidentes y mantener las operaciones en forma segura y eficiente."'
      },
      {
        q: '¿Qué riesgos busca evitar la aptitud de operar de las herramientas y equipos eléctricos según el procedimiento?',
        options: ['Solo pérdidas económicas', 'Exposición a descargas eléctricas, aprisionamientos por partes rotantes, caídas y ser golpeados', 'Retrasos en la entrega de obra únicamente', 'Sanciones administrativas', 'Reclamos del cliente exclusivamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "lo que le da la confiabilidad a los operarios para realizar trabajos sin exposición a descargas eléctricas, aprisionamientos por partes rotantes, caídas y ser golpeados."'
      },
      {
        q: 'Si un equipo no se encuentra en condiciones para operar en forma segura, ¿qué se debe hacer según el procedimiento?',
        options: ['Continuar operando hasta el final del turno', 'Solicitar el mantenimiento y/o recambio, parando la actividad si es necesario hasta su reemplazo o reparación', 'Informar solo al finalizar la semana', 'Usar el equipo con mayor precaución sin detener la tarea', 'Reparar el equipo el mismo operario sin autorización'],
        correct: 1,
        explanation: 'El procedimiento indica: "si el equipo no se encuentra en condiciones para operar en forma segura se debe solicitar el mantenimiento y/o recambio parando la actividad si es necesario hasta su reemplazo o ejecución del mantenimiento o reparación de acuerdo a la Política de detención de tareas por condiciones inseguras."'
      },
      {
        q: '¿Qué deben verificar los check list respecto de la puesta a tierra de los equipos (generadores, tableros)?',
        options: ['Que el color del cable sea verde', 'Que posea la puesta a tierra y la continuidad eléctrica de descarga, con cables de sección adecuada, terminales, aislación sana, sin aplastamientos y adecuada fijación', 'Que el cable esté enrollado sin usarse', 'Que el cable tenga más de 50 metros de largo', 'Que esté conectado solo durante la noche'],
        correct: 1,
        explanation: 'El procedimiento indica: "Verificar que el equipo posea la puesta a tierra y la continuidad eléctrica de descarga para no poner en riesgo a las personas. Todos los cables de puesta tierra deben ser de la sección adecuada, provisto de terminales, la aislación sana, sin aplastamientos y adecuada fijación con tuercas y arandelas elásticas."'
      },
      {
        q: '¿Qué deben poseer el grupo electrógeno y la soldadora para advertir el riesgo eléctrico?',
        options: ['Un extintor adosado', 'Calcos de identificación de peligro equipo en tensión y una valla de distanciamiento seguro', 'Una bandera de la empresa', 'Un cartel de velocidad máxima', 'Luces de emergencia parpadeantes únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "El equipo grupo electrógeno/ soldadora deben poseer los calcos de identificación de peligro equipo en tensión. Verificar que siempre existe una valla de distanciamiento seguro."'
      },
      {
        q: '¿Con qué frecuencia deben realizarse los check list de las herramientas eléctricas para identificar rápidamente el peligro?',
        options: ['Diaria', 'Semanal', 'Quincenal', 'Mensual', 'Trimestral'],
        correct: 1,
        explanation: 'El procedimiento indica: "estas herramientas... los check list deben realizarse con frecuencia semanal, para identificar rápidamente el peligro."'
      },
      {
        q: 'Si se detecta cualquier anomalía eléctrica o mecánica en una herramienta eléctrica durante el check list, ¿qué debe hacerse?',
        options: ['Continuar usándola hasta terminar la tarea en curso', 'Sacarla de servicio y entregarla al pañol para recambio', 'Repararla el mismo operario con cinta aisladora', 'Guardarla para evaluarla al mes siguiente', 'Prestarla a otro frente de obra'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las herramientas eléctricas que por su uso o manipulación se detecten cualquier anomalía eléctrica o mecánica durante el check list deberán ser sacadas de servicio y entregadas al pañol para recambio."'
      },
      {
        q: '¿Qué está prohibido hacer respecto de las protecciones mecánicas de las partes rotantes de las herramientas eléctricas?',
        options: ['Usar protecciones originales de fábrica', 'Improvisar colocando protecciones inadecuadas, práctica que está penalizada en la compañía', 'Verificar que los anclajes de sujeción estén completos', 'Parar la actividad si faltan protecciones', 'Reemplazar la herramienta por una apta'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se debe improvisar colocando protecciones inadecuadas, en esta compañía está penalizado."'
      },
      {
        q: '¿Quién está autorizado para reemplazar los cables y tomacorrientes de las herramientas eléctricas?',
        options: ['Cualquier operario con un cable similar disponible', 'Solo personal competente, autorizado por el Jefe de depósito de base 2, con los provistos por depósito 2', 'El cliente del yacimiento', 'El personal de limpieza', 'No se requiere autorización'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los cables y tomas corrientes deben ser las provistas por deposito 2, con el equipo, nunca ser reemplazadas por uno parecido o por personal sin las competencias."'
      },
      {
        q: '¿Qué recomienda el procedimiento sobre las pruebas de las máquinas/equipos eléctricos durante el check list?',
        options: ['Realizarlas exponiéndose directamente al contacto eléctrico para verificar su funcionamiento', 'Realizarlas sin exponerse al contacto eléctrico directo', 'Hacerlas únicamente de noche', 'Omitirlas si el equipo parece estar en buen estado', 'Delegarlas siempre al cliente'],
        correct: 1,
        explanation: 'El procedimiento indica en las Recomendaciones de SSMA: "Deben realizarse las pruebas de las maquinas / equipos sin exponerse a el contacto eléctrico directo."'
      },
      {
        q: 'Antes de realizar las pruebas en los equipos, ¿qué se debe comprobar primero según las recomendaciones de SSMA?',
        options: ['El consumo de combustible', 'El funcionamiento de las protecciones eléctricas', 'La antigüedad del equipo', 'El color de la pintura', 'La marca del fabricante'],
        correct: 1,
        explanation: 'El procedimiento indica: "En todos los casos primero se comprobará el funcionamiento de las protecciones eléctricas antes de realizar las pruebas."'
      },
      {
        q: '¿Qué debe asegurar el THS respecto de las herramientas que se dan de baja?',
        options: ['Que se vendan como chatarra inmediatamente', 'Que no se vuelvan a utilizar, siendo claro en la comunicación con los responsables de pañol sobre la prohibición de su uso', 'Que se reparen sin importar el costo', 'Que se guarden como repuestos de emergencia', 'Que se presten a otras empresas'],
        correct: 1,
        explanation: 'El procedimiento indica: "El THS debe asegurar que las herramientas que se den de baja no se vuelvan a utilizar siendo claros en la comunicación con los responsables de pañol de la prohibición del uso las mismas."'
      },
      {
        q: '¿Con qué deben ser inspeccionados los generadores / motosoldadoras según las recomendaciones de SSMA?',
        options: ['Sin necesidad de puesta a tierra si están en interior', 'Con la puesta a tierra colocada e informándose en cada check list la medición obtenida', 'Únicamente en días soleados', 'Con el tanque de combustible vacío', 'Sin la presencia de personal de seguridad'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el caso de Generadores / moto soldadoras deben ser inspeccionadas con la puesta a tierra colocada e informándose en cada check list la medición obtenida."'
      },
    ]
  },
  {
    id: 'gen046',
    name: 'OPS-PO-GEN Nº 046 - Operacion Segura de Manipulador Telescopico',
    color: '#7cbf56',
    questions: [
      {
        q: '¿Qué porcentaje máximo de la carga del ábaco debe representar el peso de la carga a manipular, según la regla segura del procedimiento?',
        options: ['50%', '60%', '70%', '80%', '90%'],
        correct: 2,
        explanation: 'El procedimiento indica: "El peso de la carga a manipular siempre debe ser menor o igual al 70% de la carga máxima según el ábaco para la configuración definida."'
      },
      {
        q: 'Si al definir la capacidad de carga del equipo (ángulo de pluma, radio y altura) el valor cae en el límite de dos zonas, ¿qué se debe hacer?',
        options: ['Tomar siempre la mayor capacidad para optimizar el trabajo', 'Tomar siempre la menor capacidad como regla segura', 'Promediar ambas capacidades', 'Consultar al cliente antes de decidir', 'Ignorar el límite y continuar con la maniobra'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de caer en el límite de las capacidades de carga se debe tomar siempre la menor capacidad como regla segura."'
      },
      {
        q: '¿Qué condiciones personales deben cumplir los operadores del manipulador telescópico según el procedimiento?',
        options: ['Solo tener licencia de conducir', 'Poseer licencia de conductor válida, estar en buenas condiciones físicas y mentales, tener reflejos y tiempo de reacción normales, buena visión y percepción de profundidad y capacidad auditiva normal', 'Tener más de 5 años de antigüedad en la empresa', 'Ser ingeniero mecánico', 'No se especifican condiciones particulares'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los operadores de la maquina deben poseer una licencia de conductor válida y adecuada, estar en buenas condiciones físicas y mentales, tener reflejos y tiempo de reacción normales, tener una buena visión y percepción de la profundidad, y tener una capacidad auditiva normal."'
      },
      {
        q: '¿Qué está terminantemente prohibido que haga el operador respecto de reparaciones del equipo?',
        options: ['Ejecutar él mismo cualquier reparación o cambio de componentes en el equipo', 'Informar fallas al supervisor', 'Completar la cartilla de mantenimiento diario', 'Solicitar asistencia de mantenimiento idóneo', 'Detener la unidad si observa una falla'],
        correct: 0,
        explanation: 'El procedimiento indica: "Queda terminantemente prohibido, que el operador ejecute el mismo cualquier reparación, o cambio de componentes en el equipo."'
      },
      {
        q: '¿Qué está prohibido respecto a los contrapesos y accesorios del equipo?',
        options: ['Queda prohibido añadir contrapesos o el uso de accesorios no homologados y no autorizados', 'Está permitido añadir contrapesos siempre que estén soldados', 'Es obligatorio cambiar de accesorio cada semana', 'Se permite usar accesorios de otra marca si son similares', 'No hay restricciones sobre accesorios'],
        correct: 0,
        explanation: 'El procedimiento indica: "Queda prohibido añadir contrapesos. O el uso de accesorios no homologados y no autorizados."'
      },
      {
        q: '¿Qué se requiere para poder elevar personas con un manipulador telescópico?',
        options: ['Está absolutamente prohibido en cualquier circunstancia', 'Si está autorizado, debe usarse barquilla homologada por el fabricante y la tabla de carga correspondiente a la máquina y el accesorio', 'Basta con atar a la persona con una soga a la horquilla', 'Se permite libremente sin ningún accesorio especial', 'Solo se permite si la persona pesa menos de 50 kg'],
        correct: 1,
        explanation: 'El procedimiento indica: "Está prohibido elevar personas con un manipulador telescópico, si está autorizado debe usar barquilla homologada por el fabricante y además utilizar la tabla de carga correspondiente a la maquina y el accesorio."'
      },
      {
        q: '¿Qué uso de EPP se menciona como necesario por la exposición prolongada a niveles acústicos elevados en la conducción?',
        options: ['Protección respiratoria', 'Protecciones auditivas', 'Guantes dieléctricos', 'Casco con visera', 'Botas de goma'],
        correct: 1,
        explanation: 'El procedimiento indica: "La exposición prolongada a niveles acústicos elevados puede provocar trastornos auditivos, debe utilizar protecciones auditivas."'
      },
      {
        q: 'Al subir o bajar del puesto de conducción, ¿qué regla de sujeción debe respetar el operador?',
        options: ['La regla de un punto de apoyo', 'La regla de los tres puntos de sujeción, sin saltar para bajarse', 'No hay ninguna regla específica', 'La regla de los dos puntos, usando solo las manos', 'Debe deslizarse apoyado en el capot'],
        correct: 1,
        explanation: 'El procedimiento indica: "Ponerse siempre de frente al equipo para subir y bajar del puesto de conducción, emplear las empuñaduras previstas para ello, respetar la regla de los tres puntos de sujeción, no salte para bajarse."'
      },
      {
        q: '¿Qué está terminantemente prohibido transportar en el manipulador telescópico?',
        options: ['Cargas paletizadas', 'Pasajeros', 'Herramientas livianas', 'Accesorios homologados', 'Material de señalización'],
        correct: 1,
        explanation: 'El procedimiento indica: "Queda terminantemente prohibido, transportar pasajeros."'
      },
      {
        q: 'En los ascensos/descensos de pendientes, ¿cómo debe ir orientada la horquilla cuando el equipo se desplaza SIN carga?',
        options: ['Siempre hacia arriba', 'Siempre hacia abajo', 'En posición horizontal', 'No importa la orientación', 'Retraída completamente al chasis'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los ascensos /descensos de pendientes en caso de desplazamiento sin carga: la horquilla o accesorios siempre hacia abajo; desplazamiento con carga: la horquilla o accesorio siempre hacia arriba."'
      },
      {
        q: 'En caso de fuertes vientos, ¿qué se debe hacer respecto de las manipulaciones de carga?',
        options: ['Continuar con precaución adicional', 'No se deben efectuar manipulaciones, ya que podrían poner en peligro la estabilidad del equipo y de la carga', 'Reducir la altura de elevación únicamente', 'Usar únicamente accesorios livianos', 'Esperar solo si el viento supera 80 km/h'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de fuertes vientos no se deben efectuar manipulaciones, podrían poner en peligro la estabilidad del manipulador telescópico y de su carga."'
      },
      {
        q: 'Al recoger carga apoyada en el piso, ¿cuál es la velocidad máxima del viento permitida según el procedimiento?',
        options: ['20 km/h', '28 km/h', '36 km/h', '45 km/h', '60 km/h'],
        correct: 2,
        explanation: 'El procedimiento indica: "Asegúrese de que la velocidad del viento no sobrepase los 36 km/h."'
      },
      {
        q: 'En caso de vuelco del manipulador telescópico, ¿qué debe hacer el operador?',
        options: ['Salir de inmediato de la cabina saltando', 'No intentar salir de la cabina durante el incidente; la mejor protección es quedarse atado en la cabina hasta que llegue el personal de emergencia', 'Abrir la puerta y correr lo más lejos posible', 'Desconectar la batería antes de hacer cualquier otra cosa', 'Pedir ayuda por teléfono antes de asegurarse'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de vuelco, no intentar salir de la cabina durante el incidente, la mejor protección es quedarse atado en la cabina hasta que llegue el personal de emergencia."'
      },
      {
        q: '¿Cuál es la posición de transporte correcta de las horquillas o el accesorio durante los desplazamientos del equipo?',
        options: ['A 1 metro del suelo con el brazo extendido', 'A 300 mm del suelo con el brazo retraído y las horquillas inclinadas hacia atrás', 'Al ras del suelo con el brazo extendido completamente', 'En cualquier posición siempre que la carga esté asegurada', 'Elevadas al máximo para mejor visibilidad'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los desplazamientos del equipo. Siempre deben realizarse con las horquillas o el accesorio, en posiciones de transporte, es decir a 300 mm del suelo con el brazo retraído y las horquillas inclinadas hacia atrás."'
      },
      {
        q: '¿Qué distancia mínima de seguridad debe mantenerse entre el equipo (o la carga) y líneas eléctricas de hasta 50 KV?',
        options: ['1 metro', '2 metros', '3 metros', '5 metros', '10 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "Para líneas hasta 50 KV, la distancia entre éstas y cualquier parte del equipo o la carga no deberá ser menor de 3 metros."'
      },
      {
        q: 'Para líneas eléctricas de más de 50 KV, ¿cómo se calcula la distancia mínima de seguridad adicional?',
        options: ['3 metros fijos sin adicionales', '3 metros más 1 cm por cada KV adicional', '5 metros más 1 metro por cada 10 KV', '10 metros fijos independientemente del voltaje', '1 metro por cada 100 KV'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para líneas de más de 50 KV, la distancia mínima debe ser de 3 metros más 1 cm. por cada KV adicional."'
      },
      {
        q: '¿Por qué está prohibido utilizar accesorios no aprobados/no homologados en el manipulador telescópico?',
        options: ['Porque son más caros', 'Porque no es posible asegurar la capacidad de carga ni el encastre seguro, y el equipo puede volcarse con poco o nada de advertencia provocando lesiones graves o la muerte', 'Porque requieren mantenimiento diferente', 'Porque tienen un color distinto reglamentario', 'Porque no vienen con garantía del proveedor'],
        correct: 1,
        explanation: 'El procedimiento indica: "No es posible asegurar la capacidad de carga para los accesorios hechos en casa, alterados o no aprobados... Un manipulador telescópico sobre extendido o sobrecargado puede volcarse con poco o nada de advertencia, y provocar lesiones graves o la muerte al operador o aquéllos que trabajan en la zona circundante... No es posible asegurar el encastre seguro."'
      },
      {
        q: 'Si el señalero debe retirarse momentáneamente de su posición durante una maniobra, ¿qué debe hacer el equipo?',
        options: ['Continuar la maniobra a menor velocidad', 'Detener las operaciones hasta que el señalero retorne', 'Esperar solo 30 segundos y continuar', 'Reemplazarlo con cualquier persona cercana sin entrenamiento', 'Finalizar la tarea sin el señalero'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si por alguna circunstancia el señalero debe retirarse el equipo debe detener las operaciones hasta que retorne el señalero."'
      },
      {
        q: '¿Qué indica el procedimiento que se debe hacer ante un indicador en rojo en el tablero del manipulador telescópico?',
        options: ['Continuar con la actividad prestando atención', 'Bajar la carga y parar la unidad', 'Reiniciar el motor inmediatamente', 'Informar al finalizar el turno', 'Aumentar la velocidad para llegar antes al destino'],
        correct: 1,
        explanation: 'El procedimiento indica: "El indicador rojo de cualquier indicador es falla, se debe bajar la carga y parar la unidad."'
      },
      {
        q: '¿Qué recomienda el procedimiento al apilar cargas en terrenos irregulares?',
        options: ['Apilar sin restricciones en cualquier tipo de terreno', 'No apilar nunca las cargas sobre un terreno accidentado o desnivelado porque corren el riesgo de caerse', 'Apilar solo durante el día', 'Usar siempre una sola horquilla para mayor rapidez', 'Permitido si se usa casco adicional'],
        correct: 1,
        explanation: 'El procedimiento indica: "No apile nunca las cargas sobre un terreno accidentado o desnivelado corren el riesgo de caerse."'
      },
    ]
  },
  {
    id: 'gen047',
    name: 'OPS-PO-GEN Nº 047 - Manejo Manual de Cargas',
    color: '#74bf56',
    questions: [
      {
        q: '¿Cuáles son las tres etapas que componen el manejo manual de cargas según el procedimiento?',
        options: ['Planificación, Ejecución y Cierre', 'Levantamiento, Transporte y Almacenamiento', 'Pesaje, Traslado y Entrega', 'Identificación, Izaje y Descarga', 'Preparación, Carga y Descarga'],
        correct: 1,
        explanation: 'El procedimiento indica: "El manejo manual de cargas está compuesto por tres etapas: Levantamiento, Transporte, Almacenamiento."'
      },
      {
        q: '¿Cuál es el peso máximo recomendado que debe manipular una sola persona al levantar una carga, según el procedimiento?',
        options: ['15 kg', '20 kg', '25 kg', '30 kg', '40 kg'],
        correct: 2,
        explanation: 'El procedimiento indica: "El peso de las cargas debe minimizarse y no sobrepasar los 25 kg)."'
      },
      {
        q: 'Si la maniobra de levantamiento se efectúa entre 2 personas, ¿hasta cuántos kg de carga se podrá manipular?',
        options: ['35 kg', '40 kg', '45 kg', '50 kg', '60 kg'],
        correct: 3,
        explanation: 'El procedimiento indica: "En el caso de que la maniobra se efectué por 2 personas podrá manipularse hasta 50 kg de carga."'
      },
      {
        q: 'Al planificar el levantamiento, si no hay indicaciones en el embalaje sobre el peso, ¿qué se recomienda hacer antes de levantar la carga completa?',
        options: ['Levantarla de golpe para ahorrar tiempo', 'Probar primero alzando un lado, ya que el tamaño no siempre da una idea exacta del peso real', 'Pedir a otra persona que la levante primero sin avisar', 'Calcular el peso solo de forma visual sin tocarla', 'Esperar la autorización del supervisor para cualquier prueba'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si no aparecen indicaciones en el embalaje, observar bien la carga, prestando especial atención a su forma y tamaño, posible peso, zonas de agarre, posibles puntos peligrosos, etc. Probar primero al alzar un lado, ya que no siempre el tamaño de la carga ofrece una idea exacta de su peso real."'
      },
      {
        q: '¿Qué está prohibido usar durante el manejo manual de cargas por el riesgo de atrapamiento?',
        options: ['Guantes adecuados para bordes filosos', 'Anillos ni pulseras que puedan generar un atrapamiento con la carga', 'Calzado de seguridad', 'Vestimenta de trabajo', 'Casco de protección'],
        correct: 1,
        explanation: 'El procedimiento indica: "No utilizar anillos, ni pulseras que puedan generar un atrapamiento con la carga."'
      },
      {
        q: '¿Qué se debe colocar por debajo de las piezas a manipular para evitar la exposición a la línea de fuego y posibles aprisionamientos?',
        options: ['Una lona impermeable', 'Un espaciador (tacos de madera / tablas / gomas espaciadoras)', 'Una manta térmica', 'Cinta de peligro', 'Un extintor portátil'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para evitar la exposición a la línea de fuego, se deberá colocar por debajo de las piezas a manipular un espaciador (tacos de madera / tablas / gomas espaciadoras) que evite posibles aprisionamientos con lo materiales que se están manipulando."'
      },
      {
        q: 'Durante el levantamiento correcto de una carga, ¿cómo se debe sujetar la carga con las manos?',
        options: ['Con las yemas de los dedos para mayor precisión', 'Firmemente con las palmas de las manos, no con las yemas de los dedos', 'Con una sola mano para liberar la otra', 'Usando únicamente los dedos índice y pulgar', 'Sin contacto directo, usando una tela como intermediario'],
        correct: 1,
        explanation: 'El procedimiento indica: "Sujetar la carga firmemente con las palmas de las manos, no utilizar las yemas de los dedos."'
      },
      {
        q: '¿Qué parte del cuerpo debe realizar la fuerza principal al levantar una carga, según la técnica correcta?',
        options: ['La espalda', 'Las piernas, manteniendo la espalda recta', 'Los brazos exclusivamente', 'El cuello', 'La cintura con un giro brusco'],
        correct: 1,
        explanation: 'El procedimiento indica: "Levantarse lentamente utilizando las piernas, manteniendo la espalda recta." y "Los brazos deben permanecer extendidos y pegados al cuerpo, realizando la fuerza para levantar la carga sólo con las piernas."'
      },
      {
        q: 'Durante el transporte, ¿hasta qué altura máxima no debe sobrepasar la carga, para no impedir una buena visibilidad?',
        options: ['La altura de la cintura', 'La altura de los hombros', 'La altura de la cabeza', 'La altura de las rodillas', 'No hay límite de altura mientras se use casco'],
        correct: 1,
        explanation: 'El procedimiento indica: "La carga nunca debe sobrepasar la altura de los hombros porque impediría una buena visibilidad."'
      },
      {
        q: 'Al transportar una carga y necesitar cambiar de dirección, ¿qué se recomienda hacer en lugar de girar la cintura bruscamente?',
        options: ['Girar rápidamente para ahorrar tiempo', 'Rotar con todo el cuerpo completo, moviendo los pies, sin girar bruscamente al nivel de la cintura', 'Detenerse y dejar caer la carga', 'Pedir a otra persona que gire por uno', 'Inclinar la carga hacia el lado contrario'],
        correct: 1,
        explanation: 'El procedimiento indica: "Procurar no efectuar nunca giros, es preferible mover los pies para colocarse en la posición adecuada. Rotar con todo el cuerpo completo, NO girar bruscamente al nivel de la cintura."'
      },
      {
        q: '¿Qué advierte el procedimiento sobre el uso indebido de la faja lumbar?',
        options: ['Que siempre se debe usar durante cualquier levantamiento', 'Que es perjudicial porque genera exceso de confianza y debilita los músculos paravertebrales, aumentando el riesgo de lesionarse', 'Que reemplaza la necesidad de doblar las rodillas', 'Que debe usarse únicamente por la noche', 'Que elimina completamente el riesgo de lumbalgia'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los músculos de la espalda no son para hacer fuerza y el uso indebido de la faja lumbar es perjudicial para ellos debido a que genera exceso de confianza y debilita los músculos paravertebrales, aumentando así el riesgo de lesionarse."'
      },
      {
        q: '¿Cómo se debe levantar y mover inicialmente un cilindro o un tambor, según el procedimiento?',
        options: ['Arrastrándolo por el suelo de costado', 'Levantándolo de una punta y luego moviéndolo rodando, con la espalda recta y las piernas separadas', 'Empujándolo con el pie', 'Levantándolo completamente del suelo siempre con ambas manos', 'Girándolo sobre su eje vertical de un solo impulso'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando se levanta un cilindro o un tambor este se debe levantar de una punta, luego moverlo rodando (siempre con la espalda recta y las piernas separadas)."'
      },
      {
        q: '¿Qué recomienda el procedimiento al bajar y subir usando una pala?',
        options: ['Girar el cuerpo en lugar de mover los pies', 'Mover los pies y no tanto girar o doblar el cuerpo, bajando y subiendo en forma recta doblando las rodillas', 'Usar solo la fuerza de los brazos', 'Mantener las piernas rígidas sin doblar rodillas', 'Inclinar la espalda para mayor alcance'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando se usa una pala, deben moverse los pies y no tanto girar o doblar el cuerpo. Al bajar y subir hacerlo en forma recta doblando las rodillas."'
      },
      {
        q: '¿Qué se debe hacer al depositar una carga pesada en un banco de trabajo, para evitar la exposición de las manos?',
        options: ['Soltar la carga rápidamente desde cierta altura', 'Colocar algún dispositivo que genere que la carga quede más elevada, dejando un espacio para retirar las manos', 'Depositarla directamente sobre las manos para amortiguar el golpe', 'Pedir a otra persona que la reciba sin coordinación previa', 'No es necesario tomar ninguna precaución adicional'],
        correct: 1,
        explanation: 'El procedimiento indica: "Verificar previo al levantamiento manual, donde se debe posicionar la carga, si es un lugar plano como banco de trabajo colocar algún dispositivo que genere que la carga quede más elevada, dejando de esta forma un espacio para retirar las manos."'
      },
      {
        q: 'Al efectuar una maniobra de depósito de carga entre dos personas, ¿qué se debe evitar?',
        options: ['Usar guantes de protección', 'Introducir la mano en la línea de fuego, posicionando el cuerpo para evitar atrapamientos/aprisionamientos', 'Comunicarse entre los dos operarios', 'Verificar el lugar de destino de la carga', 'Usar calzado de seguridad'],
        correct: 1,
        explanation: 'El procedimiento indica: "Efectuar la maniobra entre dos personas sin introducir la mano en la línea de fuego posicionando el cuerpo para evitar atrapamientos/aprisionamientos."'
      },
      {
        q: 'Según la tabla de valores límites recomendados, cuando el levantamiento se realiza a la altura de la cabeza en situación horizontal cercana al cuerpo (30 cm), ¿cuál es el peso límite recomendado?',
        options: ['7 Kg', '9 Kg', '14 Kg', '16 Kg', '25 Kg'],
        correct: 3,
        explanation: 'El procedimiento muestra en la tabla de valores límites recomendados que, a "Altura de la cabeza" y 30 cm de situación horizontal, el límite es de "16 Kg."'
      },
    ]
  },
  {
    id: 'gen048',
    name: 'OPS-PO-GEN Nº 048 - Plan de Fatiga',
    color: '#6bbf56',
    questions: [
      {
        q: '¿Cuál es el objetivo del Plan de Fatiga?',
        options: ['Reducir el consumo de combustible de la flota', 'Establecer los requisitos para gestionar el riesgo de fatiga y somnolencia en los conductores, asegurando condiciones psicofísicas adecuadas antes y durante la conducción', 'Definir el cronograma de mantenimiento de los vehículos', 'Capacitar a los choferes en manejo defensivo únicamente', 'Establecer las rutas más cortas entre bases'],
        correct: 1,
        explanation: 'El procedimiento indica: "Establecer los requisitos para gestionar el riesgo de fatiga y somnolencia en los conductores, asegurando que se encuentren en condiciones Psicofísicas adecuadas para la conducción, antes y durante la conducción a los fines de prevenir accidentes de tránsito."'
      },
      {
        q: '¿Cuántas horas continuas de turno de trabajo pueden autorizar y aprobar los Gerentes de Proyectos, como máximo, sin extensión?',
        options: ['8 horas', '10 horas', '12 horas', '14 horas', '16 horas'],
        correct: 2,
        explanation: 'El procedimiento indica: "Verificar y aprobar la planificación de turnos de trabajo, garantizando que no excedan las 12 horas continúas establecidas."'
      },
      {
        q: '¿Cuántas horas adicionales como máximo puede autorizar el Gerente de Proyectos en una extensión de jornada excepcional?',
        options: ['2 horas', '3 horas', '4 horas', '6 horas', '8 horas'],
        correct: 2,
        explanation: 'El procedimiento indica: "Autorizar extensiones de jornada únicamente en casos excepcionales, asegurando que no superen las 4 horas adicionales y evaluando previamente el riesgo de fatiga asociado."'
      },
      {
        q: '¿Qué debe hacer el conductor ante la aparición de signos de fatiga o somnolencia durante la conducción?',
        options: ['Aumentar la velocidad para llegar antes y descansar', 'Detener la conducción de forma inmediata y en un lugar seguro, sin requerir autorización previa', 'Esperar a llegar al próximo punto de la hoja de ruta', 'Abrir la ventanilla y continuar manejando', 'Pedir a un acompañante que tome el volante sin detenerse'],
        correct: 1,
        explanation: 'El procedimiento indica que el conductor debe: "Detener la conducción de forma inmediata y en un lugar seguro, ante la aparición de signos de fatiga o somnolencia, sin requerir autorización previa."'
      },
      {
        q: '¿Qué franja horaria se identifica como de mayor riesgo por conducción nocturna, en la cual el cuerpo "se apaga" naturalmente?',
        options: ['Entre las 22:00 y 00:00 hs', 'Entre las 00:00 y 02:00 hs', 'Entre las 03:00 y 06:00 hs', 'Entre las 06:00 y 08:00 hs', 'Entre las 10:00 y 12:00 hs'],
        correct: 2,
        explanation: 'El procedimiento indica: "Entre: 03:00 – 06:00 el cuerpo “se apaga” naturalmente - riesgo altísimo, aunque el conductor esté descansado" y en la sección 5.5: "Entre las 03:00 hs y 06:00 hs (conducción nocturna)."'
      },
      {
        q: 'Además de la madrugada, ¿qué otra ventana horaria de mayor riesgo identifica el procedimiento?',
        options: ['Entre las 08:00 y 10:00 hs', 'Entre las 10:00 y 12:00 hs', 'Entre las 14:00 hs y 16:00 hs (post almuerzo)', 'Entre las 18:00 y 20:00 hs', 'Entre las 20:00 y 22:00 hs'],
        correct: 2,
        explanation: 'El procedimiento indica: "Entre las 14:00 hs y 16:00 hs (post almuerzo)."'
      },
      {
        q: '¿Cuántas horas de sueño mínimas se requieren como descanso adecuado previo a la conducción?',
        options: ['4 a 5 horas', '5 a 6 horas', '6 a 7 horas', '7 a 8 horas', '9 a 10 horas'],
        correct: 3,
        explanation: 'El procedimiento indica: "Garantizar un descanso adecuado previo, con un mínimo de 7 a 8 horas de sueño."'
      },
      {
        q: '¿Cada cuánto tiempo de conducción continua se deben realizar pausas obligatorias?',
        options: ['Cada 1 hora', 'Cada 1,30 horas', 'Cada 2 horas', 'Cada 2,30 horas', 'Cada 4 horas'],
        correct: 3,
        explanation: 'El procedimiento indica: "Realizar pausas obligatorias cada 2,30 horas de conducción continua, con una duración mínima de 10 a 15 minutos."'
      },
      {
        q: '¿Cuál es la duración mínima de las pausas obligatorias durante la conducción?',
        options: ['5 minutos', '10 a 15 minutos', '20 a 25 minutos', '30 minutos', '1 hora'],
        correct: 1,
        explanation: 'El procedimiento indica: "con una duración mínima de 10 a 15 minutos."'
      },
      {
        q: '¿Qué está prohibido durante la conducción, según el procedimiento, respecto de dispositivos no esenciales?',
        options: ['Usar el sistema de alerta de somnolencia', 'Su manipulación', 'Consultar la hoja de ruta', 'Mantener comunicación con logística', 'Escuchar la radio'],
        correct: 1,
        explanation: 'El procedimiento indica: "Queda prohibido durante la conducción, incluyendo la manipulación de dispositivos o sistemas no esenciales."'
      },
      {
        q: '¿Qué debe hacer el conductor si no contó con un sueño reparador y presenta síntomas de fatiga?',
        options: ['Conducir con precaución adicional', 'Informar a su superior inmediato, quedando prohibido conducir en dichas condiciones', 'Tomar un café y continuar normalmente', 'Esperar a sentir sueño real antes de reportarlo', 'Pedir que otro compañero lo acompañe sin informar a nadie más'],
        correct: 1,
        explanation: 'El procedimiento indica: "Informar a su superior inmediato en caso de no haber tenido un sueño reparador y presentar algunos de los síntomas de fatiga quedando prohibido conducir en dichas condiciones."'
      },
      {
        q: '¿Cuál es el límite máximo de horas de conducción diarias establecido en el procedimiento?',
        options: ['6 horas diarias', '8 horas diarias', '10 horas diarias', '12 horas diarias', '14 horas diarias'],
        correct: 1,
        explanation: 'El procedimiento indica: "El control principal se realizará sobre las horas de conducción, las cuales no deberán superar 8 horas diarias ni 48 horas semanales."'
      },
      {
        q: '¿Cuál es el límite máximo de horas de conducción semanales establecido en el procedimiento?',
        options: ['24 horas semanales', '36 horas semanales', '40 horas semanales', '48 horas semanales', '60 horas semanales'],
        correct: 3,
        explanation: 'El procedimiento indica: "las cuales no deberán superar 8 horas diarias ni 48 horas semanales."'
      },
      {
        q: '¿Cuál es el límite semanal de kilómetros recorridos establecido para vehículos destinados al transporte de personal?',
        options: ['1.250 km semanales', '3.000 km semanales', '5.000 km semanales', '10.000 km semanales', '20.000 km semanales'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para el transporte de personal, se establece un máximo de 3.000 km semanales y 12.000 km mensuales."'
      },
      {
        q: 'Si un conductor de vehículo liviano supera los 5.000 kilómetros recorridos, ¿qué se debe evaluar y aplicar?',
        options: ['Ninguna medida especial, es un límite solo informativo', 'Evaluar su condición y aplicar medidas para reducir la fatiga, como redistribución de tareas, segundo conductor o retiro del vehículo a parque cerrado', 'Aumentar su velocidad permitida', 'Suspenderlo definitivamente de la empresa', 'Cambiarle el vehículo únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el caso de los conductores de vehículos livianos superen los 5.000 kilómetros se deberá evaluar su condición y aplicar medidas para reducir la fatiga, tales como redistribución de tareas, asignación de un segundo conductor o retiro del vehículo a parque cerrado."'
      },
      {
        q: '¿Qué está terminantemente prohibido al utilizar un vehículo de la compañía según el procedimiento?',
        options: ['Usar el sistema de seguimiento satelital', 'No identificarse cuando se utiliza un vehículo', 'Realizar pausas activas', 'Informar incidentes durante la conducción', 'Inspeccionar el vehículo antes de su uso'],
        correct: 1,
        explanation: 'El procedimiento indica: "QUEDA PROHIBIDO no identificarse cuando se utiliza un vehículo."'
      },
      {
        q: 'Si la conducción se extiende más allá de las 21:00 hs, ¿qué debe hacer el conductor?',
        options: ['No es necesario informar a nadie', 'Informar de manera inmediata a los responsables de los departamentos de Logística, SSA y Seguridad vial, sin excepción', 'Avisar únicamente al día siguiente', 'Detener el vehículo y esperar hasta las 6 am', 'Comunicarlo solo si hay un incidente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando la conducción se extienda más allá 21:00hs, el conductor deberá informar a los de manera inmediata responsables de los dptos. de Logística, SSA, Seguridad vial, sin excepción."'
      },
      {
        q: '¿Qué debe realizarse si se extiende el horario de conducción más allá de las 00:40 hs?',
        options: ['Nada adicional a lo ya informado a las 21:00 hs', 'Realizar gerenciamiento de viaje', 'Detener el vehículo definitivamente sin reanudar el viaje', 'Cambiar de conductor obligatoriamente sin excepciones', 'Suspender el contrato del conductor'],
        correct: 1,
        explanation: 'El procedimiento indica: "Así mismo en caso de extender el horario mayor a 0.40 hs. realizar gerenciamiento de viaje."'
      },
    ]
  },
  {
    id: 'gen050',
    name: 'OPS-PO-GEN Nº 050 - Lider de Cuadrilla',
    color: '#63bf56',
    questions: [
      {
        q: '¿Cuál es el objetivo del procedimiento Líder de Cuadrilla?',
        options: ['Definir el organigrama gerencial de la obra', 'Conducir y acompañar a los integrantes de la cuadrilla, orientándolos y motivándolos a alcanzar los objetivos propuestos en Seguridad, Salud y Ambiente', 'Establecer el régimen salarial del personal', 'Certificar maquinaria pesada', 'Definir el cronograma de obra'],
        correct: 1,
        explanation: 'El procedimiento indica: "Conducir y acompañar a los integrantes de la cuadrilla, orientándolos y motivándolos a alcanzar los objetivos propuestos en Seguridad, Salud y Ambiente, alineados con la disciplina operativa."'
      },
      {
        q: '¿Qué antigüedad mínima en su puesto de trabajo debe tener el operario para poder ser seleccionado como líder de cuadrilla?',
        options: ['1 mes', '3 meses', '6 meses', '1 año', '2 años'],
        correct: 2,
        explanation: 'El procedimiento indica: "Tener una antigüedad mayor a 6 meses en su puesto de trabajo."'
      },
      {
        q: '¿Puede designarse a una persona NEO (nuevo empleado operativo) como líder de cuadrilla?',
        options: ['Sí, siempre que apruebe el examen', 'No, el procedimiento indica expresamente que no podrá designarse como líder de cuadrilla a una persona NEO', 'Sí, si tiene más de 3 meses de antigüedad', 'Solo si lo autoriza el cliente', 'Sí, sin ninguna restricción'],
        correct: 1,
        explanation: 'El procedimiento indica: "No podrá designarse como líder de cuadrilla a una persona NEO."'
      },
      {
        q: '¿Con qué elemento se debe identificar al líder de cuadrilla en el frente de trabajo?',
        options: ['Un chaleco de color distinto', 'Un Sticker colocado en el casco', 'Una credencial colgante', 'Un brazalete rojo', 'Un megáfono'],
        correct: 1,
        explanation: 'El procedimiento indica: "Estar identificados en el frente de trabajo mediante un Sticker en el casco."'
      },
      {
        q: '¿Qué debe hacer el líder de cuadrilla antes de comenzar la actividad, en conjunto con el personal de SSA, respecto de una posible emergencia?',
        options: ['Solicitar el listado de asistencia del día', 'Identificar las vías de escape para llegar al punto de reunión más próximo y comentarlas con el equipo en la charla de 5 minutos', 'Revisar el estado del tiempo únicamente', 'Verificar el stock de combustible', 'Solicitar la autorización del cliente para cada tarea'],
        correct: 1,
        explanation: 'El procedimiento indica: "Identificar con el personal de SSA antes de comenzar la actividad las vías de escape para llegar al punto de reunión más próximo y comentarlas con el equipo de trabajo en la charla de 5 minutos."'
      },
      {
        q: 'Si se suma una nueva persona a la actividad durante la jornada, ¿qué debe verificar el líder de cuadrilla antes de que esta comience a trabajar?',
        options: ['Que tenga EPP de su talle', 'Que en el ATS se incorpore al nuevo integrante antes de que este comience a trabajar', 'Que firme un contrato de confidencialidad', 'Que tenga transporte propio', 'Que conozca al resto del equipo socialmente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando se sume una persona a la actividad, el líder de cuadrilla deberá revisar que en el ATS se incorpore al mismo el nuevo integrante antes de que este comience a trabajar."'
      },
      {
        q: '¿Qué debe fomentar el líder de cuadrilla cuando sea necesario, según sus responsabilidades?',
        options: ['La competencia entre compañeros', 'La aplicación de la política de suspensión de tareas', 'La reducción de pausas de descanso', 'El trabajo sin permisos de trabajo para agilizar la obra', 'La comunicación exclusivamente por escrito'],
        correct: 1,
        explanation: 'El procedimiento indica: "Fomentar la aplicación de la política de suspensión de tareas cuando sea necesario."'
      },
      {
        q: '¿Qué conocimientos debe evidenciar el operario a seleccionar como líder de cuadrilla, además de los documentales?',
        options: ['Conocimiento de idiomas extranjeros', 'Conocimiento de políticas, reglas de vida de OPS S.R.L y la del comitente', 'Formación universitaria en ingeniería', 'Experiencia en manejo de software contable', 'Conocimiento de leyes tributarias'],
        correct: 1,
        explanation: 'El procedimiento indica: "Evidenciar conocimiento de políticas, reglas de vida de OPS S.R.L y la de comitente."'
      },
    ]
  },
  {
    id: 'gen052',
    name: 'OPS-PO-GEN Nº 052 - Izaje con Dispositivo de Elevacion por Vacio',
    color: '#5bbf56',
    questions: [
      {
        q: '¿Cuál es la Regla de Cuidar Vidas de OPS que aplica a las tareas de manipulación de cargas suspendidas con el dispositivo elevador por vacío?',
        options: ['Regla N°1 Trabajos en altura', 'Regla N°2 Cargas Suspendidas', 'Regla N°3 Espacios Confinados', 'Regla N°4 Aislamiento de Energía', 'Regla N°5 Trabajos en Caliente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las tareas de manipulación de cargas suspendidas deben realizarse siempre cumpliendo con las Reglas de Cuidar Vidas de OPS, la raíz de toda actividad la planificación y la Regla N° 2 Cargas Suspendidas."'
      },
      {
        q: '¿A qué distancia mínima, medida en todas las direcciones, deben estar los limitadores de altura en presencia de líneas aéreas?',
        options: ['1 metro', '2 metros', '3 metros', '4 metros', '6 metros'],
        correct: 3,
        explanation: 'El procedimiento indica: "colocar los limitadores de altura en presencia de líneas aéreas estas deben estar a una distancia mínima de cuatro (4) metros medidas en todas las direcciones, caso contrario se debe prever el corte de energía o utilizar otro medio de manipulación."'
      },
      {
        q: '¿Qué debe hacer el operador si el vacuómetro de la cámara de vacío se encuentra en el sector amarillo o rojo durante la elevación?',
        options: ['Continuar la maniobra con mayor velocidad', 'Detener la maniobra de elevación y bajar la carga', 'Ignorarlo si la carga parece estable', 'Aumentar la potencia del motor para compensar', 'Esperar a que se estabilice solo sin detener nada'],
        correct: 1,
        explanation: 'El procedimiento indica: "el operador de la maquina debe controlar que se encuentre siempre en el sector verde de vacío correcto, en los sectores amarillo o rojo debe detener la maniobra de elevación y bajar la carga."'
      },
      {
        q: '¿A qué altura mínima del piso se debe encontrar apoyada la cámara de vacío sobre una superficie segura al momento de vincularla, para evitar esfuerzos en los operarios?',
        options: ['50 centímetros', '70 centímetros', '90 centímetros', '120 centímetros', '150 centímetros'],
        correct: 2,
        explanation: 'El procedimiento indica: "cuando se realice esta vinculación de la cámara de vacío se debe encontrar apoyada sobre una superficie segura y a una elevación del piso de mínimo 90 centímetros para evitar esfuerzos en los operarios."'
      },
      {
        q: '¿Qué indica la baliza roja acompañada de alarma audible en el dispositivo elevador por vacío?',
        options: ['Buen funcionamiento del equipo', 'Mal funcionamiento; se debe bajar la carga y detener la maniobra hasta restablecer las condiciones', 'Que el tanque de combustible está lleno', 'Que se debe aumentar la velocidad de giro', 'Que el motor diésel necesita precalentamiento'],
        correct: 1,
        explanation: 'El procedimiento indica: "También el equipo dispone de dos balizas una verde de buen funcionamiento y una roja indicadora de mal funcionamiento acompañada de una alarma audible, en esta última situación debe bajarse la carga y detener la maniobra hasta restablecer las condiciones de buen funcionamiento."'
      },
      {
        q: '¿Cuándo se debe liberar el vacío de la cámara sobre la carga?',
        options: ['En cualquier momento durante la maniobra', 'Solo cuando la carga esté soportada y asegurada sobre terreno o soportes fijos', 'Antes de posicionar la carga, para ahorrar tiempo', 'Mientras la carga está suspendida en el aire', 'Al iniciar la maniobra de elevación'],
        correct: 1,
        explanation: 'El procedimiento indica: "Nunca se debe liberar el vacío mientras se está maniobrando una carga, la liberación de vacío debe realizarse solo cuando la carga este soportada y asegurada sobre terreno o soportes fijos."'
      },
      {
        q: '¿Qué método de sujeción adicional está prohibido utilizar para sostener la carga, además del vacío del dispositivo?',
        options: ['Ninguno, solo se debe utilizar el vacío adecuado para elevar, no se debe sujetar la carga con ninguna soga', 'Cadenas de refuerzo', 'Eslingas textiles', 'Grilletes certificados', 'Fajas de amarre homologadas'],
        correct: 0,
        explanation: 'El procedimiento indica: "no se debe sujetar la carga con ninguna soga solo se debe utilizar el vacío adecuado para elevar."'
      },
      {
        q: '¿Qué condiciones de la superficie de la carga deben evitarse antes de activar el vacío, para no dañar el mecanismo?',
        options: ['Que la superficie esté limpia y seca', 'Que la superficie tenga arena, agua o aceite, ya que serán succionados al circuito de vacío', 'Que el caño esté pintado', 'Que el caño tenga identificación visible', 'Que la superficie esté a temperatura ambiente'],
        correct: 1,
        explanation: 'El procedimiento indica: "La superficie de la carga no debe tener arena, ni agua ni aceite estos serán succionados al circuito de vacío."'
      },
      {
        q: '¿Cuál es el nivel de vacío en el reservorio por debajo del cual se enciende la lámpara ámbar flasheando y la alarma acústica?',
        options: ['-10 inch Hg', '-15 inch Hg', '-18 inch Hg', '-25 inch Hg', '-30 inch Hg'],
        correct: 2,
        explanation: 'El procedimiento indica: "El dispositivo elevador por vacío opera a un vacío en el reservorio por arriba de -18 inchHg si cae por debajo de este valor se enciende la lampara ámbar flasheando y la alarma acústica."'
      },
      {
        q: '¿Qué porcentaje máximo de la capacidad máxima del dispositivo debe representar el peso de la carga, según el procedimiento?',
        options: ['50%', '60%', '70%', '80%', '90%'],
        correct: 2,
        explanation: 'El procedimiento indica: "No exceder nunca la capacidad de elevación del dispositivo, ni del equipo motor, siempre el peso de la carga debe estar por debajo del 70% de la capacidad máxima."'
      },
      {
        q: 'En la prueba de levantamiento diario, ¿hasta qué altura máxima se debe levantar lentamente el material del suelo?',
        options: ['5 cm', '10 cm', '15 cm', '20 cm', '30 cm'],
        correct: 2,
        explanation: 'El procedimiento indica: "Lentamente levante el material del suelo no más de 15 cm."'
      },
      {
        q: 'Durante la prueba de levantamiento diario, ¿cuál es la pérdida de vacío máxima aceptable en un período de 5 minutos con el motor apagado?',
        options: ['10%', '15%', '20%', '30%', '40%'],
        correct: 2,
        explanation: 'El procedimiento indica: "Observe el indicador de vacío. El vacío no debe disminuir más del 20% en 5 minutos."'
      },
      {
        q: '¿Dónde debe registrarse la prueba de levantamiento diario, con las firmas correspondientes?',
        options: ['En el permiso de trabajo únicamente', 'En el campo de observaciones del formulario Asignación de Tarea Segura (ATS), con las firmas del responsable del frente de trabajo y el operador del equipo', 'En un cuaderno personal del operador', 'No es necesario registrarla', 'En el manual del fabricante'],
        correct: 1,
        explanation: 'El procedimiento indica: "La prueba de levantamiento diario deberá registrarse en el campo de observaciones del formulario: Asignación de tarea segura (ATS), con las firmas del responsable del frente de trabajo y el operador del equipo."'
      },
      {
        q: '¿Qué está prohibido hacer respecto de la posición del personal durante la operación de elevación de la tubería?',
        options: ['Permanecer cerca del equipo motor', 'Colocarse debajo de la tubería elevada', 'Observar la maniobra desde una distancia segura', 'Comunicarse con el operador por radio', 'Señalizar la zona de maniobra'],
        correct: 1,
        explanation: 'El procedimiento indica: "Nunca colocarse debajo de la tubería elevada."'
      },
      {
        q: '¿Qué riesgos significativos se asocian al acople del accesorio (dispositivo de vacío) con el equipo motor, según el procedimiento?',
        options: ['Solo riesgo de ruido excesivo', 'Golpes contra objetos, atrapamientos, aprisionamientos, cortes, caída a distinto nivel, liberación de energía no controlada en mangueras y derrame de combustible', 'Únicamente riesgo de quemaduras solares', 'Solo riesgo ergonómico por postura', 'Riesgo de electrocución exclusivamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los riesgos más significativos asociados en el acople del accesorio con equipo motor son: golpes contra objetos, atrapamientos, aprisionamientos, cortes, caída a distinto nivel, liberación de energía no controlada en mangueras de conexión, derrame de combustible."'
      },
      {
        q: '¿Cuántos tubos se deben levantar por vez con el dispositivo elevador por vacío?',
        options: ['Hasta dos tubos simultáneamente si el peso lo permite', 'Un tubo a la vez', 'Hasta tres tubos si están bien amarrados', 'No hay restricción sobre la cantidad', 'Depende exclusivamente del criterio del operador'],
        correct: 1,
        explanation: 'El procedimiento indica: "Levantar un tubo a la vez."'
      },
    ]
  },
  {
    id: 'gen053',
    name: 'OPS-PO-GEN Nº 053 - Cambio de Puesto',
    color: '#56bf58',
    questions: [
      {
        q: '¿Qué debe hacer el empleado una vez iniciado el proceso de cambio de puesto respecto de su nueva función?',
        options: ['Comenzar a trabajar sin ningún tipo de seguimiento adicional', 'Iniciar su práctica de desarrollo cumpliendo su nueva función como personal NEO, asignándosele un tutor', 'Dejar de reportar al Jefe de Obra', 'Realizar la tarea únicamente los fines de semana', 'Omitir la capacitación del nuevo puesto'],
        correct: 1,
        explanation: 'El procedimiento indica: "Una vez iniciado el proceso de cambio de puesto, el empleado iniciará su práctica de desarrollo cumpliendo su nueva función como personal NEO... Se deberá asignar un tutor y poder medir a la persona durante el proceso de NEO para asegurar que se encuentra acompañada en esta nueva función."'
      },
      {
        q: '¿Qué debe asegurar el personal de SSA respecto del nuevo puesto de trabajo del empleado?',
        options: ['Únicamente la firma del formulario administrativo', 'La inducción y difusión de riesgos del nuevo puesto de trabajo', 'El pago de un bono por cambio de puesto', 'La actualización del domicilio del empleado', 'La verificación de habilitaciones ante el cliente exclusivamente'],
        correct: 1,
        explanation: 'El procedimiento indica que el personal de SSA debe "Asegurar inducción y difusión de riesgos del nuevo puesto de trabajo."'
      },
      {
        q: '¿Qué debe actualizarse en la ART al cambiar de puesto a un empleado, según las responsabilidades de SSA?',
        options: ['El número de póliza del seguro automotor', 'El RAR (Relevamiento de Agente de Riesgo)', 'El domicilio particular del empleado', 'El historial crediticio', 'El certificado de estudios'],
        correct: 1,
        explanation: 'El procedimiento indica entre las tareas de SSA: "Cambio RAR en ART." y en el punto 5.2: "actualizar el RAR en la ART de la persona que cambie de puesto."'
      },
      {
        q: 'Además del RAR, ¿qué otro aspecto vinculado a la salud del empleado se debe verificar y actualizar al cambiar de puesto?',
        options: ['El grupo sanguíneo declarado', 'Los exámenes médicos en el legajo del empleado', 'El carnet de conducir', 'Las vacaciones pendientes', 'El estado civil'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deberá verificar la actualización de exámenes médicos en el legajo del empleado y actualizar el RAR en la ART de la persona que cambie de puesto."'
      },
    ]
  },
  {
    id: 'gen054',
    name: 'OPS-PO-GEN Nº 054 - Abastecimiento de Combustible',
    color: '#56bf60',
    questions: [
      {
        q: '¿Qué condición debe cumplir el vehículo, maquinaria y/o equipo antes de realizar la carga de combustible?',
        options: ['Debe estar en marcha para agilizar la tarea', 'Debe estar apagado antes de que se realice la carga de combustible', 'Debe estar con el motor en ralentí', 'No hay requisito específico sobre el motor', 'Debe estar con las luces encendidas'],
        correct: 1,
        explanation: 'El procedimiento indica: "El vehículo, maquinaria y/o equipo debe estar apagado antes que se realice la carga de combustible."'
      },
      {
        q: '¿Qué está estrictamente prohibido durante la revisión previa a la carga de combustible?',
        options: ['Usar guantes de nitrilo', 'Fumar, hacer fuego, o realizar algún trabajo que provoque combustión', 'Colocar conos de señalización', 'Verificar el estado de las contenciones', 'Inspeccionar las mangueras'],
        correct: 1,
        explanation: 'El procedimiento indica: "Lo anterior como medida preventiva ya que está estrictamente prohibido fumar, hacer fuego, o realizar algún trabajo que provoque combustión."'
      },
      {
        q: '¿Qué está terminantemente prohibido hacer antes de la carga de combustible, respecto de la Puesta a Tierra (PAT)?',
        options: ['Es opcional colocar la Puesta a Tierra', 'Está prohibida la carga de combustible sin antes colocar la Puesta a Tierra', 'Solo es obligatoria en días lluviosos', 'Se puede omitir si el camión tiene menos de un año de antigüedad', 'Es responsabilidad exclusiva del cliente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Está prohibida la carga de combustible sin antes colocar la Puesta a Tierra."'
      },
      {
        q: '¿A qué velocidad máxima debe ingresar el Camión Cisterna al sector de trabajo?',
        options: ['Velocidad reducida de 5 km/h (paso de hombre)', '15 km/h', '20 km/h', '30 km/h', 'Sin límite de velocidad dentro de la obra'],
        correct: 0,
        explanation: 'El procedimiento indica: "El ingreso del Camión Cisterna al sector de trabajo deberá realizarse a velocidad reducida de 5 km/h (paso de hombre)."'
      },
      {
        q: '¿Cuál es el área de seguridad establecida alrededor del camión durante la carga de combustible o mantenimiento, libre de fuentes de ignición?',
        options: ['5 metros', '10 metros', '15 metros', '20 metros', '25 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "El área de seguridad es de 15 metros alrededor del camión."'
      },
      {
        q: '¿De qué capacidad deben ser los matafuegos o extintores dispuestos en el sector de carga de combustible?',
        options: ['5 kilos de polvo químico seco ABC', '10 kilos de polvo químico seco ABC', '15 kilos de polvo químico seco ABC', '20 kilos de polvo químico seco ABC', 'No se especifica capacidad'],
        correct: 1,
        explanation: 'El procedimiento indica: "Dichos matafuegos deberán ser de 10 kilos de polvo químico seco ABC."'
      },
      {
        q: 'Durante la carga de combustible, ¿dónde debe permanecer el chofer?',
        options: ['Dentro de la cabina del camión en todo momento', 'En el lugar, controlando el desarrollo de la misma', 'Alejado del lugar realizando otras tareas', 'En la oficina de obra', 'No se especifica su ubicación'],
        correct: 1,
        explanation: 'El procedimiento indica: "Durante la carga el chofer deberá permanecer en el lugar controlando el desarrollo de la misma."'
      },
      {
        q: 'Durante los trabajos de mantenimiento del equipo de abastecimiento, ¿dónde debe permanecer el operador?',
        options: ['Dentro de la cabina', 'Abajo y fuera de la cabina', 'En la parte superior del tanque', 'A 50 metros de distancia', 'No hay restricción de ubicación'],
        correct: 1,
        explanation: 'El procedimiento indica: "El operador del equipo debe permanecer abajo y fuera de la cabina."'
      },
      {
        q: '¿A partir de qué altura se requiere el uso de arnés anticaída con cabo de vida doble para trabajos relacionados al abastecimiento de combustible?',
        options: ['Superior a 1,20 metros', 'Superior a 1,50 metros', 'Superior a 1,80 metros', 'Superior a 2,50 metros', 'Superior a 3 metros'],
        correct: 2,
        explanation: 'El procedimiento indica: "Si es necesario realizar un trabajo a una altura superior a 1,80 deberá tomar las precauciones necesarias utilizando arnés anticaída con cabo de vida doble unido en todo momento a un punto de anclaje."'
      },
      {
        q: '¿En qué contenedor de residuos, según su color, deben depositarse los residuos contaminados con combustible (trapos, guantes, material absorbente)?',
        options: ['Contenedor verde', 'Contenedor azul', 'Contenedor rojo', 'Contenedor amarillo', 'Contenedor negro'],
        correct: 2,
        explanation: 'El procedimiento indica: "la cual debe ser retirada de manera inmediata y ser depositada en el contenedor de residuos correspondiente (Color Rojo según clasificación indicada en Procedimiento OPS-PO-GEN-010 – Gestión de residuos)."'
      },
      {
        q: '¿Qué condiciones atmosféricas prohíben la carga de combustible?',
        options: ['Días nublados sin viento', 'Truenos, relámpagos, vientos fuertes, etc.', 'Temperaturas bajas de invierno', 'Días con rocío matutino', 'Amaneceres con neblina leve'],
        correct: 1,
        explanation: 'El procedimiento indica: "Está prohibido la carga de combustible en condiciones atmosféricas desfavorables (truenos, relámpagos, vientos fuertes, etc.)."'
      },
      {
        q: '¿Qué está terminantemente prohibido llevar en las unidades durante los trabajos de abastecimiento de combustible?',
        options: ['Extintores de incendio', 'Artefactos de llama abierta (garrafas, calentadores, etc.)', 'Kit antiderrame', 'Botiquín de primeros auxilios', 'Hojas de datos de seguridad'],
        correct: 1,
        explanation: 'El procedimiento indica: "Llevar artefactos de llama abierta en las unidades (garrafas - calentadores, etc.)." como una de las prohibiciones.'
      },
      {
        q: '¿Qué debe verificar el operador antes de sacar la pistola del tanque de almacenamiento?',
        options: ['Que tenga el color reglamentario', 'Que no esté goteando, para evitar posibles fugas en el suelo mientras la traslada', 'Que esté conectada a wifi', 'Que tenga el logo de la empresa', 'Que esté asegurada con candado'],
        correct: 1,
        explanation: 'El procedimiento indica: "El operador debe asegurarse antes de sacar la pistola del tanque de almacenamiento que no esté goteando, así evitar posibles fugas en el suelo mientras lo traslada hasta la cisterna."'
      },
      {
        q: '¿Qué habilitación específica deben poseer los conductores que trasladan combustible, relacionada con sustancias peligrosas?',
        options: ['Únicamente licencia de conducir clase B', 'Habilitación como transportistas de sustancias peligrosas y Curso de Manejo Defensivo aprobado vigente', 'Certificado de primeros auxilios solamente', 'Título secundario completo', 'Carnet de buceo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Conductores habilitados como transportistas de sustancias peligrosas y con Curso de Manejo Defensivo aprobado vigente."'
      },
      {
        q: '¿Qué licencia nacional deben poseer los conductores para el transporte interjurisdiccional de combustible?',
        options: ['LINTI (Licencia nacional de transporte interjurisdiccional)', 'Licencia de conducir profesional clase E únicamente', 'Certificado de manipulación de alimentos', 'Carnet de operador de grúa', 'Permiso de circulación municipal'],
        correct: 0,
        explanation: 'El procedimiento indica: "Poseer habilitación LINTI (Licencia nacional de transporte interjurisdiccional) para la tarea a efectuar."'
      },
      {
        q: '¿Qué está prohibido hacer mientras se conduce el camión de combustible, según los requisitos de traslado?',
        options: ['Usar balizas intermitentes ante animales sueltos', 'Utilizar teléfono, ni manos libres mientras conduce', 'Respetar la señalización de PARE', 'Circular manteniendo la derecha', 'Adecuar la velocidad a las condiciones meteorológicas'],
        correct: 1,
        explanation: 'El procedimiento indica: "No utilizar teléfono, ni manos libres mientras conduce."'
      },
      {
        q: '¿Cómo debe estacionar el camión de combustible en el yacimiento, según los requisitos de traslado?',
        options: ['De frente, sin importar la vía de escape', 'En reversa hacia la vía de escape más próxima', 'En cualquier posición disponible', 'Siempre con el motor encendido', 'Únicamente en zonas sombreadas'],
        correct: 1,
        explanation: 'El procedimiento indica: "En yacimiento estacionar en reversa hacia la vía de escape más próxima."'
      },
    ]
  },
  {
    id: 'gen055',
    name: 'OPS-PO-GEN Nº 055 - Actividad Operativa de Logistica',
    color: '#56bf69',
    questions: [
      {
        q: '¿Qué debe suceder con un chofer u operador que conduce con documentación vencida, según el procedimiento?',
        options: ['Puede continuar trabajando hasta fin de semana', 'Deberá ser separado del puesto hasta normalizar su situación', 'Se le descuenta solo un día de sueldo', 'No tiene consecuencias si avisa previamente', 'Debe pagar una multa y continuar conduciendo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Ningún chofer u operador conducirá con documentación vencida, deberá ser separado del puesto hasta normalizar su situación."'
      },
      {
        q: '¿Cuál es el límite de desgaste mínimo permitido para los neumáticos de las unidades de Logística, según los controles obligatorios?',
        options: ['0,8 mm', '1,0 mm', '1,6 mm', '2,5 mm', '3,0 mm'],
        correct: 2,
        explanation: 'El procedimiento indica: "Neumáticos medidas originales desgaste limite 1,6 mm."'
      },
      {
        q: '¿Qué documentación es obligatoria para que una unidad pueda circular transportando cargas, según el procedimiento?',
        options: ['Solo la licencia de conducir del chofer', 'El remito de la carga transportada y el Check list de aseguramiento de carga', 'Únicamente el comprobante de pago de combustible', 'El certificado de residencia del chofer', 'Ninguna documentación adicional es necesaria'],
        correct: 1,
        explanation: 'El procedimiento indica: "Controlar que las flotas de cargas posean los remitos de cargas, sin este no podrá salir de las bases ni ingresar hasta que no complete este requisito... Ninguna unidad circulara con cargas transportadas sin el correspondiente Check list de aseguramiento de carga para evitar accidentes de terceros por caída de carga total o parcial."'
      },
      {
        q: '¿Cuál es el porcentaje máximo que puede exceder el ancho de una carga indivisible en un vehículo convencional (camión y semirremolque) sin requerir tramos especiales adicionales?',
        options: ['10%', '20%', '30%', '40%', '50%'],
        correct: 2,
        explanation: 'El procedimiento indica: "Cargas indivisibles con respecto al ancho en vehículos convencional, la carga no podrá exceder el TREINTA POR CIENTO (30%)."'
      },
      {
        q: 'Para vehículos que transportan cargas excepcionales (carretones), ¿hasta qué porcentaje puede exceder el ancho de la carga indivisible respecto del ancho del vehículo?',
        options: ['20%', '30%', '40%', '50%', '70%'],
        correct: 3,
        explanation: 'El procedimiento indica: "El ancho de la carga indivisible exceder hasta el CINCUENTA POR CIENTO (50%) del ancho del vehículo."'
      },
      {
        q: '¿Qué validez geográfica tiene el permiso de circulación con carga otorgado por Vialidad Nacional?',
        options: ['Alcanza automáticamente a las Rutas Provinciales', 'No tiene alcance en Rutas Provinciales, requiriéndose un permiso adicional de Vialidad Provincial', 'Es válido en cualquier ruta del país sin excepción', 'Solo es válido en rutas internacionales', 'Tiene validez de por vida sin renovación'],
        correct: 1,
        explanation: 'El procedimiento indica: "Validez del permiso otorgado por Vialidad Nacional no tiene alcance en Rutas Provinciales. En caso de requerir un permiso para tramos de Rutas Provinciales deberá solicitarse el permiso en la dependencia de Vialidad Provincial."'
      },
      {
        q: '¿Quién tiene la responsabilidad de controlar que se realice el aseguramiento de la carga antes de autorizar la salida de las unidades a las rutas?',
        options: ['El cliente final únicamente', 'Los supervisores de logística/jefe de obra', 'El personal de RRHH', 'El chofer exclusivamente, sin supervisión', 'El organismo OAA'],
        correct: 1,
        explanation: 'El procedimiento indica: "siendo responsabilidad de los controles por parte de los supervisores de logística/jefe de obra que autorizan la salida de las unidades a las rutas."'
      },
      {
        q: 'Según las causas posibles de accidentes mencionadas en el procedimiento, ¿qué condición del conductor se señala como un factor evitable que debe ser controlado?',
        options: ['Uso de uniforme reglamentario', 'Estar bajo la influencia de alcohol, droga o fatiga', 'Uso excesivo del cinturón de seguridad', 'Exceso de capacitación en manejo defensivo', 'Conocimiento excesivo de la ruta'],
        correct: 1,
        explanation: 'El procedimiento indica entre las causas de accidentes: "El conductor estaba bajo influencia de alcohol, droga o fatiga."'
      },
      {
        q: '¿Qué deben poseer las unidades de Logística, según los controles obligatorios, relacionado con elementos de seguridad contra incendios?',
        options: ['Un botiquín de primeros auxilios solamente', 'Matafuegos con aseguramiento estructural en flota y equipos viales y de izaje', 'Un extintor decorativo sin certificación', 'Ningún elemento adicional al de fábrica', 'Solo mantas ignífugas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Matafuegos con aseguramiento estructural en flota y equipos viales y de izaje."'
      },
    ]
  },
  {
    id: 'ic018',
    name: 'OPS-PO-IC Nº 018 - Conexionado de Tableros',
    color: '#56bf71',
    questions: [
      {
        q: '¿Cuál es el propósito del procedimiento seguro descripto para el conexionado de tableros?',
        options: ['Reducir los tiempos de ejecución de la obra', 'Reducir los riesgos humanos y en dispositivos', 'Minimizar el uso de mano de obra', 'Optimizar el costo de los materiales', 'Simplificar el armado de planos de ingeniería'],
        correct: 1,
        explanation: 'El procedimiento indica: "A continuación se describe el procedimiento seguro a ejecutar por parte del montador/conexionista a fin de reducir los riesgos humanos y en dispositivos."'
      },
      {
        q: 'Durante la inspección eléctrica - des energización, si el tablero cuenta con fuentes y sistemas de respaldo de energía con baterías, ¿qué se debe hacer?',
        options: ['Dejarlas conectadas por seguridad', 'Desconectarlas', 'Reemplazarlas por nuevas antes de continuar', 'Informar al cliente y esperar su autorización', 'Cubrirlas con material aislante sin desconectar'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si el tablero cuenta con fuentes y sistemas de respaldo de energía con baterías, estas deberán ser desconectadas."'
      },
      {
        q: '¿Por qué es necesario des energizar el tablero y desconectar los sistemas de respaldo antes del conexionado?',
        options: ['Para facilitar la limpieza del gabinete', 'Para evitar daños por sobre corriente a causa de corto circuito y riesgos de electrocución en humanos', 'Para reducir el consumo eléctrico de la obra', 'Para acelerar la entrega del Punch List', 'Para cumplir con un requisito exclusivamente estético'],
        correct: 1,
        explanation: 'El procedimiento indica: "Estas medidas serán necesarias para evitar daños por sobre corriente a causa de corto circuito durante el procedimiento. Además de evitar riegos de electrocución en humanos."'
      },
      {
        q: 'Si durante la inspección visual del tablero se encuentran instalaciones o componentes en malas condiciones de operación, ¿qué debe hacer el montador/conexionista?',
        options: ['Continuar con el conexionado dejando constancia escrita posterior', 'Realizar el debido descargo al gerente a cargo del proyecto y esperar a que se restablezcan las condiciones normales', 'Reparar el componente por su cuenta sin informar', 'Suspender la obra de forma definitiva', 'Ignorar la observación si no afecta el cronograma'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de encontrar las instalaciones o componentes de los tableros en malas condiciones de operación, deberá realizar el debido descargo al gerente a cargo del proyecto. Recién, cuando las condiciones normales para la maniobra de conexionado fueran restablecidas se podrá continuar con la tarea."'
      },
    ]
  },
  {
    id: 'ic019',
    name: 'OPS-PO-IC Nº 019 - Montaje de Termo Vaina',
    color: '#56bf79',
    questions: [
      {
        q: '¿Qué debe hacer todo el personal afectado a las tareas de montaje de termo vaina antes de iniciar las actividades?',
        options: ['Firmar únicamente el permiso de trabajo', 'Participar de la charla de inducción', 'Completar el registro OPS-PO-IC Nº 002', 'Realizar un curso de calibración de instrumentos', 'Entregar el plan de calidad al cliente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todo el personal afectado a las tareas de montaje participará de la charla de inducción, previo al inicio de las actividades, con el objetivo de asegurar el conocimiento en los peligros, riesgos inherentes a la misma y las medidas de mitigación definidas."'
      },
      {
        q: '¿Cuál es el objetivo de la charla de inducción previa al montaje de la termo vaina?',
        options: ['Explicar el criterio de codificación de documentos', 'Asegurar el conocimiento en los peligros, riesgos inherentes a la tarea y las medidas de mitigación definidas', 'Detallar el cronograma de entrega del proyecto', 'Capacitar en el uso del megóhmetro', 'Revisar los planos de arquitectura del sistema de control'],
        correct: 1,
        explanation: 'El procedimiento indica que la charla de inducción tiene "el objetivo de asegurar el conocimiento en los peligros, riesgos inherentes a la misma y las medidas de mitigación definidas."'
      },
    ]
  },
  {
    id: 'ic020',
    name: 'OPS-PO-IC Nº 020 - Armado y Montaje de Tubing',
    color: '#56bf81',
    questions: [
      {
        q: 'Según las responsabilidades definidas, ¿qué tarea le corresponde al Técnico en SSA en el armado y montaje de tubing?',
        options: ['Aplicar los controles de calidad definidos en el PIE', 'Realizar recorrido de los lugares de trabajo para identificar posibles riesgos o desvíos asociados al sistema de gestión de la empresa', 'Supervisar la aplicación del procedimiento en su totalidad', 'Cargar la documentación respaldatoria del viaje', 'Realizar el ajuste final del conector con llave'],
        correct: 1,
        explanation: 'El procedimiento indica que el Técnico en SSA debe "Realizar recorrido de los lugares de trabajo para identificar posibles riesgos o desvíos asociados al sistema de gestión de la empresa."'
      },
      {
        q: 'Si el Supervisor y los Operarios detectan un desvío durante el armado y montaje de tubing, ¿qué deben hacer según el procedimiento?',
        options: ['Continuar la tarea e informarlo al final de la jornada', 'Detener la actividad de acuerdo con la política de “Suspensión de tareas”', 'Notificar únicamente al Referente de Calidad', 'Registrar el desvío en el Plan de Inspección y Ensayos sin detener la tarea', 'Solicitar la reevaluación del proveedor del conector'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de desvíos se debe detener la actividad de acuerdo con la política de “Suspensión de tareas”."'
      },
      {
        q: '¿Qué deben verificar el Supervisor y los Operarios respecto de la forma en que se realizan los trabajos?',
        options: ['Que se cumplan exclusivamente los plazos de entrega', 'Que los operarios realicen los trabajos con conocimientos técnicos en cada actividad con seguridad y calidad', 'Que el conector cuente con certificado de fábrica vigente', 'Que el proveedor esté homologado por la contratista', 'Que el tubing tenga diámetro de 1/4 pulgada'],
        correct: 1,
        explanation: 'El procedimiento indica: "Verificar que los operarios realicen los trabajos con conocimientos técnicos en cada actividad con seguridad y calidad."'
      },
    ]
  },
  {
    id: 'ic021',
    name: 'OPS-PO-IC Nº 021 - Montaje de Instrumentos',
    color: '#56bf89',
    questions: [
      {
        q: 'Según las responsabilidades definidas para el montaje de instrumentos, ¿qué tarea le corresponde al Técnico en SSA?',
        options: ['Realizar recorrido de los lugares de trabajo para identificar posibles riesgos o desvíos asociados al sistema de gestión de la empresa', 'Confeccionar el Análisis de Trabajo Seguro (ATS)', 'Supervisar la aplicación del procedimiento en su totalidad', 'Conocer y aplicar los controles de calidad definidos en el PIE', 'Realizar la conexión de los conductores con terminales tipo pin'],
        correct: 0,
        explanation: 'El procedimiento indica que el Técnico en SSA debe "Realizar recorrido de los lugares de trabajo para identificar posibles riesgos o desvíos asociados al sistema de gestión de la empresa."'
      },
      {
        q: '¿Qué deben hacer el Supervisor y los Operarios ante la detección de un desvío durante el montaje de instrumentos?',
        options: ['Continuar la tarea e informar al cierre de la jornada', 'Detener la actividad de acuerdo con la política de “Suspensión de tareas”', 'Solicitar una nueva hoja de datos (HD) al cliente', 'Reportarlo únicamente al Referente de Calidad sin detener la tarea', 'Registrar el desvío en el Punch List sin interrumpir el trabajo'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de desvíos se debe detener la actividad de acuerdo a la política de “Suspensión de tareas”."'
      },
      {
        q: 'Según las consideraciones de seguridad del procedimiento, ¿qué se realiza en la reunión de pre trabajo antes de las maniobras?',
        options: ['Se definen únicamente los plazos de entrega del montaje', 'Se identifican los agentes de riesgo presentes y se diseñan las medidas de prevención correspondientes, coordinando funciones y responsabilidades de cada persona involucrada', 'Se revisan los certificados de calibración de los instrumentos', 'Se asigna el código de documento según el estándar del cliente', 'Se define el tipo de brida a utilizar en las válvulas de control'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se identificarán los agentes de riesgos presentes y se diseñaran las medidas de prevención que correspondan como así también los requisitos necesarios a cumplimentar para realizar los trabajos de manera segura. Se coordinarán funciones y responsabilidades de cada persona involucrada en la maniobra."'
      },
      {
        q: '¿Qué se debe confeccionar en conjunto, evaluando los riesgos de las tareas a ejecutar y las medidas de seguridad a adoptar, antes del montaje de instrumentos?',
        options: ['El Punch List de la obra', 'El ATS (Análisis de Trabajo Seguro)', 'El Plan de Calidad de I&C', 'La Matriz Causa-Efecto', 'El Status Index'],
        correct: 1,
        explanation: 'El procedimiento indica: "Confección en conjunto del ATS, evaluando los riesgos que se desprenden de las tareas a ejecutar y las medidas de seguridad a adoptar. Todo el personal involucrado en las tareas a ejecutar debe estar registrado previo al inicio de las tareas."'
      },
      {
        q: '¿Qué elementos de protección personal deben usarse durante todas las actividades de montaje de instrumentos, según el procedimiento?',
        options: ['Casco de seguridad, anteojos de seguridad, guantes y protección auditiva', 'Arnés de cuerpo completo únicamente', 'Mameluco ignífugo y máscara de soldar', 'Botas con punta de acero y protector facial', 'Guantes dieléctricos y protección respiratoria'],
        correct: 0,
        explanation: 'El procedimiento indica: "En el lugar, el personal deberá usar durante todas las actividades, dentro del área de trabajo, el equipo completo de seguridad reglamentario: casco de seguridad, anteojos de seguridad, guantes y protección auditiva."'
      },
    ]
  },
  {
    id: 'lmt001',
    name: 'OPS-PO-LMT Nº 001 - Megado de Transformadores',
    color: '#56bf92',
    questions: [
      {
        q: 'Según las recomendaciones de seguridad para el megado de transformadores, ¿qué se debe evitar?',
        options: ['Evite trabajar solo', 'Evite utilizar el megóhmetro calibrado', 'Evite registrar los resultados del ensayo', 'Evite coordinar con el cliente', 'Evite calcular el índice de polarización'],
        correct: 0,
        explanation: 'El procedimiento indica: "Evite trabajar solo."'
      },
      {
        q: '¿Qué elementos de protección personal deben utilizarse durante los ensayos eléctricos de megado en transformadores?',
        options: ['Casco, guantes para trabajos eléctricos, mameluco y protección ocular', 'Solo calzado de seguridad', 'Máscara de soldar y mandil de cuero', 'Arnés de cuerpo completo únicamente', 'Protección respiratoria y antiparras de policarbonato'],
        correct: 0,
        explanation: 'El procedimiento indica: "Utilizar todos los elementos de protección personal, casco, guantes para trabajos eléctricos, mameluco, protección ocular."'
      },
      {
        q: '¿Qué medida de seguridad se debe adoptar respecto al área de trabajo antes de realizar los ensayos eléctricos en transformadores?',
        options: ['Delimitar el área solo si el cliente lo solicita', 'Se debe señalizar el área para evitar ingreso de personal no autorizado', 'No es necesario señalizar si el ensayo dura menos de 10 minutos', 'Colocar un cartel únicamente después de finalizado el ensayo', 'Reemplazar la señalización por una alarma sonora'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se debe señalizar el área para evitar ingreso de personal no autorizado."'
      },
      {
        q: 'Durante la preparación previa al ensayo, aunque se verifique la ausencia de tensión, ¿qué se debe hacer con las partes conductoras entre las que se medirá la aislación?',
        options: ['Rociarlas con agua para enfriarlas', 'Colocarlas a tierra por un lapso mínimo de 15 minutos', 'Cubrirlas con cinta aisladora', 'Desconectarlas físicamente del transformador', 'Medir su temperatura antes de continuar'],
        correct: 1,
        explanation: 'El procedimiento indica: "Aunque se verifique ausencia de tensión se deberá colocar a tierra las partes conductoras entre las que se medirá la aislación, por un lapso mínimo de 15 minutos."'
      },
      {
        q: 'Si se verifica que hay tensión en el transformador durante la preparación previa, ¿qué se debe hacer?',
        options: ['Suspender definitivamente el ensayo', 'Proceder a descargar la energía electrostática de aislación por medio de resistores apropiados hasta verificar la ausencia de tensión', 'Aumentar la tensión de ensayo para compensar', 'Utilizar el megóhmetro de inmediato sin más precauciones', 'Informar solamente al cliente sin tomar otra acción'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si se verifica que hay tensión, se procederá a descargar la energía electrostática de aislación por medio de resistores apropiados hasta que se verifique la ausencia de tensión."'
      },
      {
        q: '¿Qué se debe verificar respecto de la base donde se encuentra apoyado el transformador antes de los ensayos eléctricos?',
        options: ['Que esté pintada con pintura ignífuga', 'Su estado, para garantizar la estabilidad del transformador durante los ensayos', 'Que cuente con ruedas para su traslado', 'Que tenga una altura mínima de 1,80 m', 'Que esté conectada al sistema de aire comprimido'],
        correct: 1,
        explanation: 'El procedimiento indica: "Verificar el estado de la base donde se encuentra apoyado el Transformador para garantizar la estabilidad de este durante los ensayos."'
      },
    ]
  },
  {
    id: 'lmt002',
    name: 'OPS-PO-LMT Nº 002 - Inspección de Postes y Crucetas',
    color: '#56bf9a',
    questions: [
      {
        q: '¿Qué elementos de protección personal se deben utilizar para la inspección de postes y crucetas?',
        options: ['Casco, mameluco, protección ocular, botas de seguridad y guantes', 'Arnés de cuerpo completo únicamente', 'Guantes dieléctricos y mandil de cuero', 'Protección respiratoria y antiparras', 'Solo calzado de seguridad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Utilizar todos los elementos de protección personal, casco, mameluco, protección ocular, botas de seguridad y guantes."'
      },
      {
        q: 'Para el rodamiento de postes en el sitio de acopio, ¿qué se recomienda verificar antes de comenzar la maniobra?',
        options: ['Que el poste tenga la longitud exacta especificada en el plano', 'La ausencia de animales ponzoñosos en el lugar de acopio, mediante una inspección visual del sitio', 'Que el poste cuente con certificado de calibración', 'Que el personal cuente con arnés de cuerpo completo', 'Que las condiciones climáticas sean óptimas para izaje'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para el rodamiento de poste en el sitio es importante realizar una inspección visual del sitio, verificar la ausencia de animales ponzoñosos en el lugar de acopio."'
      },
      {
        q: '¿Cuántas personas se recomiendan para realizar el rodamiento de un poste en el sitio de acopio?',
        options: ['Una sola persona', 'Dos personas, una en cada extremo', 'Tres personas: una disponible en cada extremo y una en el medio con barreta', 'Cinco personas distribuidas a lo largo del poste', 'No se requiere personal, se utiliza un equipo mecánico'],
        correct: 2,
        explanation: 'El procedimiento indica: "El rodamiento del poste se puede efectuar con tres personas en el sitio para su categorización, una persona disponible en cada extremo y una en el medio con barreta para rodar en el sitio."'
      },
      {
        q: 'Respecto de la postura corporal durante el rodamiento de postes, ¿qué recomienda el procedimiento?',
        options: ['Levantar el poste con los brazos extendidos', 'Mantener la espalda recta y flexionar las rodillas, aclarando que es rodamiento y no levantamiento de cargas ya que estas superan los 25 kg', 'Trabajar siempre sentado para evitar lesiones', 'Usar una faja lumbar en lugar de técnica de flexión', 'No existe recomendación postural específica'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se recomienda mantener la espalda recta y flexionar las rodillas durante la maniobra, es necesario aclarar que es rodamiento y no levamiento de cargas, ya que la misma supera los 25 kg."'
      },
      {
        q: '¿Qué riesgos identifica el procedimiento durante la inspección y manipulación de postes y crucetas, y qué recomienda disponer en el sitio?',
        options: ['Riesgo de caídas a nivel, atrapamiento de miembros y golpes o cortes; se recomienda disponer de botiquín de primeros auxilios, radio de comunicación y camioneta', 'Riesgo de exposición a sustancias químicas; se recomienda disponer de ducha de emergencia', 'Riesgo eléctrico por líneas energizadas; se recomienda disponer de pértiga aislante', 'Riesgo de explosión; se recomienda disponer de detector de gases', 'Riesgo de ahogamiento; se recomienda disponer de chaleco salvavidas'],
        correct: 0,
        explanation: 'El procedimiento indica: "Existe el riesgo de caídas a nivel, atrapamiento de miembros superiores o inferiores, golpes o cortes. Se recomienda disponer en el sitio de un botiquín de primeros auxilios, radio de comunicación y camioneta a disposición."'
      },
      {
        q: 'Durante la carga y descarga de postes o pack de crucetas, ¿qué debe portar el señalero según el procedimiento?',
        options: ['Un casco de color distintivo únicamente', 'Chaleco reflectivo y radio punto a punto para comunicación con el hidrogruista', 'Guantes dieléctricos y protector auditivo', 'Un silbato y bandera de señalización', 'Botas de seguridad con punta reforzada'],
        correct: 1,
        explanation: 'El procedimiento indica: "Un señalero que debe contar con chaleco reflectivo y radio punto a punto para comunicación del hidrogruista."'
      },
    ]
  },
  {
    id: 'lmt003',
    name: 'OPS-PO-LMT Nº 003 - Montaje y Verticalización de Postes',
    color: '#56bfa2',
    questions: [
      {
        q: '¿Con qué finalidad se delimita y señaliza el área de trabajo durante el montaje y verticalización de postes?',
        options: ['Para facilitar el acceso de vehículos pesados', 'Para evitar el ingreso de personal no autorizado, evitando la exposición a la línea de fuego por caída de objetos', 'Para delimitar únicamente el sector de acopio de materiales', 'Para cumplir un requisito estético de la obra', 'Para señalar el límite de propiedad del terreno'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se delimitará y señalizará el área de trabajo a fin de evitar el ingreso de personal no autorizado, evitando la exposición a la línea de fuego por caída de objetos."'
      },
      {
        q: '¿Qué se debe hacer con los equipos y accesorios de izaje (fajas, eslingas, grilletes) ante la detección de cualquier defecto?',
        options: ['Repararlos en el sitio con cinta aislante', 'Darlos de baja', 'Reducir la carga máxima permitida y continuar usándolos', 'Marcarlos y continuar usándolos hasta el final de la jornada', 'Reportarlo solo si el defecto es visible a simple vista'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deben inspeccionar la certificación de los equipos y de los accesorios utilizados para el izaje (fajas, eslingas, grilletes), estos se deberás dar de baja ante cualquier defecto detectado."'
      },
      {
        q: 'Antes de comenzar los trabajos de perforación o excavación para el montaje de postes, ¿qué informe se debe tener realizado?',
        options: ['Un informe de impacto ambiental del cliente', 'El informe realizado por georradar, que indica las interferencias soterradas en toda la traza del trabajo', 'Un informe meteorológico de la zona', 'El certificado de calibración del equipo de izaje', 'El plan de calidad de la obra'],
        correct: 1,
        explanation: 'El procedimiento indica: "Antes de comenzar los trabajos de perforación o excavación se deberá tener el informe realizado por georradar, el cual indicará las interferencias soterradas en toda la traza del trabajo."'
      },
      {
        q: '¿Qué documento debe entregar el cliente luego de realizados los cateos para reconocer interferencias subterráneas?',
        options: ['El Acta de liberación de interferencias', 'El Punch List de la obra', 'El Plan de Calidad de I&C', 'El Status Index', 'El Acta de Cierre de Equipo'],
        correct: 0,
        explanation: 'El procedimiento indica: "se deberá realizar los cateos a fin de reconocer interferencias subterráneas detectadas (el cliente debe entregar un “Acta de liberación de interferencias)."'
      },
      {
        q: 'Para los trabajos a ejecutar en el montaje de postes, ¿qué plan específico debe considerarse, de acuerdo con qué procedimiento?',
        options: ['Un plan de rescate en espacios confinados, según OPS-PO-GEN Nº 041', 'Un plan de rescate específico para trabajos en altura, siguiendo los lineamientos de OPS-PO-GEN Nº040', 'Un plan de rescate en ambientes acuáticos, según OPS-PO-GEN Nº 039', 'Un plan de contingencia ambiental', 'Un plan de evacuación general de la obra'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para las tareas a ejecutar se deberá considerar un plan de rescate específico para trabajos en altura el cual deberá seguir los lineamientos establecidos en el procedimiento OPS-PO-GEN Nº040 Plan de rescate de trabajos en altura."'
      },
      {
        q: '¿Qué debe poseer el personal que realiza trabajos en altura durante el montaje de postes?',
        options: ['Únicamente el EPP básico de la obra', 'Certificación vigente y apto médico correspondiente', 'Una autorización verbal del supervisor', 'Experiencia mínima de un año sin certificación formal', 'Un curso de operador de hidrogrúa'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para los trabajos en altura el personal debe contar con su certificación vigente y el apto médico correspondiente."'
      },
      {
        q: 'Antes de comenzar cualquier maniobra de izaje para la verticalización de estructuras, ¿qué se debe realizar?',
        options: ['Una charla de seguridad donde se comentan las funciones y responsabilidades de cada persona interviniente en la maniobra', 'Únicamente la firma del Acta de Inspección', 'La medición de flechas por método topográfico', 'El llenado del formulario de Punch List', 'La calibración del dinamómetro'],
        correct: 0,
        explanation: 'El procedimiento indica: "Antes de comenzar cualquier maniobra de trabajo, se realizará una charla de seguridad, en la cual se comentará las funciones y responsabilidades de cada persona interviniente en la maniobra."'
      },
      {
        q: 'Durante la verticalización de columnas, ¿hasta cuándo no debe el operador realizar ninguna maniobra?',
        options: ['Hasta que el cliente apruebe el plano de montaje', 'Hasta que los ayudantes y/o cualquier persona se hayan retirado del radio de operación del equipo', 'Hasta que se complete el aplomado final con plomada', 'Hasta que se coloque el sistema de PAT', 'Hasta que finalice la jornada laboral'],
        correct: 1,
        explanation: 'El procedimiento indica: "El operador no deberá realizar ninguna maniobra hasta que los ayudantes y/o cualquier persona no se haya retirado del radio de operación del equipo."'
      },
      {
        q: '¿Qué deben respetar los ayudantes o cualquier persona durante la maniobra de izaje, de forma permanente?',
        options: ['El horario de descanso del operador', 'El radio de operación del equipo', 'La distancia mínima entre postes', 'El cronograma de obra', 'El consumo de combustible del equipo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los ayudantes o cualquier persona deberán respetar el radio de operación del equipo de forma permanente."'
      },
    ]
  },
  {
    id: 'lmt004',
    name: 'OPS-PO-LMT Nº 004 - Tendido de Conductores LMT hasta 36 KV',
    color: '#56bfaa',
    questions: [
      {
        q: '¿Qué requisito debe cumplir el personal que realiza trabajos en altura durante el tendido de conductores LMT?',
        options: ['Tener experiencia mínima de seis meses sin certificación', 'Estar capacitado y con certificación vigente', 'Contar únicamente con autorización verbal del supervisor', 'Haber aprobado un examen médico anual sin capacitación específica', 'Portar solamente el EPP básico de la obra'],
        correct: 1,
        explanation: 'El procedimiento indica: "El personal que realiza los trabajos en altura debe estar capacitado y con certificación vigente."'
      },
      {
        q: '¿Qué se debe hacer con la actividad de tendido en caso de condiciones climáticas adversas?',
        options: ['Continuar sin modificaciones', 'Analizar en forma particular la continuidad de la tarea', 'Suspender automáticamente toda la obra por una semana', 'Reemplazar al personal de la cuadrilla', 'Acelerar el ritmo de tendido para finalizar antes de la lluvia'],
        correct: 1,
        explanation: 'El procedimiento indica: "Verificar condiciones climáticas. En caso de condiciones climáticas adversas, se analizará en forma particular la continuidad de la tarea."'
      },
      {
        q: 'Respecto de las cargas suspendidas durante el tendido de conductores, ¿qué establece el procedimiento?',
        options: ['Se puede circular por debajo si el conductor avisa previamente', 'Respetar las distancias de seguridad; no circular por debajo de cargas suspendidas', 'Solo el señalero puede circular por debajo de las cargas', 'No existe restricción mientras se use casco', 'Se permite circular si la carga es menor a 25 kg'],
        correct: 1,
        explanation: 'El procedimiento indica: "Respetar las distancias de seguridad. No circular por debajo de cargas suspendidas."'
      },
      {
        q: '¿Cómo se deben guiar las cargas durante el tendido, según el procedimiento de seguridad?',
        options: ['Con una sola soga y sin señalero', 'Con dos sogas y utilizando señalero', 'Únicamente con comunicación radial, sin sogas', 'Con una grúa automática sin intervención manual', 'Con tres sogas y dos señaleros'],
        correct: 1,
        explanation: 'El procedimiento indica: "Guiar las cargas con dos sogas; usar señalero."'
      },
      {
        q: 'En los cruces de calles, caminos, rutas o ferrocarriles durante el tendido, ¿qué protección se coloca y con qué ancho mínimo?',
        options: ['Pórticos de madera, con un ancho mínimo de 6 metros', 'Vallas metálicas, con un ancho mínimo de 3 metros', 'Cinta de peligro, sin ancho mínimo especificado', 'Mallas plásticas, con un ancho mínimo de 10 metros', 'Conos de seguridad únicamente, sin estructura de protección'],
        correct: 0,
        explanation: 'El procedimiento indica: "En los cruces de calle, caminos, rutas, ferrocarriles y líneas eléctricas y/o de telecomunicación se colocan protecciones consistentes en pórticos de madera de la suficiente altura como para pasar el obstáculo y de un ancho mínimo de 6 metros, para evitar daños y accidentes tanto en los conductores, como de la propiedad de terceros."'
      },
      {
        q: '¿Qué rango de tensión debe mantener el freno durante el tendido para garantizar que el cable no toque el piso?',
        options: ['Entre el 10% y el 30% de la tensión a máxima temperatura', 'Entre el 70% y el 100% de la tensión a máxima temperatura', 'Exactamente el 50% de la tensión nominal', 'No se especifica un rango, depende del operador', 'Entre el 100% y el 150% de la tensión nominal'],
        correct: 1,
        explanation: 'El procedimiento indica: "La tensión del freno deberá estar entre el 70% y el 100% de la tensión a máxima temperatura y deber ser suficiente para garantizar que el cable no toque el piso."'
      },
      {
        q: 'Durante el tendido a pulso en postes, ¿con qué elemento de seguridad debe contar el oficial que coloca las roldanas en las crucetas desde la guindola?',
        options: ['Arnés con doble cola de amarre', 'Chaleco salvavidas', 'Casco con visera facial', 'Guantes dieléctricos de clase 4', 'Protección respiratoria autónoma'],
        correct: 0,
        explanation: 'El procedimiento indica: "Un oficial provisto de arnés con doble cola de amarre en la guindola del camión con hidrogrúa, colocará las roldadas en las crucetas por donde se deslizará el cable."'
      },
      {
        q: '¿Cuál es la composición mínima de la cuadrilla de trabajo para el tendido de conductores LMT?',
        options: ['Un grupo no menor a seis personas: un Supervisor, un Operador de hidrogrúa, dos Oficiales y dos Ayudantes', 'Un grupo de tres personas: un Supervisor y dos Oficiales', 'Un grupo de diez personas incluyendo un Técnico en seguridad obligatorio', 'Un grupo no menor a cuatro personas sin Operador de hidrogrúa', 'No se especifica una composición mínima'],
        correct: 0,
        explanation: 'El procedimiento indica: "La cuadrilla de trabajo deberá estar constituida por un grupo no menor a seis (6) personas: Un (1) Supervisor, Un (1) Operador de hidrogrúa, Dos (2) Oficiales, Dos (2) Ayudantes."'
      },
      {
        q: '¿Ante qué condiciones climáticas deben suspenderse las maniobras de tendido, tensado y atado de conductor, y quién consensúa esa decisión?',
        options: ['Fuertes vientos, polvillo en suspensión, lluvias, truenos y/o relámpagos; decisión consensuada entre el Supervisor SSA, el Jefe de Obra y la Inspección del cliente', 'Solo ante lluvias intensas; decisión tomada únicamente por el Operador de hidrogrúa', 'Ante cualquier nube en el cielo; decisión del Administrativo de Logística', 'Solo de noche; decisión del Coordinador de Seguridad', 'Nunca se suspenden las maniobras por clima'],
        correct: 0,
        explanation: 'El procedimiento indica: "Las maniobras de tendido, tensado y atado de conductor, deberán ser suspendidas en caso de fuertes vientos, polvillo en suspensión, presencia de lluvias, truenos y/o relámpagos. Esta decisión será consensuada entre el Supervisor SSA, Jefe de Obra (o Supervisor) y la Inspección del cliente."'
      },
    ]
  },
  {
    id: 'log001',
    name: 'OPS-PO-LOG N° 001 - Selección de Choferes y Maquinistas de Logística',
    color: '#56bfb2',
    questions: [
      {
        q: '¿Qué aspectos se evalúan durante la evaluación práctica del postulante, además de su dominio técnico del equipo?',
        options: ['Únicamente la puntualidad del postulante', 'La correcta inspección preoperacional del equipo, el cumplimiento de las normas de seguridad y el uso de elementos de protección personal', 'Solo su experiencia laboral previa declarada en el CV', 'El nivel de estudios formales alcanzado', 'La antigüedad en licencia de conducir únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Durante esta etapa se evalúa de manera integral la capacidad del postulante, incluyendo la correcta inspección preoperacional del equipo, el cumplimiento de las normas de seguridad, el uso de elementos de protección personal, la conducta y actitud frente a la evaluación, así como el dominio técnico del equipo o vehículo a operar."'
      },
      {
        q: '¿Qué porcentaje mínimo de respuestas correctas se requiere para aprobar la evaluación teórica, vinculada a normas de seguridad y uso de equipos?',
        options: ['50%', '60%', '70%', '80%', '90%'],
        correct: 2,
        explanation: 'El procedimiento indica: "Esta instancia requiere un mínimo del 70% de respuestas correctas para su aprobación."'
      },
      {
        q: 'Para cada tipo de equipo o vehículo se establecen cuatro criterios específicos de evaluación práctica. ¿Cuántos de ellos deben cumplirse como mínimo para aprobar la instancia?',
        options: ['Uno', 'Dos', 'Tres', 'Los cuatro sin excepción', 'No se exige un mínimo de criterios'],
        correct: 2,
        explanation: 'El procedimiento indica: "Para cada tipo de equipo o vehículo se establecen cuatro criterios específicos de evaluación, definidos en el manual correspondiente, siendo necesario cumplir con al menos tres de ellos para considerar la instancia como aprobada."'
      },
    ]
  },
  {
    id: 'ob001',
    name: 'OPS-PO-OB Nº 001 - Trabajos de Excavacion',
    color: '#56bfbb',
    questions: [
      {
        q: '¿Qué altura de excavación se considera un espacio confinado según el procedimiento de Trabajos de Excavación?',
        options: ['Cuando supere 1.20 metros', 'Cuando supere 2 metros', 'Cuando supere 0.50 metros', 'Cuando supere 3 metros', 'Nunca se considera espacio confinado'],
        correct: 0,
        explanation: 'El procedimiento indica: "Cuando la excavación supere el 1.20 metros se considerará un espacio confinado."'
      },
      {
        q: '¿Qué distancia mínima debe mantener un operario respecto de una máquina excavadora en movimiento?',
        options: ['Un metro', 'Dos metros', 'Cinco metros', 'Diez metros', 'No hay distancia mínima establecida'],
        correct: 2,
        explanation: 'El procedimiento establece: "Ningún operario debe estar a menos de cinco metros de distancia de una máquina excavadora."'
      },
      {
        q: '¿Qué distancia mínima de seguridad debe respetarse entre el extremo del aguilón de la máquina y una línea eléctrica?',
        options: ['1 metro', '2 metros', '3 metros', '4 metros', '10 metros'],
        correct: 3,
        explanation: 'El procedimiento indica: "Distancia mínima del extremo del aguilón a la línea eléctrica es 4 metros."'
      },
      {
        q: '¿Qué rol tiene terminantemente prohibido ingresar a la excavación según el procedimiento?',
        options: ['El supervisor', 'El vigía', 'El maquinista', 'El jefe de obra', 'El técnico de SSA'],
        correct: 1,
        explanation: 'El procedimiento establece: "NOTA: QUEDA PROHIBIDO EL INGRESO DEL VIGIA A LA EXCAVACION."'
      },
      {
        q: '¿Cuál es el ángulo recomendado para las rampas de acceso cuando la profundidad de la excavación supera 1,2 metros?',
        options: ['Entre 5 y 10°', 'Entre 20 y 30°', 'Entre 45 y 60°', 'Entre 60 y 90°', 'No se requieren rampas'],
        correct: 1,
        explanation: 'El procedimiento indica: "se deberá colocar rampas de acceso las cuales deberán ser lisas y con un ángulo de entre 20 a 30°."'
      },
      {
        q: '¿Qué está terminantemente prohibido hacer en relación al acceso a una zanja según la Regla N°8?',
        options: ['Usar escaleras', 'Usar rampas escalonadas', 'Saltar hacia el interior de la zanja o de un extremo a otro', 'Usar bolsas de arena antideslizantes', 'Medir la profundidad con regla graduada'],
        correct: 2,
        explanation: 'El procedimiento establece: "REGLA N°8: Prohibido saltar hacia el interior de la zanja o de un extremo al otro e ingresar a la excavación."'
      },
      {
        q: '¿Qué se debe hacer si durante la excavación se detecta la presencia de restos fósiles?',
        options: ['Continuar normalmente la tarea', 'Detener los trabajos y dar aviso al cliente', 'Retirar los restos y continuar', 'Informar solo al finalizar la jornada', 'Cubrir los restos con tierra y seguir'],
        correct: 1,
        explanation: 'El procedimiento indica: "En caso de que durante la ejecución de la obra se detectará la presencia de restos fósiles, se procederá a detener los trabajos y se dará aviso al Cliente."'
      },
      {
        q: '¿Qué elemento de señalización y comunicación debe portar el vigía durante la excavación?',
        options: ['Radio portátil y chaleco azul', 'Chaleco reflectivo, cartel PARE/SIGA y silbato', 'Casco con linterna', 'Bandera roja únicamente', 'Megáfono'],
        correct: 1,
        explanation: 'El procedimiento indica: "Toda actividad de excavación dispondrá del vigía con chaleco reflectivo que asista al maquinista... Deberán estar alerta y con el cartel indicador de PARE/SIGA y el silbato."'
      },
      {
        q: '¿Con qué herramienta se debe excavar cuando se está cerca de una posible interferencia, según la Regla N°4?',
        options: ['Picadores', 'Pala mecánica sin supervisión', 'Solo la pala, con movimiento controlado y supervisión', 'Martillo neumático', 'Retroexcavadora a máxima velocidad'],
        correct: 2,
        explanation: 'El procedimiento indica: "REGLA N°4: Si estas cerca de una posible interferencia, la excavación se realizará utilizando SOLO LA PALA y no picadores. Con movimiento controlado y con presencia de supervisión y personal de seguridad."'
      },
      {
        q: '¿Qué se prohíbe respecto del ingreso a excavaciones con agua en su interior?',
        options: ['Se permite con autorización verbal', 'Queda terminantemente prohibido ingresar', 'Se permite con arnés', 'Se permite solo al vigía', 'Se permite si el agua es de lluvia'],
        correct: 1,
        explanation: 'El procedimiento establece: "Queda terminantemente prohibido ingresar a una excavación que contenga agua en su interior."'
      },
      {
        q: '¿A qué distancia mínima debe depositarse el material extraído del borde de la zanja?',
        options: ['0,5 metros', '1 metro', '2 metros', '5 metros', 'No hay distancia mínima'],
        correct: 2,
        explanation: 'El procedimiento indica: "El material extraído se mantendrá a una distancia mínima de 2 mts. del borde la zanja."'
      },
      {
        q: '¿Qué actitud está expresamente prohibida y penalizada hacia el personal que trabaja cerca de excavaciones?',
        options: ['Usar protección auditiva', 'Realizar bromas', 'Usar chaleco reflectivo', 'Hidratarse en horas de calor', 'Usar casco'],
        correct: 1,
        explanation: 'El procedimiento establece: "No está permitido realizar bromas al personal que se encuentra trabajando en cercanía a excavaciones, estas actitudes serán duramente penalizadas."'
      },
      {
        q: '¿Qué control adicional se debe realizar en trabajos de excavación superiores a 1,20 metros?',
        options: ['Medición de gases', 'Medición de ruido únicamente', 'Control de vibraciones del suelo', 'Medición de temperatura ambiente', 'No se requieren controles adicionales'],
        correct: 0,
        explanation: 'El procedimiento indica: "En trabajos de excavación superiores a 1.20 metros se deberá realizar medición de gases."'
      },
    ]
  },
  {
    id: 'ob002',
    name: 'OPS-PO-OB Nº 002 - Hormigonado',
    color: '#56bbbf',
    questions: [
      {
        q: 'Según el procedimiento de Hormigonado, ¿cuáles son algunos de los peligros/riesgos más significativos identificados en las etapas de hormigonado?',
        options: ['Solo riesgo eléctrico', 'Cortes, proyección de partículas, riesgo eléctrico, golpes, caídas, atrapamientos y contacto químico', 'Únicamente caídas a distinto nivel', 'Solo riesgo de incendio', 'Ninguno, es una tarea sin riesgos'],
        correct: 1,
        explanation: 'El procedimiento enumera: "Cortes con herramientas eléctricas / manuales. Proyección de Partículas. Riesgo Eléctrico. Golpes contra objetos. Caídas a distinto y al mismo nivel. Atrapamiento entre objetos o con equipos rotantes. Contacto e inhalación con productos químicos."'
      },
      {
        q: '¿Qué EPP se recomienda utilizar para evitar el contacto directo con el hormigón?',
        options: ['Guantes de látex solamente', 'Botas de goma con punteras, mameluco descartable respirable, guantes y lentes', 'Zapatillas de trabajo comunes', 'Solo casco', 'No se requiere EPP específico'],
        correct: 1,
        explanation: 'El procedimiento recomienda: "Evitar el contacto directo con el hormigón, utilizar botas de goma con punteras, mameluco descartable respirable, guantes, y lentes."'
      },
      {
        q: '¿A qué distancia mínima debe estacionarse el mixer del sitio de descarga, según las recomendaciones de seguridad?',
        options: ['Un metro', 'Dos metros', 'Cinco metros', 'Diez metros', 'No se especifica distancia'],
        correct: 1,
        explanation: 'El procedimiento indica: "Debe estacionarse a una distancia mínima de dos metros del sitio de descarga, y colocar los tacos para inmovilizar el camión."'
      },
      {
        q: '¿Qué se debe hacer durante las maniobras de retroceso del camión mixer?',
        options: ['Los operarios civiles pueden ingresar libremente', 'Los operarios no deben ingresar hasta que el vigía lo ordene', 'No es necesario un vigía', 'El chofer decide sin apoyo externo', 'Se debe detener el motor'],
        correct: 1,
        explanation: 'El procedimiento establece: "Durante las maniobras de retroceso los operarios civiles no deben ingresar hasta que el vigía lo ordene."'
      },
      {
        q: '¿Qué protección se debe proveer cuando existan excavaciones con riesgo de caída durante tareas de hormigonado?',
        options: ['Nada en particular', 'Pisaderas antideslizantes con barandas y punto de amarre del arnés', 'Solo cinta de peligro', 'Un cartel de advertencia', 'Iluminación adicional únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "se deberán proveer pisaderas antideslizantes con barandas que sirvan de protección contra caídas y punto de amarre del arnés con capacidad adecuada."'
      },
      {
        q: '¿Qué se debe controlar en los vehículos y herramientas con motor a explosión que trabajen en áreas clasificadas durante el hormigonado?',
        options: ['El nivel de combustible', 'El uso y estado del arresta llama', 'El color de la pintura', 'La antigüedad del vehículo', 'No se requiere ningún control'],
        correct: 1,
        explanation: 'El procedimiento señala: "Controlar siempre el uso y estado del arresta llama de los vehículos y herramientas con motor a explosión."'
      },
      {
        q: '¿Qué se debe hacer cuando las condiciones climáticas no sean adecuadas para movilizar el mixer o manipular tablas con riesgo de caídas?',
        options: ['Continuar la tarea con mayor cuidado', 'Detener las actividades conforme a la política de Suspensión de Tareas', 'Acelerar el trabajo para terminar antes', 'Reducir el personal pero seguir trabajando', 'No existe ninguna disposición al respecto'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cuando las condiciones climáticas no sean las adecuadas para realizar la actividad o movilizar el mixer, manipular tablas o con riesgos de caídas, se deberán detener las actividades conforme a la política de Suspensión de Tareas."'
      },
      {
        q: '¿Cómo se debe operar la canaleta de descarga del mixer para evitar accidentes?',
        options: ['Con contacto directo permanente', 'Evitando el contacto directo para evitar cortes y atrapamientos', 'Solo con una mano', 'Sin supervisión', 'Utilizando guantes de tela comunes'],
        correct: 1,
        explanation: 'El procedimiento indica: "La maniobra de la canaleta de descarga debe ser operada evitando el contacto directo para evitar cortes y atrapamientos."'
      },
    ]
  },
  {
    id: 'ob004',
    name: 'OPS-PO-OB Nº 004 - Malla de PAT y PCDA',
    color: '#56b2bf',
    questions: [
      {
        q: '¿Qué responsabilidad de seguridad tiene el Técnico en Seguridad según el procedimiento de Malla de PAT y PCDA?',
        options: ['Realizar la construcción de la puesta a tierra', 'Realizar la inspección de los lugares de trabajo para identificar posibles riesgos o desvíos', 'Confeccionar los registros de calidad', 'Aprobar los planos de ingeniería', 'Supervisar la aplicación del procedimiento'],
        correct: 1,
        explanation: 'El procedimiento indica que el Técnico en Seguridad debe: "Realizar la inspección de los lugares de trabajo para identificar posibles riesgos o desvíos asociados al sistema de gestión de la empresa."'
      },
      {
        q: '¿Con qué herramienta está prohibido cortar el cable de cobre desnudo de la malla de puesta a tierra, debiendo usarse en su lugar una tijera cortacables?',
        options: ['Pinza hidráulica', 'Arco de sierra', 'Cuchillo', 'Tenaza', 'Guillotina manual'],
        correct: 1,
        explanation: 'El procedimiento indica: "El corte se realizará con tijera cortacables en buen estado, evitándose el uso del arco de sierra."'
      },
      {
        q: '¿Con qué equipos se debe descargar y posicionar la bobina de cable de cobre para el tendido de la malla de PAT?',
        options: ['Manualmente entre dos personas', 'Empleando una hidrogrúa o un auto elevador', 'Con una carretilla', 'Con un torno manual', 'Arrastrándola por el suelo'],
        correct: 1,
        explanation: 'El procedimiento indica: "La descarga y posicionamiento de la misma se realizará empleando una hidrogrúa o un auto elevador."'
      },
      {
        q: '¿Cuál es el valor máximo habitualmente permitido para la resistencia de la malla de puesta a tierra, según el procedimiento?',
        options: ['1 Ohm', '5 Ohms', '50 Ohms', '100 Ohms', '500 Ohms'],
        correct: 1,
        explanation: 'El procedimiento indica: "se verifican que los valores de PAT estén por debajo del máximo permitido para estas instalaciones (generalmente 5 Ohms)."'
      },
    ]
  },
  {
    id: 'ob005',
    name: 'OPS-PO-OB Nº 005 - Montaje de Equipos de Maniobra Electrica',
    color: '#56aabf',
    questions: [
      {
        q: '¿Qué responsabilidad de seguridad cumple el Técnico en Seguridad en el montaje de equipos de maniobra eléctrica?',
        options: ['Realizar el cableado de los equipos', 'Realizar la inspección de los lugares de trabajo para identificar posibles riesgos y dejar registro', 'Ajustar los bulones según tabla de torque', 'Definir la posición de la hidrogrúa', 'Montar los transformadores'],
        correct: 1,
        explanation: 'El procedimiento indica que el Técnico en Seguridad debe: "Realizar la inspección de los lugares de trabajo para identificar posibles riegos y dejar registro de resultados obtenidos."'
      },
      {
        q: '¿Quién debe asistir al operador de la hidrogrúa durante el montaje del interruptor, indicando la posición del equipo?',
        options: ['El jefe de obra', 'Un señalero competente', 'El responsable de calidad', 'Cualquier operario disponible', 'No se requiere asistencia'],
        correct: 1,
        explanation: 'El procedimiento indica: "El operador de la hidrogrúa maniobrará la carga, asistido por un señalero competente, indicando la posición del interruptor en su base correspondiente."'
      },
      {
        q: '¿Qué elementos se usan para eslingar el transformador de servicios auxiliares, evitando dañar aisladores y terminales?',
        options: ['Cadenas metálicas', 'Cáncamos de izaje', 'Sogas comunes', 'Ganchos improvisados', 'Alambre'],
        correct: 1,
        explanation: 'El procedimiento indica: "El transformador de servicios auxiliares deberá eslingarse desde los cáncamos de izaje, prestando especial atención de no producir daños en aisladores, terminales de conexionado u otras partes."'
      },
      {
        q: '¿Con qué elemento se debe eslingar al seccionador o interruptor para evitar el vuelco y desequilibrio del equipamiento?',
        options: ['Cadenas de acero', 'Fajas con ataduras de soga en forma horizontal', 'Ganchos simples', 'Eslingas metálicas rígidas', 'Cables de cobre'],
        correct: 1,
        explanation: 'El procedimiento indica: "deberán eslingarse desde las patas a nivel de la caja de comando, cerrando las fajas a nivel de los aisladores (contacto inferior) mediante ataduras de soga en forma horizontal dando vuelta alrededor del aparato para evitar el vuelco y desequilibrio del equipamiento."'
      },
    ]
  },
  {
    id: 'ob006',
    name: 'OPS-PO-OB Nº 006 - Tendido de Conductores MT y BT',
    color: '#56a2bf',
    questions: [
      {
        q: '¿Qué responsabilidad de seguridad tiene el Técnico en Seguridad en el tendido de conductores MT y BT?',
        options: ['Tender los conductores', 'Realizar la inspección de los lugares de trabajo para identificar posibles riesgos. Registrar resultados', 'Realizar el conexionado de terminales', 'Aprobar los planos de ingeniería', 'Indentar los terminales'],
        correct: 1,
        explanation: 'El procedimiento indica que el Técnico en Seguridad debe: "Realizar la inspección de los lugares de trabajo para identificar posibles riesgos. Registrar resultados."'
      },
      {
        q: '¿En qué condición se permite el corte de conductores con sierra, según el procedimiento?',
        options: ['Nunca, está prohibido', 'Solo si lo realizan dos personas sobre banco de trabajo', 'Solo con supervisión del jefe de obra', 'Solo en horario diurno', 'Sin ninguna restricción'],
        correct: 1,
        explanation: 'El procedimiento indica: "Sólo se permitirá el corte con sierra, si lo realizan dos personas sobre banco de trabajo."'
      },
      {
        q: '¿Qué precaución se debe tomar al cortar los conductores para evitar daños en sus extremos?',
        options: ['Ninguna en particular', 'Evitar el florecimiento del conductor en sus extremos', 'Cortar en ángulo de 45°', 'Usar guantes de algodón', 'Cortar siempre en horario nocturno'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se tomarán las precauciones pertinentes a fin de evitar el florecimiento del conductor en sus extremos."'
      },
    ]
  },
  {
    id: 'ob007',
    name: 'OPS-PO-OB Nº 007 - Montaje de Sistemas de Iluminación Permanente',
    color: '#569abf',
    questions: [
      {
        q: '¿Qué responsabilidad de seguridad tiene el Técnico en Seguridad en el montaje de sistemas de iluminación permanente?',
        options: ['Montar las columnas de iluminación', 'Realizar la inspección de los lugares de trabajo para identificar posibles riegos. Registrar resultados', 'Realizar el conexionado de puesta a tierra', 'Nivelar la columna', 'Aprobar el plano de montaje'],
        correct: 1,
        explanation: 'El procedimiento indica que el Técnico en Seguridad debe: "Realizar la inspección de los lugares de trabajo para identificar posibles riegos. Registrar resultados."'
      },
      {
        q: '¿Con qué equipo se realiza el posicionamiento y montaje de las columnas de iluminación?',
        options: ['Grúa de gran porte exclusivamente', 'Una hidrogrúa acorde a las dimensiones de la columna', 'Montacargas manual', 'Winche portátil', 'Elevación manual entre operarios'],
        correct: 1,
        explanation: 'El procedimiento indica: "El posicionamiento y montaje de las columnas se realizará con una hidrogrúa acorde a las dimensiones de la columna, observando las indicaciones referidas al izaje de cargas."'
      },
      {
        q: '¿Con qué equipo se debe montar un reflector de iluminación cuando la columna es de tipo fija (no rebatible)?',
        options: ['Se sube sin protección por la columna', 'Mediante la utilización de una guindola y/o elevadores aprobados', 'Con una escalera de mano común', 'A nivel del suelo siempre', 'Con un dron'],
        correct: 1,
        explanation: 'El procedimiento indica: "Si la columna es fija, el montaje de los reflectores se realizará mediante la utilización de una guindola y/o elevadores aprobados."'
      },
    ]
  },
  {
    id: 'ob011',
    name: 'OPS-PO-OB Nº 011 - Montaje y Desmontaje de Cañerías, Accesorios y Válvulas',
    color: '#5692bf',
    questions: [
      {
        q: '¿Qué se prohíbe hacer con los guantes de alto impacto durante el cambio de posición de volante y caja reductora de válvulas?',
        options: ['Usarlos siempre', 'Sacárselos y colocar los dedos entre los agujeros', 'Lavarlos entre tareas', 'Guardarlos en la caja de herramientas', 'Reemplazarlos cada semana'],
        correct: 1,
        explanation: 'El procedimiento establece: "Se prohíbe sacarse los guantes de alto impacto y colocar los dedos entre los agujeros. Ningún operario debe exponerse a la línea de fuego de la maniobra."'
      },
      {
        q: '¿Qué elemento se debe utilizar para eslingar las válvulas durante la bajada, evitando dañar la eslinga y el giro de la pieza?',
        options: ['Cadenas sin protección', 'Grilletes desde los cáncamos de izaje, o por el cuerpo con almohadillas y nudo corredizo', 'Sogas comunes sin protección', 'Ganchos simples', 'Cinta adhesiva'],
        correct: 1,
        explanation: 'El procedimiento indica: "las válvulas que deban bajarse se deben eslingar desde los cáncamos de izaje con grilletes o hacerlo por el cuerpo colocando almohadillas para evitar el daño de la eslinga y siempre con nudo corredizo."'
      },
      {
        q: '¿Qué reglas de vida se mencionan como asociadas a bridar extremos de cañería sostenidos por medios de izaje?',
        options: ['Regla N°1 y N°2', 'Regla N°5 Área Proyección y Contacto y Regla N°6 Cargas Suspendidas', 'Regla N°3 Espacios Confinados', 'No existen reglas de vida asociadas', 'Regla N°10 únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "esto no asegura que quede alineado y que se este bridando sin tensiones, además que se expone al operario a la línea de fuego de ser golpeado por objetos en suspensión, violación a la regla de vida de Regla N° 5 Área Proyección y Contacto y Regla N° 6 Cargas Suspendidas."'
      },
      {
        q: '¿Qué riesgos significativos asociados a la tarea de bridado menciona el procedimiento?',
        options: ['Solo riesgo eléctrico', 'Atrapamientos, posturas forzadas, golpes, sobreesfuerzo, proyecciones, vibraciones y caídas', 'Únicamente riesgo de ruido', 'Solo riesgo químico', 'No existen riesgos significativos'],
        correct: 1,
        explanation: 'El procedimiento enumera: "Atrapamientos / aprisionamientos. Posturas forzadas. Golpes con herramientas y objetos. Trabajo repetitivo / Sobreesfuerzo. Proyecciones/caída de objetos. Vibraciones. Liberación de energía no planificada... Caídas al mismo y distinto nivel."'
      },
      {
        q: '¿Dónde debe estar ubicado el compresor neumático de las bombas hidráulicas usadas para torque en áreas clasificadas?',
        options: ['Dentro del área clasificada', 'Fuera del área clasificada y aguas arriba de cualquier venteo', 'En cualquier posición indistintamente', 'Sobre la cañería a presurizar', 'No se especifica ubicación'],
        correct: 1,
        explanation: 'El procedimiento indica: "Las bombas hidráulicas con accionamiento eléctrico no son antiexplosivas; en caso de utilizar una neumática el compresor debe estar fuera del área clasificada y aguas arriba de cualquier venteo en caso de perdidas."'
      },
      {
        q: '¿A qué altura del piso se deben colocar las cadenas o cinta de peligro para delimitar el área de trabajo antes del montaje de accesorios?',
        options: ['A 20 centímetros', 'A 50 centímetros', 'A 80 centímetros', 'A 1,5 metros', 'A nivel del piso'],
        correct: 2,
        explanation: 'El procedimiento indica: "delimitar el área de trabajo mediante elementos de señalización, colocar las cadenas o cinta de peligro a ochenta centímetros del piso para que sea una barrera visible."'
      },
      {
        q: '¿Cómo se debe sujetar y posicionar el cuerpo al operar llaves hidráulicas de torque, según las recomendaciones del procedimiento?',
        options: ['Con una sola mano y de espaldas a la cañería', 'Con la espalda recta, sujetando desde la agarradera y manteniendo tres puntos de apoyo', 'Sentado sobre la cañería', 'Sin preocuparse por la postura', 'Con los pies juntos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para operar las llaves hidráulicas se debe mantener la espalda recta, sujetar desde la agarradera del flexible hidráulico, para asegurar que las manos no se exponen a la línea de fuego y atrapamiento... Mantener siempre tres puntos de apoyo."'
      },
      {
        q: '¿Qué EPP se recomienda utilizar para la actividad de montaje y torque de uniones bridadas?',
        options: ['Solo casco', 'Protección ocular (antiparras), guantes de alto impacto y protección auditiva', 'Únicamente guantes de algodón', 'Sandalias de seguridad', 'No se requiere EPP específico'],
        correct: 1,
        explanation: 'El procedimiento indica: "Utilizar los EPP´s recomendados para la actividad y el entorno. El mameluco debe ser del talle del trabajador nunca muy apretado o muy holgado. Utilizar protección ocular antiparras, guantes de alto impacto, protección auditiva."'
      },
      {
        q: '¿Qué técnica se recomienda aplicar para verificar los riesgos del entorno en espacios reducidos?',
        options: ['La técnica de las "6A" (arriba, abajo, adelante, atrás, izquierda y derecha)', 'Solo mirar hacia adelante', 'La técnica del "3 por 3"', 'No se recomienda ninguna técnica', 'Cerrar los ojos y escuchar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Verificar los riesgos del entorno, en espacio reducidos y presencia de estructuras/cables/sogas/elementos sueltos en los alrededores piso, laterales y arriba de la cabeza. Aplicar la técnica de las “6A” (Arriba, abajo, adelante, atrás, a la izquierda y a la derecha)."'
      },
      {
        q: '¿Qué se debe hacer ante una pérdida en cañerías durante la prueba hidrostática, en relación al reapriete de tuercas?',
        options: ['Reapretar inmediatamente la tuerca con pérdida', 'No se debe reapretar presurizado, ya que puede aflojar otra diametralmente y producir mayor pérdida', 'Aumentar la presión para sellar la fuga', 'Ignorar la pérdida hasta finalizar la prueba', 'Golpear la brida con martillo'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el caso de perdidas en cañerías en servicio o durante prueba hidrostática no se debe reapretar presurizado, cuando se ajusta o aprieta una tuerca ésta comprime la junta y como reacción afloja otra/s tuerca/s diametralmente, que puede producir una mayor perdida con daños sobre la persona y/o instalaciones."'
      },
      {
        q: '¿Qué credencial debe tener actualizada el personal de montaje según las responsabilidades del procedimiento?',
        options: ['Solo el registro de manejo', 'La credencial de habilitación de prácticas seguras de montaje, izaje, torque y prueba hidrostática', 'El certificado de primeros auxilios únicamente', 'Ninguna credencial es requerida', 'El carnet de conducir profesional'],
        correct: 1,
        explanation: 'El procedimiento establece que el personal de montaje: "Debe tener actualizada la credencial de habilitación de prácticas seguras de montaje, izaje, torque y prueba hidrostática de cañerías en planta."'
      },
      {
        q: '¿Qué debe hacerse antes de iniciar el desmontaje de cañerías fuera de operación en relación a los remanentes de líquido?',
        options: ['Dejarlos escurrir libremente sobre el piso', 'Prever bateas de contención y limpiar/asegurar que no queden remanentes para evitar caídas y atmósfera explosiva', 'Ignorarlos si son pocos', 'Quemarlos directamente', 'Esperar a que se evaporen'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deberá prever bateas de contención en cantidad suficiente... Antes de iniciar cualquier actividad se deberán limpiar y asegurar que no quedan remanentes en el piso para evitar caídas y ensuciamiento innecesario además de generar una atmosfera explosiva."'
      },
    ]
  },
  {
    id: 'ob013',
    name: 'OPS-PO-OB Nº 013 - Montaje de Equipos Mecánicos',
    color: '#5689bf',
    questions: [
      {
        q: '¿Qué debe verificarse respecto de las grúas y operadores antes de realizar el izaje de equipos mecánicos?',
        options: ['No se requiere ninguna verificación', 'Se chequearán los certificados de habilitación de grúas, operador de grúas y elementos de izaje vigentes', 'Solo se verifica la antigüedad del equipo', 'Basta con la experiencia del operador', 'Se verifica solo el color de la grúa'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se chequearán los certificados de habilitación de grúas, operador de grúas y elementos e izaje. Estos documentos se deberán encontrar vigentes y disponibles ante auditorias."'
      },
      {
        q: '¿Qué se debe corroborar antes del izaje del equipo mecánico en relación a los puntos de anclaje?',
        options: ['Nada, se iza directamente', 'La existencia de soportes y puntos de anclaje que vincularán las riendas cuando el equipo sea montado en altura', 'Solo el color de pintura del equipo', 'El peso aproximado a ojo', 'La marca del fabricante únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Previo al izaje del equipo, se deberá corroborar la existencia de los soportes correspondientes a dimensiones y preso, como asimismo los puntos de anclaje que vincularán las riendas... toda vez que el equipo sea montado en altura."'
      },
    ]
  },
  {
    id: 'ob014',
    name: 'OPS-PO-OB Nº 014 - Aplicación de Revestimiento Exterior',
    color: '#5681bf',
    questions: [
      {
        q: '¿Qué compone el sistema de aire de respiración para el operario durante el chorreado abrasivo según el procedimiento?',
        options: ['Solo una máscara de tela', 'Compresor, Pulmón, Trampa de agua, Filtro de carbón activado, manguera y máscara para operario', 'Un ventilador portátil únicamente', 'No se menciona ningún sistema de respiración', 'Un tanque de oxígeno comprimido'],
        correct: 1,
        explanation: 'El procedimiento indica: "5.1.2-Sistema de aire de respiración. Este sistema se compone de: Compresor, Pulmón, Trampa de agua, Filtro de carbón activado, manguera de 1/4 ¨ y máscara para operario."'
      },
      {
        q: '¿Qué responsabilidad tiene el Responsable de Seguridad según el procedimiento de Aplicación de revestimiento exterior?',
        options: ['Aplicar la pintura directamente', 'Realizar las evaluaciones de riesgos e impacto y mantener actualizado el listado de peligros', 'Comprar los materiales de pintura', 'Medir el espesor de película seca', 'Firmar los certificados de calidad únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica que el Responsable de Seguridad debe: "Realizar las evaluaciones de riesgos e impacto. Mantener actualizado el listado de peligros del proyecto."'
      },
      {
        q: '¿Con qué material se realiza el chorreado de preparación de superficie antes de aplicar el revestimiento?',
        options: ['Granalla de acero únicamente', 'Arena silícea seca proyectada con picos venturi', 'Agua a presión', 'Esponja abrasiva manual', 'Chorro de vapor'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se efectuará un chorreado con arena silícea seca, la cual será proyectada con picos venturi de 8 a 11.3 mm y a una presión de 7 kg/cm2."'
      },
    ]
  },
  {
    id: 'ob016',
    name: 'OPS-PO-OB Nº 016 - Prueba Hidráulica de Piping',
    color: '#5679bf',
    questions: [
      {
        q: '¿Qué debe suceder con el personal cercano a la cañería bajo presión durante la prueba de resistencia de la prueba hidráulica?',
        options: ['Puede acercarse cualquier persona de la obra', 'Solo se permitirá cerca al personal abocado a la misma', 'No hay restricciones de acceso', 'Se permite el acceso de visitantes', 'Solo se restringe el acceso a vehículos'],
        correct: 1,
        explanation: 'El procedimiento indica: "por razones de seguridad durante la prueba de resistencia, solamente se permitirá cerca de la cañería bajo presión, al personal abocado a la misma."'
      },
      {
        q: '¿Qué requisito de capacitación debe cumplir el personal afectado a la prueba hidráulica, según el punto 5.14 Seguridad?',
        options: ['No requiere capacitación', 'Debe estar capacitado de acuerdo a la charla de inducción previa a la tarea, dejando registro', 'Solo necesita experiencia previa', 'Basta con instrucciones verbales del día', 'Se capacita después de la prueba'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todo el personal afectado a la prueba hidráulica estará capacitado para dicha operación de acuerdo a la charla de inducción previa a la tarea (se dejará registro de la misma)."'
      },
      {
        q: '¿Qué documento de autorización se debe contar antes de realizar la prueba hidráulica, según el punto de Seguridad?',
        options: ['No se requiere ningún permiso', 'El o los permisos de trabajo correspondientes', 'Solo la firma del cliente', 'Un seguro de responsabilidad civil', 'La factura del proveedor de agua'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deberá contar con el o los permiso de trabajo correspondiente."'
      },
      {
        q: '¿Qué se debe verificar respecto de personas ajenas a la tarea durante la prueba hidráulica?',
        options: ['Que puedan observar libremente', 'Que no haya personas ajenas a este tipo de tareas cerca del área de prueba', 'Que usen casco si se acercan', 'No se menciona ninguna restricción', 'Que se ubiquen a 1 metro de distancia'],
        correct: 1,
        explanation: 'El procedimiento indica: "verificar que no hallan personas ajenas a este tipo de tareas cerca del área de prueba."'
      },
      {
        q: '¿Qué se debe señalizar durante la ejecución de la prueba hidráulica?',
        options: ['Nada en particular', 'El trayecto sometido a la prueba y los puntos de máximo riesgo', 'Solo el inicio del trayecto', 'Únicamente las válvulas', 'El camino de acceso de vehículos'],
        correct: 1,
        explanation: 'El procedimiento indica: "se debe colocar la señalización del trayecto sometido a dicha prueba, como así también en los puntos de máximo riesgo."'
      },
      {
        q: '¿Qué deben tener todos los operarios durante la prueba hidráulica, según las recomendaciones de seguridad?',
        options: ['Solo indumentaria de trabajo común', 'Los elementos de protección personal necesarios para dicha prueba', 'Un teléfono celular encendido', 'Documentación de identidad visible', 'Ninguno de los anteriores'],
        correct: 1,
        explanation: 'El procedimiento indica: "todos los operarios deben contar con los elementos de protección personal necesarios para dicha prueba."'
      },
    ]
  },
  {
    id: 'ob018',
    name: 'OPS-PO-OB Nº 018 - Ensayos y Pruebas',
    color: '#5671bf',
    questions: [
      {
        q: '¿Qué certificación debe poseer como mínimo el personal que opera los equipos radiográficos en los ensayos de gammagrafía industrial?',
        options: ['Certificación Nivel I según IRAM 9712 y autorización personal para uso de materiales radioactivos de la Autoridad Regulatoria Nuclear', 'Solo el carnet de conducir vehículos de carga', 'Una capacitación interna de OPS SRL sin validación externa', 'El título de ingeniero mecánico', 'No se requiere ninguna certificación especial'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los equipos radiográficos serán operados por personal Nivel I “IRAM 9712“ y con su respectiva “autorización personal para uso de materiales radioactivos“ emitida por la AUTORIDAD REGULATORIA NUCLEAR como mínimo."'
      },
      {
        q: '¿Qué elementos mínimos de radioprotección deben contar los operadores durante el gammagrafiado industrial?',
        options: ['Colimador, Geiger, alarma sónica, dosímetro óptico, dosímetro de lectura diferida tipo film y blindaje adecuado', 'Solo casco y botines de seguridad', 'Guantes de látex y barbijo quirúrgico', 'Un extintor portátil únicamente', 'Protector auditivo y gafas de sol'],
        correct: 0,
        explanation: 'El procedimiento indica: "Contaran como mínimo los siguientes elementos de radioprotección, colimador, Geiger, alarma sónica, dosímetro óptico dosímetro de lectura diferida del tipo del film y utilizar un adecuado blindaje para reducir lo más posible la tasa de dosis."'
      },
      {
        q: 'Antes de comenzar la exposición radiológica en una gammagrafía, ¿qué debe hacerse con el personal de obra?',
        options: ['Dar aviso a todo el personal de obra sobre las tareas a realizar y verificar que la zona de trabajo esté despejada', 'No es necesario avisar si la tarea es breve', 'Solo avisar al jefe de obra', 'Suspender el suministro eléctrico de toda la planta', 'Retirar únicamente al personal de calidad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Antes de comenzar con la exposición radiológica deberá dar aviso a todo el personal de obra sobre todas las tareas a realizar para asegurar que todos estén en conocimiento de las tareas de gammagrafía. Luego de verificar que la zona de trabajo se encuentre despejada se realizara la exposición."'
      },
      {
        q: 'Ante una situación de emergencia durante el gammagrafiado (por ejemplo pérdida de control de la fuente), ¿qué se debe portar en todos los casos durante el rescate de la fuente?',
        options: ['Un medidor Geiger-Müller y dosímetro personal', 'Un extintor de CO2 solamente', 'Un arnés de seguridad para trabajo en altura', 'Un detector de gases combustibles', 'Guantes de cuero y casco dieléctrico'],
        correct: 0,
        explanation: 'El procedimiento indica: "Portar en todos los casos un medidor Geiger-Müller y dosímetro personal."'
      },
      {
        q: 'Según el procedimiento, ¿cómo se debe manipular la fuente radioactiva durante el rescate ante una emergencia de gammagrafiado?',
        options: ['No colocar la fuente con las manos, utilizando manipuladores a distancia tipo telepinza y, de ser necesario, granallas de plomo', 'Tomarla directamente con guantes de cuero reforzado', 'Empujarla con una herramienta metálica común', 'Dejarla en el lugar hasta que se enfríe', 'Utilizar únicamente una pinza plástica'],
        correct: 0,
        explanation: 'El procedimiento indica: "No colocar la fuente con sus manos, utilizar para ello manipuladores a distancia tipo telepinza y en casos que sean necesarios granallas de plomo."'
      },
      {
        q: 'Durante la prueba hidráulica/neumática de cañerías, ¿cuál es la distancia de seguridad recomendada entre el sistema de cañerías a ensayar y las personas o instalaciones?',
        options: ['15 metros', '1 metro', '3 metros', '50 metros', 'No se requiere distancia de seguridad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Distancia de seguridad: es la distancia mínima entre el sistema de cañerías a ensayar y las personas o instalaciones, al fin de evitar accidentes por roturas de al componente del sistema de cañerías. Distancia recomendada 15 metros."'
      },
      {
        q: 'En las pruebas neumáticas, ¿qué rango de distancia de seguridad debe respetarse y qué se debe hacer si el área de trabajo no lo permite?',
        options: ['De 15 a 30 metros, y si no es posible se deben colocar barreras con muros de hormigón, placas y parantes de madera o equipos pesados', 'De 1 a 2 metros, sin necesidad de barreras adicionales', 'No existe una distancia definida para pruebas neumáticas', 'De 100 a 150 metros en todos los casos', 'Solo se requiere cinta de peligro amarilla'],
        correct: 0,
        explanation: 'El procedimiento indica: "En pruebas neumáticas la distancia será de 15 metros a 30 metros, si el área de trabajo no permite estas distancias, se realizarán barreras usando. o muros de hormigón. o placas y parantes de maderas. o equipos pesados que sirvan como tal."'
      },
      {
        q: 'Durante la ejecución de una prueba hidráulica o neumática, ¿dónde está prohibido ubicarse al personal?',
        options: ['En la línea de fuego, área de posible proyección de uniones bridadas o tapones', 'A más de 50 metros del lugar de prueba', 'Dentro de la oficina de obra', 'En cualquier lugar, no existe restricción de ubicación', 'Únicamente detrás del camión de bombeo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Ninguna persona durante la ejecución de la PH o PN deberá ubicarse en la línea de fuego (área de posible proyección. Uniones bridadas, tapones) y cuando no sea posible mantener la distancia de seguridad propuesta, se deberán colocar las barreras físicas correspondientes."'
      },
      {
        q: '¿En qué condición operativa está prohibido ejecutar una prueba hidráulica o neumática según este procedimiento?',
        options: ['Cuando se estén desarrollando operaciones simultáneas (SIMOP)', 'Cuando haya más de dos operarios presentes', 'Los días de lluvia leve', 'Durante el turno nocturno exclusivamente', 'Cuando la temperatura ambiente supere los 30°C'],
        correct: 0,
        explanation: 'El procedimiento indica: "Esta actividad no podrá ser ejecutada cuando en operaciones simultaneas SIMOP."'
      },
      {
        q: 'Antes de iniciar cualquier prueba de presión, ¿qué debe asegurar el Inspector a cargo respecto del personal involucrado?',
        options: ['Que estén familiarizados con los procedimientos de trabajo y de seguridad, incluyendo comunicaciones y disponibilidad de equipos de protección', 'Que todos usen el mismo uniforme', 'Que hayan almorzado antes de iniciar', 'Que tengan más de 10 años de antigüedad en la empresa', 'Que hayan firmado la planilla de asistencia únicamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Antes de comenzar cualquier prueba de presión, el Inspector a cargo se asegurará que todas las personas involucradas en la realización de la prueba estén familiarizadas con los procedimientos de trabajo y de seguridad."'
      },
      {
        q: '¿Qué elementos de seguridad deben estar disponibles durante la realización de pruebas de presión según las recomendaciones del procedimiento?',
        options: ['Protectores oculares, dispositivos de protección auditiva, cascos, botiquines de primeros auxilios y extinguidores de incendio', 'Solamente un botiquín de primeros auxilios', 'Guantes de látex descartables', 'Un megáfono para dar órdenes', 'Chalecos salvavidas'],
        correct: 0,
        explanation: 'El procedimiento indica: "Disponibilidad de equipos de seguridad adecuados: • Protectores oculares • Dispositivos de protección auditiva • Cascos • Botiquines de primeros auxilios • Extinguidores de incendio".'
      },
      {
        q: '¿Por qué se debe advertir al personal antes de efectuar la prueba de presión sobre la cañería?',
        options: ['Por los posibles movimientos violentos que puede experimentar la cañería antes de efectuarse la prueba de presión', 'Porque puede haber corte de energía eléctrica', 'Porque se debe pagar un seguro adicional', 'Porque se reducirá el horario de almuerzo', 'No se requiere ninguna advertencia previa'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se debe advertir al personal que integra el equipo de trabajo de los posibles movimientos violentos que puede experimentar la cañería antes de efectuarse la prueba de presión, y se mantiene al público en general a una distancia prudencial del tramo que se esté probando."'
      },
      {
        q: 'Durante el pasaje de metanol para el secado de cañerías, ¿por qué se intercala el metanol entre baches de gas inerte?',
        options: ['Para asegurar un porcentaje de oxígeno menor al tenor máximo admisible y evitar la formación de mezcla explosiva', 'Para acelerar el proceso de limpieza mecánica', 'Para abaratar costos del gas inerte', 'Para facilitar el etiquetado de las muestras', 'Porque así lo exige la coloración del producto'],
        correct: 0,
        explanation: 'El procedimiento indica: "El bache de gas inerte a cada uno de los lados del metanol tiene por finalidad asegurar un porcentaje de oxígeno menor al tenor máximo admisible, evitándose de esta manera la formación de mezcla explosiva."'
      },
      {
        q: '¿Qué medidas de seguridad específicas exige el procedimiento para el manipuleo de la solución metanol-agua?',
        options: ['Tanques adecuados para atrapar la mezcla, medidas de protección contra incendio en ambos extremos de la línea y bombas a prueba de explosión', 'Uso de guantes de látex únicamente', 'Ninguna medida adicional, es un producto inocuo', 'Solo ventilación natural del área', 'Uso de barbijo quirúrgico'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deben tomar medidas de protección contra incendio en ambos extremos de la línea, ya que la mezcla aire - metanol puede ser explosiva. Se deben utilizar bombas a prueba de explosión en todas las etapas de la operación."'
      },
    ]
  },
  {
    id: 'ob021',
    name: 'OPS-PO-OB Nº 021 - Armado de Tanques',
    color: '#5669bf',
    questions: [
      {
        q: '¿Qué documento de análisis de riesgo debe confeccionarse y validarse previo al inicio de los trabajos de armado de tanques?',
        options: ['El ARO (análisis de riesgo operativo)', 'Un plano as-built', 'Un certificado de calibración de instrumentos', 'Un informe de ensayo de tracción', 'Una planilla de control dimensional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Confección y validación de ARO (análisis de riesgo operativo) junto al mismo se adjuntará detalle de todas las tareas contempladas en el presente procedimiento."'
      },
      {
        q: '¿Qué se debe habilitar al comenzar las actividades de armado de tanques, según las consideraciones generales de seguridad?',
        options: ['El permiso general de trabajo', 'El permiso de conducir del operador de grúa únicamente', 'El certificado de garantía del tanque', 'El remito de materiales', 'El acta de recepción final de obra'],
        correct: 0,
        explanation: 'El procedimiento indica: "Generación de permisos de trabajo: -Habilitación de permiso general de trabajo al comenzar las actividades."'
      },
      {
        q: '¿Qué debe definirse y difundirse a todo el personal vinculado a la obra en caso de emergencia?',
        options: ['El punto de reunión en caso de emergencia', 'El horario de almuerzo', 'El cronograma de pagos', 'El listado de proveedores', 'El plan de marketing del proyecto'],
        correct: 0,
        explanation: 'El procedimiento indica: "-Definición de punto de reunión en caso de emergencia y difusión a todo el personal vinculado a la obra."'
      },
      {
        q: '¿Qué restricción de acceso se establece al señalizar y sectorizar las áreas de trabajo durante el armado de tanques?',
        options: ['No se permitirá el acceso a personal que no tenga responsabilidad en los trabajos a realizar', 'Solo pueden acceder los visitantes del cliente', 'El acceso es libre para todo el personal de la obra', 'Solo se restringe el acceso los fines de semana', 'Se permite el acceso solo a vehículos livianos'],
        correct: 0,
        explanation: 'El procedimiento indica: "-Señalizar y sectorizar las diferentes áreas de trabajo No se permitirá el acceso a personal que no tenga responsabilidad en los trabajos a realizar."'
      },
      {
        q: '¿Qué se debe verificar respecto de los equipos de izaje y accesorios antes del armado de tanques?',
        options: ['Que estén en óptimas condiciones', 'Que sean de color amarillo', 'Que tengan menos de un año de antigüedad', 'Que hayan sido importados', 'Que estén pintados con la marca del cliente'],
        correct: 0,
        explanation: 'El procedimiento indica: "-Verificar que los equipos de izaje y accesorios estén en óptimas condiciones."'
      },
      {
        q: '¿Qué se debe realizar con detector de gases durante las tareas de armado de tanques?',
        options: ['Monitoreos constantes en las áreas a intervenir, teniendo en cuenta la orientación del viento', 'Solo una medición al finalizar la jornada', 'Ninguna medición, no aplica a esta tarea', 'Solo se mide la temperatura ambiente', 'Se mide una vez por semana'],
        correct: 0,
        explanation: 'El procedimiento indica: "-Se realizarán monitoreos constantes con detector de gases en las áreas a intervenir, teniéndose en cuenta la orientación del viento."'
      },
      {
        q: '¿Qué requisito deben cumplir los equipos móviles utilizados en el armado de tanques respecto a prevención de incendios?',
        options: ['Deben disponer de arresta llamas y ser apropiados para los equipos y/o estructuras a mover', 'No tienen requisitos especiales', 'Deben tener aire acondicionado', 'Deben ser de fabricación nacional exclusivamente', 'Deben pesar menos de 2 toneladas'],
        correct: 0,
        explanation: 'El procedimiento indica: "-Todos los equipos móviles a utilizar dispondrán de arresta llamas y serán apropiados para los equipos y/o extructuras a mover y se utilizaran elementos de izaje adecuados y certificados."'
      },
      {
        q: '¿En qué horario y a qué velocidad debe realizarse el movimiento de equipos pesados y móviles durante el armado de tanques?',
        options: ['Dentro del horario normal de trabajo y a paso de hombre', 'Solo de noche y a alta velocidad', 'En cualquier horario sin restricción de velocidad', 'Únicamente los fines de semana', 'A la velocidad máxima permitida en ruta'],
        correct: 0,
        explanation: 'El procedimiento indica: "-El movimiento de equipos pesados y móviles; será dentro de horario normal de trabajo y a paso de hombre efectuando su ingreso para carga, descarga y/o presentación de Virolas y demas partes de los tanques."'
      },
      {
        q: '¿Qué tipo y capacidad de extintores deben disponerse en forma permanente en el frente de trabajo durante el armado de tanques?',
        options: ['Extintores ABC de 10 Kg, de OPS SRL y del cliente', 'Extintores de agua de 5 litros', 'Un solo extintor de CO2 de 1 Kg', 'No se requieren extintores en esta tarea', 'Extintores de espuma de 50 Kg'],
        correct: 0,
        explanation: 'El procedimiento indica: "-Se dispondrá en forma permanente, durante el desarrollo de la tarea en el frente de trabajo, de extintores ABC de 10 Kg, propiedad de OPS SRL y extintores ABC de 10 Kg pertenecientes a la instalación (Cliente)."'
      },
      {
        q: '¿Qué capacitación se prevé dictar como parte de las consideraciones generales de seguridad en el armado de tanques?',
        options: ['Una capacitación sobre rol de emergencias', 'Una capacitación de idiomas', 'Una capacitación de manejo defensivo únicamente', 'Una capacitación de informática', 'Una capacitación de atención al cliente'],
        correct: 0,
        explanation: 'El procedimiento indica: "-Se prevee el dictado de una capacitación sobre rol de emergencias."'
      },
    ]
  },
  {
    id: 'ob027',
    name: 'OPS-PO-OB Nº 027 - Barrido de Cañería y Piping Aereo',
    color: '#5660bf',
    questions: [
      {
        q: '¿Cuál es la máxima presión de operación permitida durante el barrido de sistemas de cañerías, en ambos métodos?',
        options: ['3 kg/cm2', '10 kg/cm2', '0,5 kg/cm2', '50 kg/cm2', 'No existe un límite de presión definido'],
        correct: 0,
        explanation: 'El procedimiento indica: "En ambos métodos la máxima presión de operación de barrido es de 3 kg/cm2."'
      },
      {
        q: '¿Qué se debe hacer con la zona de estallido antes de iniciar el barrido por placa de estallido?',
        options: ['Delimitarla, prohibiendo el ingreso a toda persona ajena a la ejecución del trabajo', 'Dejarla sin señalizar ya que es un procedimiento de baja presión', 'Permitir el acceso solo a vehículos', 'Abrir la zona al público para su observación', 'Delimitarla únicamente después de iniciado el barrido'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se delimitará la zona de estallido, prohibiendo el ingreso a toda persona ajena a la ejecución del trabajo."'
      },
      {
        q: '¿Qué función cumple el aditamento ranurado con extremo cerrado instalado en el barrido de cañerías?',
        options: ['Evitar la dispersión del material de la limpieza y que impacte sobre las personas y/o instalaciones existentes', 'Aumentar la presión de prueba', 'Reducir el tiempo de barrido a la mitad', 'Servir como soporte estructural del tanque', 'Filtrar el agua de condensación'],
        correct: 0,
        explanation: 'El procedimiento indica: "El aditamento ranurado construido en acero de la misma serie con extremo cerrado con un casquete soldado es a los efectos de evitar dispersión del material de la limpieza y que impacte sobre las personas y/o instalaciones existentes."'
      },
      {
        q: 'Si aparecen pérdidas de aire por las uniones durante el barrido, ¿qué acción debe tomarse antes de reapretar los espárragos?',
        options: ['Parar el compresor y despresurizar hasta asegurar presión cero en ambos manómetros', 'Aumentar la presión para forzar el sellado', 'Continuar la tarea sin detener el compresor', 'Retirar los manómetros del sistema', 'Aplicar soldadura sobre la unión con presión'],
        correct: 0,
        explanation: 'El procedimiento indica: "Si aparecen pérdidas de aire por las uniones se deberá parar el compresor y despresurizar hasta asegurarse presión cero en ambos manómetros, una vez verificado se podrá reapretar los espárragos."'
      },
      {
        q: '¿Dónde debe colocarse el operario durante la tarea de barrido de cañerías?',
        options: ['Detrás de la línea de fuego', 'Frente a la placa de estallido', 'Sobre la cañería a presurizar', 'En cualquier posición, no hay restricción', 'Dentro de la zanja'],
        correct: 0,
        explanation: 'El procedimiento indica: "El operario deberá colocarse en todos los casos detrás de la línea de fuego."'
      },
      {
        q: '¿Qué elementos de protección personal deben utilizar los operarios durante el barrido de cañerías?',
        options: ['Casco, botines, mameluco ignífugo, anteojos de seguridad y guantes de cuero', 'Traje de buzo y aletas', 'Solo guantes de látex', 'Zapatillas deportivas y gorra', 'Ropa de calle sin EPP adicional'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todos los operarios deben contar con los elementos de protección personal necesarios para dicha actividad, casco, botines, mameluco ignifugo, anteojos de seguridad y guantes de cuero."'
      },
      {
        q: '¿Por qué se debe notificar a todos los sectores involucrados del inicio y finalización del barrido por placa de estallido?',
        options: ['Porque esta prueba genera una explosión a la rotura de la placa de estallido', 'Porque se corta el suministro eléctrico de la planta', 'Porque se debe evacuar todo el yacimiento', 'Porque el ruido afecta a la fauna local únicamente', 'No es necesario notificar a otros sectores'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se debe notificar a todos los sectores involucrados del inicio de la actividad y de la finalización de la misma. En especial que esta prueba genera una explosión a la rotura de la placa de estallido."'
      },
      {
        q: '¿Qué debe disponerse en ambos extremos del sistema durante el barrido, en relación a la prevención de incendios?',
        options: ['Matafuegos y vigías atentos a cualquier conato de incendio', 'Mangueras de riego para regar el área', 'Extintores de CO2 únicamente en un extremo', 'Nada en particular, no existe riesgo de incendio', 'Un camión de bomberos permanente'],
        correct: 0,
        explanation: 'El procedimiento indica: "En ambos extremos se deberá disponer de matafuegos y vigías atentos a cualquier conato de incendio."'
      },
      {
        q: '¿Qué condición debe cumplirse respecto de las herramientas y equipos antes de dar inicio a la actividad de barrido?',
        options: ['Deben poseer los check list actualizados sin desvíos; caso contrario no se dará inicio a la actividad', 'Basta con una inspección visual rápida', 'No se requiere documentación previa', 'Solo se verifica el compresor', 'Se verifican únicamente una vez por semana'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todas las herramientas y equipos utilizados deben poseer los check list actualizados y todos los puntos sin desvíos de ninguna naturaleza. Caso contrario no se dará inicio a la actividad."'
      },
      {
        q: '¿Con qué Reglas de Vida de OPS debe cumplirse durante la tarea de barrido de cañerías según el procedimiento?',
        options: ['Reglas de Vida N° 5 y 7: Área Proyección y Contacto, y Aislamiento de energía', 'Reglas de tránsito vehicular únicamente', 'Normas de higiene alimentaria', 'Reglamento de uso de uniformes', 'Código de vestimenta corporativo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Cumplir con las Reglas de Vida de OPS N° 5 y 7: Área Proyección y Contacto, Aislamiento de energía, y la raíz del árbol Planificación."'
      },
    ]
  },
  {
    id: 'ob029',
    name: 'OPS-PO-OB Nº 029 - Hot Tap',
    color: '#5658bf',
    questions: [
      {
        q: '¿Está permitido realizar Hot-Tap en equipos que contengan inflamables por debajo de la presión atmosférica?',
        options: ['No, está prohibido en equipos conteniendo inflamables debajo de la presión atmosférica o mezclas explosivas o combustibles a cualquier presión', 'Sí, siempre que haya un vigía de incendio presente', 'Sí, sin restricciones', 'Solo si el soldador tiene más de 20 años de experiencia', 'Sí, pero únicamente de noche'],
        correct: 0,
        explanation: 'El procedimiento indica: "En equipos conteniendo inflamables debajo de la presión atmosférica o conteniendo mezclas explosivas o combustibles a cualquier presión" está dentro de las prohibiciones por razones de seguridad.'
      },
      {
        q: '¿Qué requisito debe cumplir el soldador que realiza un Hot-Tap según las prohibiciones por razones de seguridad?',
        options: ['Debe estar calificado por calificador certificado, especialmente instruido y prevenido de los riesgos potenciales de la operación', 'Solo necesita experiencia práctica sin certificación', 'No se requiere ninguna calificación especial', 'Debe tener licencia de conducir profesional', 'Debe ser ingeniero civil'],
        correct: 0,
        explanation: 'El procedimiento indica: "El soldador deberá estar calificado por calificador certificado, especialmente instruido y prevenido de los riesgos potenciales de esta operación."'
      },
      {
        q: '¿Qué debe existir antes de iniciar la tarea de corte en un Hot-Tap, por motivos de seguridad del personal?',
        options: ['Una vía neta de escape del lugar ante cualquier emergencia', 'Un generador eléctrico de respaldo', 'Un cartel publicitario de la obra', 'Una cámara de seguridad', 'Un sistema de riego automático'],
        correct: 0,
        explanation: 'El procedimiento indica: "Antes de iniciar la tarea de corte, asegurarse que exista una vía neta de escape del lugar ante cualquier emergencia."'
      },
      {
        q: '¿Qué límites de velocidad de fluido se establecen como condición operativa para poder realizar un Hot-Tap?',
        options: ['Gases: 0,4 m/seg. o mayor; Líquidos: 0,4 m/seg. a 1,3 m/seg.', 'No existen límites de velocidad de fluido', 'Gases: 10 m/seg. como mínimo', 'Líquidos: cualquier velocidad superior a 5 m/seg.', 'Solo aplica para fluidos en reposo total'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se establece como condición operativa un límite mínimo y uno máximo de velocidad de fluido dentro de los cuales se podrá hacer Hot-TAP (SOLDADURA Y PERFORACIÓN), por lo tanto los valores extralimitados serán PROHIBIDOS: Gases: 0,4 m/seg. o mayor. Líquidos: 0,4 m/seg. a 1,3 m/seg."'
      },
      {
        q: 'En caso de requerirse excavación para un Hot-Tap en equipos o líneas de hidrocarburos, ¿qué características debe tener la excavación?',
        options: ['Debe ser exageradamente amplia, con taludes escalonados y dos rampas de escape como mínimo', 'Puede ser angosta si el equipo es pequeño', 'No requiere rampas de escape', 'Debe tener una sola rampa de acceso', 'Debe excavarse sin taludes para ahorrar tiempo'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de realizarse la excavación deberá ser exageradamente amplia y con taludes escalonados y dos rampas de escape “como mínimo”."'
      },
      {
        q: 'Durante la operación de Hot-Tap, ¿quién debe permanecer en el lugar de trabajo?',
        options: ['Solamente el personal responsable de la ejecución de los trabajos', 'Todo el personal de la planta sin excepción', 'Solo el personal administrativo', 'Nadie, la tarea es automatizada', 'Visitantes y personal no relacionado para observar'],
        correct: 0,
        explanation: 'El procedimiento indica: "Permanecer en el lugar solamente el personal responsable de la ejecución de los trabajos."'
      },
      {
        q: '¿Qué nivel mínimo de líquido se debe mantener por encima del punto más alto de la zona de trabajo al realizar un Hot-Tap en tanques atmosféricos?',
        options: ['1,5 metros', '0,10 metros', '5 metros', 'No se requiere mantener nivel de líquido', '10 centímetros'],
        correct: 0,
        explanation: 'El procedimiento indica: "Mantener el nivel de líquido por encima del punto más alto de la zona de trabajo en 1,5 mts." como precaución especial para tanques atmosféricos.'
      },
      {
        q: '¿Qué debe suceder con las válvulas de bombeo hacia o desde el tanque mientras se efectúa un Hot-Tap en tanques atmosféricos?',
        options: ['No se podrá efectuar bombeos y las válvulas correspondientes deberán quedar precintadas', 'Pueden operarse normalmente sin restricciones', 'Solo se restringe el bombeo de entrada', 'Se deben abrir completamente todas las válvulas', 'No hay ninguna restricción sobre el bombeo'],
        correct: 0,
        explanation: 'El procedimiento indica: "No se podrá efectuar bombeos hacia o desde el tanque mientras se efectúa en los trabajos, las válvulas correspondientes deberán quedar precintadas."'
      },
      {
        q: 'Antes de iniciar las tareas de Hot-Tap, ¿qué permisos de trabajo deben gestionarse según corresponda a la situación?',
        options: ['Permiso de trabajo en caliente, de altura, de espacio confinado y de excavación, según lo requiera la situación', 'Solo el permiso de estacionamiento de vehículos', 'Ningún permiso es necesario si el supervisor está presente', 'Solo se requiere autorización verbal del cliente', 'Solo el permiso de uso de herramientas eléctricas'],
        correct: 0,
        explanation: 'El procedimiento indica: "Controlar y acondicionar el área para que no existan acumulaciones de hidrocarburos, desagües destapados, etc. cumpliendo primeramente, con la confección del permiso de trabajo en caliente y los de altura; confinado; excavación; etc. si así lo requiriese la situación."'
      },
      {
        q: '¿Qué facultad tiene el responsable de seguridad si observa alguna anormalidad en la ejecución de los procedimientos de Hot-Tap?',
        options: ['Está facultado para interrumpir la tarea hasta alcanzar el grado de seguridad necesario', 'Solo puede informar al gerente por escrito al finalizar la jornada', 'No tiene facultad de detener la tarea', 'Puede únicamente sugerir cambios sin autoridad para detener', 'Debe esperar la aprobación del cliente antes de actuar'],
        correct: 0,
        explanation: 'El procedimiento indica: "En caso de observarse alguna anormalidad, a la ejecución de estos procedimientos, el responsable de seguridad está perfectamente facultado, a interrumpir la tarea, hasta alcanzar el grado de seguridad necesario."'
      },
      {
        q: '¿Qué deben conocer los técnicos de SSMA según las responsabilidades definidas en este procedimiento de Hot-Tap?',
        options: ['Las medidas de seguridad a aplicar en tareas de Hot-Tap y asegurar su cumplimiento a todo el personal involucrado', 'Únicamente los costos del proyecto', 'El diseño de ingeniería de detalle del tanque', 'Los procedimientos de facturación a clientes', 'El cronograma de vacaciones del personal'],
        correct: 0,
        explanation: 'El procedimiento indica: "Conocer las medidas de seguridad a aplicar en tareas de HOT – TAP. Y asegurar el cumplimiento de las mismas a todo el personal involucrado" es responsabilidad del Técnico de SSMA.'
      },
      {
        q: '¿Qué deben tener presente todas las personas afectadas a la tarea de Hot-Tap respecto a emergencias de incendio?',
        options: ['Deben estar instruidas en el manejo de matafuegos', 'No se requiere instrucción adicional', 'Solo el soldador debe saber usar matafuegos', 'Deben saber conducir autobombas', 'Deben portar un extintor personal de 20 kg'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todas las personas afectadas a la tarea deben estar instruidas en el manejo de matafuegos."'
      },
    ]
  },
  {
    id: 'ob030',
    name: 'OPS-PO-OB Nº 030 - Cruce de Ductos',
    color: '#5b56bf',
    questions: [
      {
        q: '¿Qué debe extremarse al realizar las excavaciones a cielo abierto (apiques) para determinar la profundidad de un ducto existente antes del cruce?',
        options: ['Las precauciones para evitar daños a los tubos existentes', 'La velocidad de avance de la máquina excavadora', 'El costo del material extraído', 'La cantidad de personal asignado al apique', 'El tipo de combustible utilizado por el equipo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Estos sondeos deben hacerse extremando las precauciones para evitar daños a los tubos existentes."'
      },
      {
        q: '¿Cuál es una de las responsabilidades del Jefe de Obra en el procedimiento de cruce de ductos respecto a seguridad?',
        options: ['Controlar el cumplimiento de las normas de seguridad y medio ambiente, detectando posibles anomalías para solucionarlas anticipadamente', 'Exclusivamente gestionar pagos a proveedores', 'Diseñar el logo de la obra', 'Administrar el comedor de la obra', 'Firmar únicamente los partes de asistencia'],
        correct: 0,
        explanation: 'El procedimiento indica: "Es responsable de la planificación y programación de los trabajos, asignando el personal adecuado a cada tarea, así como de controlar el cumplimiento de las normas de seguridad y medio ambiente, detectando posibles anomalías para solucionarlas anticipadamente."'
      },
      {
        q: 'Según las responsabilidades definidas, ¿de qué son responsables los operarios respecto a los elementos de protección personal?',
        options: ['Del correcto uso y conservación de los elementos de protección personal a su cargo', 'De comprar sus propios elementos de protección personal', 'De prestar sus elementos de protección a otros operarios', 'De devolver los elementos de protección al finalizar el contrato únicamente', 'No tienen responsabilidad sobre los EPP'],
        correct: 0,
        explanation: 'El procedimiento indica: "Serán responsables por la correcta ejecución de las tareas que se les asignaran, de acuerdo a la técnica y al buen arte. También son responsables por el correcto uso y conservación de los elementos de protección personal a su cargo, así como del cuidado del medio ambiente."'
      },
    ]
  },
  {
    id: 'ob033',
    name: 'OPS-PO-OB Nº 033 - Izaje de Cañeria',
    color: '#6356bf',
    questions: [
      {
        q: '¿Qué personal mínimo interviene en una maniobra de izaje de cañería según el procedimiento?',
        options: ['1 Supervisor operativo, 1 Supervisor de SSMA, 1 Operador de Hidrogrúa/tiendetubos, 1 Señalero y 2 Sogueros', 'Únicamente el operador del equipo', 'Un soldador y un ayudante', 'Solo el supervisor de calidad', 'El jefe de obra exclusivamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "5.2 Personal Interviniente • 1 Supervisor operativo • 1 Supervisor de SSMA • 1 Operador de Hidrogrua / tiendetubos • 1 Señalero • 2 Sogueros".'
      },
      {
        q: '¿Qué se debe confeccionar previo a la realización de la maniobra de izaje de cañería para verificar las cargas con el operario?',
        options: ['El ATS y el plan de izaje', 'Solo el remito de entrega de materiales', 'El certificado de garantía de la cañería', 'El informe de ensayo de tracción', 'El manual del fabricante del camión'],
        correct: 0,
        explanation: 'El procedimiento indica: "Previo a la realización de la maniobra se confeccionara el ATS y el plan de izaje para verificar las cargas con el operario."'
      },
      {
        q: '¿A qué distancia aproximada del borde de la zanja deben colocarse los estabilizadores del equipo durante el izaje de cañería?',
        options: ['2,5 metros', '0,5 metros', '10 metros', '20 metros', 'No se especifica una distancia'],
        correct: 0,
        explanation: 'El procedimiento indica: "El/los equipo/s se posicionarán en el punto de izaje de la maniobra y se deberá colocar sus estabilizadores, si los tiene, a 2,5 mts, aproximadamente del borde de la zanja."'
      },
      {
        q: 'Durante el izaje y bajada de la cañería, ¿a quién debe seguir el operador del equipo?',
        options: ['Las indicaciones del señalero designado para la maniobra', 'Las indicaciones de cualquier persona presente en el lugar', 'Sus propias decisiones sin coordinación externa', 'Las indicaciones del chofer de otro vehículo', 'Las indicaciones por radio del jefe de obra únicamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Durante las tareas el operador deberá seguir las indicaciones del señalero designado para la maniobra."'
      },
      {
        q: '¿Para qué se deposita la cañería retirada de la zanja sobre una taqueada con almohadillas?',
        options: ['Para evitar que se lastime el revestimiento', 'Para facilitar su transporte posterior', 'Para acelerar el secado del revestimiento', 'Para identificarla visualmente', 'Para reducir su peso'],
        correct: 0,
        explanation: 'El procedimiento indica: "Una vez retirada la cañería de la zanja la misma se depositara a un costado de la zanja sobre una taqueada con almohadillas para evitar que se lastime el revestimiento."'
      },
      {
        q: '¿Quiénes deben estar presentes en forma permanente durante el izaje de cañería, según las medidas de seguridad?',
        options: ['El supervisor de seguridad y el supervisor responsable de la línea', 'Únicamente el operador del equipo', 'El gerente general de la empresa', 'Solo un vigilante privado', 'El personal administrativo de obra'],
        correct: 0,
        explanation: 'El procedimiento indica: "El supervisor de seguridad y el supervisor responsable de la línea deberán estar en forma permanente durante el izaje de cañería."'
      },
      {
        q: '¿Qué debe conocer la persona encargada de realizar las señas a los operadores de los equipos durante el izaje?',
        options: ['El lenguaje de señas requerido para la tarea', 'El manual de mantenimiento del equipo', 'Los planos de ingeniería de detalle', 'La normativa contable de la empresa', 'El idioma inglés técnico'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deberá contar con una persona para cada equipo que sea la encargada de realizar las señas a los operadores de los equipos intervinientes, asegurando que el mismo conozca el lenguaje de señas requerido para la tarea."'
      },
      {
        q: '¿Cuántas personas deben coordinar la tarea y dar las órdenes durante la maniobra de izaje de cañería?',
        options: ['Solo una persona', 'Dos personas simultáneamente', 'Tres personas rotativas', 'Todo el equipo puede dar órdenes por igual', 'No se requiere coordinación'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se recalcará que habrá solo una persona que coordinará la tarea y será quien de las órdenes durante la maniobra."'
      },
      {
        q: '¿Qué distancias de borde de zanja deben respetarse durante el izaje de cañería según el tipo de terreno?',
        options: ['2,0 metros para terrenos firmes y 2,5 metros para terrenos poco firmes', '1,0 metro en todos los casos', '5,0 metros exclusivamente para terrenos firmes', 'No existe distancia mínima definida', '0,5 metros para cualquier terreno'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deberán respetar las distancias de borde de zanja, las cuales serán de 2,0 mts para terrenos firme y de 2,5 mts para terrenos poco firmes."'
      },
      {
        q: '¿Qué se debe delimitar y señalizar durante la tarea de izaje de cañería para restringir el acceso?',
        options: ['La zona de trabajo, colocando cartelería y prohibiendo el acceso a todo personal no afectado a la tarea', 'Solamente el perímetro del campamento', 'El área de estacionamiento de vehículos livianos', 'La oficina técnica de la obra', 'El depósito de materiales'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se delimitará la zona de trabajo colocando cartelería y prohibiendo el acceso a todo personal que no afectado a la tarea."'
      },
      {
        q: '¿Qué se debe contemplar especialmente durante el izaje de cañería en relación a instalaciones aéreas?',
        options: ['La existencia de líneas aéreas', 'La presencia de aviones sobrevolando la zona', 'La dirección del tránsito vehicular', 'El horario de salida del sol', 'La señal de telefonía celular disponible'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se deberá contemplar la existencia de líneas aéreas."'
      },
      {
        q: '¿Qué debe conocer el operador del equipo tiendetubos antes de su utilización en el izaje de cañería?',
        options: ['El funcionamiento íntegro del equipo y las normas de seguridad para su utilización en cada condición específica', 'Solo el costo de alquiler del equipo', 'El manual de otro modelo de equipo similar', 'Las políticas de recursos humanos de la empresa', 'El cronograma de mantenimiento del camión'],
        correct: 0,
        explanation: 'El procedimiento indica: "El operador del equipo tiendetubos debe conocer íntegramente el funcionamiento del equipo y normas de seguridad para su utilización en cada condición específica."'
      },
    ]
  },
  {
    id: 'ob034',
    name: 'OPS-PO-OB Nº 034 - Verificación de Motores Eléctricos de CA',
    color: '#6b56bf',
    questions: [
      {
        q: 'Durante la inspección pre-instalación de un motor eléctrico, ¿qué se debe asegurar respecto de la ubicación donde se instalará el motor?',
        options: ['Que se cumplan los requisitos para Locaciones de Riesgo según lo indicado en la placa de identificación del motor', 'Que el motor tenga el mismo color que el resto del equipo', 'Que el motor pese menos de 50 kg', 'Que el motor provenga del mismo proveedor que el tablero eléctrico', 'Que el motor tenga garantía extendida'],
        correct: 0,
        explanation: 'El procedimiento indica: "Asegurarse de que se cumplen con los requisitos para Locaciones de Riesgo según tal como se indica en la placa de identificación del motor."'
      },
      {
        q: '¿Qué se debe inspeccionar en la terminal de puesta a tierra del motor durante la inspección post-instalación?',
        options: ['La conexión a la rejilla de puesta a tierra, incluyendo los anillos de las terminales y el cable dentro de la caja de conexión', 'Únicamente el color del cableado', 'El nivel de aceite del motor', 'La marca del fabricante del motor', 'La fecha de compra del motor'],
        correct: 0,
        explanation: 'El procedimiento indica: "Inspeccionar la terminal con puesta a tierra de la estructura y la conexión a la rejilla de puesta a tierra, incluyendo los anillos de las terminales y el cable dentro de la caja de conexión."'
      },
    ]
  },
  {
    id: 'ob036',
    name: 'OPS-PO-OB Nº 036 - Prueba Hidrostática de Válvulas',
    color: '#7456bf',
    questions: [
      {
        q: '¿Quién es responsable de verificar el cumplimiento de las condiciones de seguridad previo y durante la ejecución de la Prueba Hidrostática, con presencia permanente?',
        options: ['Técnico de Seguridad', 'Inspector de Calidad', 'Jefe de Obra / Jefe de Base', 'Gerente del Proyecto', 'Los operarios únicamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Verificar el cumplimiento de las Condiciones de Seguridad previo y durante la ejecución de las Prueba Hidrostática (presencia permanente)" como tarea del Técnico de Seguridad.'
      },
      {
        q: '¿Qué otra tarea de seguridad debe realizar el Técnico de Seguridad, además de verificar las condiciones de seguridad y capacitar al personal?',
        options: ['Dictar la Charla de 5 minutos', 'Firmar el certificado de calibración del manómetro', 'Operar la válvula durante el ensayo', 'Emitir el informe final de prueba', 'Diseñar los cabezales de prueba hidrostática'],
        correct: 0,
        explanation: 'El procedimiento establece entre las tareas del Técnico de Seguridad: "Difundir el Rol de Llamadas. Dictar la Charla de 5 minutos."'
      },
      {
        q: 'Según el punto 5.4 Seguridad, ¿con qué deben contar todos los operarios para realizar la prueba hidrostática?',
        options: ['Los elementos de protección personal necesarios para dicha prueba', 'Un seguro de vida adicional', 'Un curso de buceo', 'Una licencia de conducir profesional', 'Un certificado de soldador'],
        correct: 0,
        explanation: 'El procedimiento indica: "todos los operarios deben contar con los elementos de protección personal necesarios para dicha prueba."'
      },
      {
        q: '¿Qué se debe colocar en el espacio sometido a la prueba hidrostática, además de la señalización general?',
        options: ['Señalización en los puntos de máximo riesgo', 'Un cerco eléctrico perimetral', 'Cámaras de seguridad', 'Un extintor por cada válvula', 'Una alarma sonora continua'],
        correct: 0,
        explanation: 'El procedimiento establece: "se debe colocar la señalización del espacio sometido a dicha prueba, como así también en los puntos de máximo riesgo."'
      },
      {
        q: '¿Qué se debe notificar a todos los sectores involucrados en la prueba hidrostática?',
        options: ['El inicio del ensayo y la finalización del mismo', 'Solo el resultado final del informe', 'El nombre del inspector del cliente', 'El costo total de la prueba', 'La marca del manómetro utilizado'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se debe notificar a todos los sectores involucrados del inicio del ensayo y de la finalización del mismo."'
      },
      {
        q: '¿Qué deben hacer los operarios ante una condición insegura que detecten durante la prueba hidrostática?',
        options: ['Informarla, ya que compromete la seguridad propia, de terceros o de las instalaciones', 'Continuar la tarea sin reportarla para no atrasar la obra', 'Esperar a que el Inspector de Calidad la detecte', 'Resolverla por su cuenta sin avisar a nadie', 'Registrarla únicamente al finalizar el turno'],
        correct: 0,
        explanation: 'El procedimiento indica como responsabilidad de los operarios: "Informar de cualquier condición insegura que detecte, y que comprometa la seguridad propia, de tercero o de las instalaciones."'
      },
    ]
  },
  {
    id: 'ob042',
    name: 'OPS-PO-OB Nº 042 - Pintura: Calificación de Preparadores',
    color: '#7c56bf',
    questions: [
      {
        q: 'Según el punto 5.1, ¿qué debe dominar el operario para calificar como preparador de revestimientos industriales, además de los cálculos de dilución y mezcla?',
        options: ['Las condiciones de trabajo, medidas de seguridad y protección personal a adoptar', 'El idioma inglés técnico', 'Técnicas de soldadura TIG', 'La contabilidad de obra', 'El manejo de maquinaria vial'],
        correct: 0,
        explanation: 'El procedimiento indica como punto d): "Dominio de las condiciones de trabajo, medidas de seguridad y protección personal a adoptar."'
      },
      {
        q: '¿Quién establece las directrices para los elementos de trabajo y protección personal que debe proveer el Supervisor de Pintura al operario a calificar?',
        options: ['Personal de SSMA', 'El cliente final exclusivamente', 'El Gerente del Proyecto', 'El Área de Calidad', 'El propio operario postulante'],
        correct: 0,
        explanation: 'El procedimiento establece: "Elementos de trabajo y protección personal apropiados de acuerdo con directrices establecidas por personal de SSMA."'
      },
      {
        q: 'Durante la evaluación "IN-SITU" de la prueba de calificación, ¿qué aspecto de seguridad evalúa el Supervisor de Pintura, además del dominio de los métodos de trabajo?',
        options: ['Conocimiento e implementación de las medidas de seguridad y protección personal recomendadas por el Fabricante', 'El uso de corbata reglamentaria', 'La velocidad de mecanografía del operario', 'El conocimiento de idiomas extranjeros', 'El manejo de redes sociales de la empresa'],
        correct: 0,
        explanation: 'El procedimiento indica entre los puntos a evaluar: "Conocimiento e implementación de las medidas de seguridad y protección personal recomendadas por el Fabricante."'
      },
    ]
  },
  {
    id: 'ob043',
    name: 'OPS-PO-OB Nº 043 - Pintura: Calificación de Pintores Industriales',
    color: '#8456bf',
    questions: [
      {
        q: '¿Qué debe tener disponible el postulante a pintor calificado para poder desarrollar la prueba de calificación en condiciones de seguridad?',
        options: ['Ficha Técnica y hojas de seguridad del material según marco legal vigente', 'Únicamente el pincel y la pintura a aplicar', 'Un casco de motociclista homologado', 'Una licencia de conducir vigente', 'Un seguro de accidentes personales extra'],
        correct: 0,
        explanation: 'El procedimiento indica: "El postulante a pintor calificado contará con todos los elementos que necesite para demostrar sus conocimientos, habilidades y poder desarrollar la prueba en condiciones de Seguridad; Ficha Técnica y hojas de seguridad del material según marco legal vigente, elementos para la limpieza del equipo, etc."'
      },
    ]
  },
  {
    id: 'ob045',
    name: 'OPS-PO-OB Nº 045 - Pintura: Proceso de Chorreado Abrasivo y Pintura',
    color: '#8c56bf',
    questions: [
      {
        q: 'Al verificar que el aire comprimido utilizado para el chorreado abrasivo no esté contaminado, ¿qué riesgo busca prevenir el procedimiento además de afectar la calidad del proceso?',
        options: ['La salud del operario', 'El color final de la pintura', 'El precio del material abrasivo', 'El tiempo de secado de la pintura', 'El logo del cliente en la pieza'],
        correct: 0,
        explanation: 'El procedimiento indica: "se realiza mediante un examen visual para determinar existencia de aceite, agua u otro tipo de contaminante que pueda afectar el proceso y la salud del operario".'
      },
      {
        q: '¿Qué se debe hacer con los solventes utilizados para la limpieza de los equipos de pintura (pistolas y picos)?',
        options: ['Depositarlos en recipientes para posterior tratamiento donde corresponda', 'Verterlos directamente al suelo del taller', 'Quemarlos en el lugar de trabajo', 'Reutilizarlos sin ningún tratamiento en la próxima pintura', 'Descartarlos por el desagüe pluvial'],
        correct: 0,
        explanation: 'El procedimiento establece: "Los solventes utilizados para la limpieza se deberán depositar en recipientes para posterior tratamiento donde corresponda."'
      },
      {
        q: 'En el ensayo de continuidad del recubrimiento, el Método de prueba B utiliza un equipo que representa un riesgo eléctrico. ¿De qué equipo se trata?',
        options: ['Probadores de chispas de alto voltaje', 'Una lupa manual de aumento', 'Un martillo de goma', 'Un medidor de pH portátil', 'Una balanza de precisión'],
        correct: 0,
        explanation: 'El procedimiento indica como método de prueba: "Método de prueba B: probadores de chispas de alto voltaje."'
      },
      {
        q: '¿Qué procedimiento operativo se cita como referencia vinculado a trabajos en altura, aplicable a las tareas de chorreado abrasivo y pintura?',
        options: ['OPS-PO-GEN N° 015 Trabajos en altura', 'OPS-PO-GEN N° 017 Espacio Confinado', 'OPS-PO-GEN N° 029 Trabajos Eléctricos', 'OPS-PO-GEN N° 030 Trabajos en Caliente', 'OPS-PO-GEN N° 026 Permiso de Trabajo'],
        correct: 0,
        explanation: 'Entre las referencias del procedimiento figura: "OPS-PO-GEN N° 015 Trabajos en altura".'
      },
    ]
  },
  {
    id: 'ob048',
    name: 'OPS-PO-OB Nº 048 - Torque de Uniones Bridadas',
    color: '#9456bf',
    questions: [
      {
        q: 'Según las definiciones del procedimiento, ¿qué significa el término "Línea de Fuego"?',
        options: ['Exposición al peligro', 'Un tipo específico de llave de torque hidráulica', 'El cronograma de ejecución de la obra', 'Una zona de incendio activo en planta', 'El límite máximo de presión de la bomba'],
        correct: 0,
        explanation: 'El procedimiento define: "Línea de Fuego: Exposición al peligro."'
      },
      {
        q: '¿Qué deben hacer el Supervisor y los Operarios respecto al área de trabajo antes de iniciar las tareas de torque?',
        options: ['Vallar y señalizar el área de trabajo', 'Pintar las bridas de color rojo reglamentario', 'Retirar todas las herramientas del lugar', 'Solicitar un permiso ambiental especial', 'Medir únicamente la temperatura ambiente'],
        correct: 0,
        explanation: 'Entre las tareas de Supervisor y Operarios se indica: "Vallar y señalizar el área de trabajo."'
      },
      {
        q: 'Durante la prueba en vacío (apoyada en el piso) de la llave hidráulica, ¿qué está estrictamente prohibido hacer?',
        options: ['Sostener la llave con las manos mientras se comprueba el ciclo de avance y retorno', 'Utilizar el control remoto de la bomba', 'Verificar el nivel de aceite de la bomba', 'Registrar la prueba en la planilla correspondiente', 'Apoyar la llave sobre el suelo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Prueba en Vacío (Piso): Probar el funcionamiento del control remoto y de la llave apoyada en el suelo. Está prohibido sostener la llave con las manos mientras se comprueba el ciclo de avance y retorno."'
      },
      {
        q: '¿Cuáles son los EPP obligatorios mencionados para las operaciones seguras de torque?',
        options: ['Guantes de alto impacto, gafas de seguridad y protección auditiva en caso de exposición a ruido', 'Únicamente casco de seguridad', 'Delantal de cuero y máscara de soldar', 'Botas de punta de acero exclusivamente', 'Traje tipo Tyvek completo'],
        correct: 0,
        explanation: 'El procedimiento indica: "Utilizar los EPP obligatorios (guantes de alto impacto, gafas de seguridad, y protección auditiva en caso de estar expuesto a ruido) para los trabajos dentro de plantas de los clientes y en las bases operativas."'
      },
      {
        q: '¿Qué está prohibido realizar durante las maniobras con herramientas de torque, según el punto 5.8 Operaciones Seguras?',
        options: ['Utilizar el teléfono celular', 'Usar guantes de alto impacto', 'Comunicarse mediante señas manuales', 'Verificar el certificado de calibración', 'Vallar la zona de trabajo'],
        correct: 0,
        explanation: 'El procedimiento indica: "No utilizar el teléfono celular cuando se realice maniobras con herramientas de torque u otra actividad."'
      },
      {
        q: '¿Por qué no deben utilizarse los equipos de torque de accionamiento eléctrico en áreas clasificadas?',
        options: ['Porque no son antiexplosivos', 'Porque consumen mucha energía eléctrica', 'Porque son más lentos que los neumáticos', 'Porque requieren mayor mantenimiento', 'Porque no cuentan con certificado de calibración'],
        correct: 0,
        explanation: 'El procedimiento señala: "sepan que los equipos de accionamiento eléctrico no son antiexplosivos por lo que no debe utilizarse en áreas clasificadas."'
      },
      {
        q: 'Según las "Reglas para cuidar vidas" del punto 5.9, ¿qué se debe mantener fuera del radio de giro potencial de la llave y del brazo de reacción?',
        options: ['El cuerpo y las manos completamente', 'Solamente los pies', 'Las herramientas de repuesto', 'El manómetro de la bomba', 'Los carteles de señalización'],
        correct: 0,
        explanation: 'El procedimiento establece: "Línea de Fuego: Mantener el cuerpo y las manos completamente fuera del radio de giro potencial de la llave y del brazo de reacción."'
      },
      {
        q: '¿Cómo se debe sujetar la herramienta de torque hidráulica según la regla de "Uso Obligatorio de Manija de Seguridad"?',
        options: ['Únicamente por las manijas de seguridad, estando prohibido tocar el brazo de reacción', 'Por cualquier parte metálica disponible', 'Sujetándola por el brazo de reacción para mayor estabilidad', 'Con una sola mano y sin apoyo', 'Con guantes de tela común, sin restricciones'],
        correct: 0,
        explanation: 'El procedimiento indica: "Sujetar la herramienta únicamente por las manijas de seguridad. Está estrictamente prohibido tocar o acomodar la llave agarrándola del brazo de reacción."'
      },
      {
        q: '¿Qué debe coordinar el supervisor durante las maniobras de torque para reducir la fatiga y los riesgos ergonómicos?',
        options: ['La rotación de operarios y la implementación de pausas activas', 'El horario de almuerzo únicamente', 'El cambio de aceite de la bomba hidráulica', 'La entrega de EPP al finalizar la jornada', 'El uso del teléfono celular entre tareas'],
        correct: 0,
        explanation: 'El procedimiento indica: "Supervisión de la tarea: El supervisor deberá coordinar las maniobras de torque, la rotación y la implementación de pausas activas, a fin de evitar la fatiga y reducir la exposición a riesgos de la actividad y ergonómicos."'
      },
      {
        q: 'Según el protocolo de comunicación por señas manuales, ¿cuándo puede el operador del control remoto de la bomba iniciar una acción?',
        options: ['Solo cuando tiene visibilidad total de las manos del operador de la llave hidráulica', 'Cuando escucha una orden verbal a la distancia', 'Cuando el supervisor se retira del área', 'De forma automática cada 5 minutos', 'Nunca, porque la bomba funciona en modo automático'],
        correct: 0,
        explanation: 'El procedimiento establece: "El operador del control remoto de la bomba no iniciará ninguna acción si no tiene visibilidad total de las manos del operador de la llave hidráulica: una sobre la manija de seguridad y la otra levantada, la seña obligatoria."'
      },
      {
        q: '¿Qué debe hacer el operador del control remoto cada vez que se reubique la llave hidráulica o se acomode su posición?',
        options: ['Parar la bomba, aunque no haya recibido la señal de pare', 'Aumentar la presión de ajuste', 'Retirarse del lugar de trabajo', 'Llamar inmediatamente al Jefe de Obra', 'Desconectar el certificado de calibración'],
        correct: 0,
        explanation: 'El procedimiento indica: "Control Remoto: Cada vez que se reubique la llave hidráulica o se acomode la posición, el operario del control remoto debe parar la bomba, aunque no haya recibido la señal de pare puño cerrado o palma abierta."'
      },
    ]
  },
  {
    id: 'ob049',
    name: 'OPS-PO-OB Nº 049 - Aislacion',
    color: '#9d56bf',
    questions: [
      {
        q: '¿Qué requisito de salud ocupacional deben cumplir los materiales de aislamiento térmico según el procedimiento?',
        options: ['Deberán estar libres de amiantos', 'Deberán contener plomo para mayor resistencia', 'Deberán ser de color rojo reglamentario', 'Deberán pesar menos de 1 kg por unidad', 'Deberán ser de origen importado'],
        correct: 0,
        explanation: 'El procedimiento indica: "Los materiales de aislamiento deberán estar libres de amiantos."'
      },
      {
        q: 'Además de estar libre de sustancias como el amianto, ¿con qué no puede estar en contacto el material aislante, por razones de seguridad?',
        options: ['Sustancias inflamables', 'Agua potable', 'Luz solar directa', 'Oxígeno ambiental', 'Nitrógeno gaseoso'],
        correct: 0,
        explanation: 'El procedimiento establece: "El aislamiento no podrá estar en contacto con sustancias inflamables."'
      },
    ]
  },
  {
    id: 'ob051',
    name: 'OPS-PO-OB Nº 051 - Decapado y Pasivado Acero Inoxidable',
    color: '#a556bf',
    questions: [
      {
        q: 'Debido a la naturaleza ácida y corrosiva del producto decapante/pasivante, ¿qué se debe respetar estrictamente según el punto 5.3?',
        options: ['Las normas de seguridad', 'Únicamente las normas de calidad', 'El horario de verano de la obra', 'El código de colores de la pintura', 'Las especificaciones ASTM del aluminio'],
        correct: 0,
        explanation: 'El procedimiento indica: "Dada la naturaleza ácida y corrosiva del producto deberán respetarse estrictamente las normas de seguridad".'
      },
      {
        q: '¿Qué EPP debe usar en manos y ojos la persona que aplica el decapante/pasivante?',
        options: ['Guantes de nitrilo compatibles con el producto y protección ocular', 'Guantes de cuero y antiparras de sol comunes', 'Guantes de látex descartables comunes', 'Ningún EPP, el producto es inocuo', 'Guantes de algodón sin protección ocular'],
        correct: 0,
        explanation: 'El procedimiento establece: "La persona que aplique el producto deberá usar guantes de nitrilo compatibles con el producto y protección ocular."'
      },
      {
        q: '¿Qué tipo de máscara respiratoria debe utilizarse durante la aplicación del decapante/pasivante?',
        options: ['Máscaras con filtros específicos para vapores inorgánicos', 'Barbijo quirúrgico común', 'Ninguna máscara, no es necesaria', 'Máscara de soldar con vidrio oscuro', 'Máscara antigás para monóxido de carbono'],
        correct: 0,
        explanation: 'El procedimiento indica: "Usar máscaras con filtros específicos para vapores inorgánicos."'
      },
      {
        q: '¿Qué vestimenta de protección corporal se exige en el punto 5.3 para la aplicación del producto?',
        options: ['Mameluco descartable', 'Ropa de calle habitual', 'Delantal de cuero para soldadura', 'Traje de neopreno de buceo', 'Ropa ignífuga para trabajos en caliente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Usar mameluco descartable."'
      },
      {
        q: '¿En qué tipo de zonas se debe aplicar el producto decapante/pasivante, según las normas de seguridad?',
        options: ['Zonas que posean ventilación', 'Espacios confinados cerrados sin ventilar', 'Zonas bajo techo sin corriente de aire', 'Cualquier zona, sin restricciones', 'Solamente zonas con alta humedad'],
        correct: 0,
        explanation: 'El procedimiento indica: "Aplicar el producto en zonas que exista ventilación" y más adelante "Usar el producto en lugares bien ventilados."'
      },
      {
        q: '¿Qué se debe evitar en todo momento durante la manipulación del decapante/pasivante?',
        options: ['El contacto directo del producto con manos, ojos, piel y ropa', 'El uso de pinceles para su aplicación', 'El uso de agua para el enjuague', 'El trabajo en equipo entre operarios', 'La iluminación artificial del sector'],
        correct: 0,
        explanation: 'El procedimiento indica: "Evitar en todo momento el contacto directo del producto con manos, ojos, piel y ropa."'
      },
      {
        q: 'Para el cuidado del ambiente, ¿cómo se debe almacenar el producto decapante/pasivante?',
        options: ['Bajo techo con bandeja de contención', 'A la intemperie sin ninguna cobertura', 'En freezer a temperaturas bajo cero', 'Junto a materiales inflamables', 'En cualquier recipiente abierto'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se debe mantener un correcto almacenamiento, bajo techo con bandeja de contención."'
      },
    ]
  },
  {
    id: 'ob052',
    name: 'OPS-PO-OB Nº 052 - Fabricacion de Estructuras Metalicas',
    color: '#ad56bf',
    questions: [
      {
        q: 'Según el punto 5.4 Soldadura, ¿para qué debe estar todo equipo en perfectas condiciones de operación, además de asegurar soldaduras sin defectos?',
        options: ['Para asegurar la seguridad de las personas', 'Para reducir el consumo eléctrico de la obra', 'Para evitar multas del cliente', 'Para acelerar el plazo de entrega únicamente', 'Para evitar el pago de horas extras'],
        correct: 0,
        explanation: 'El procedimiento indica: "Todo equipo debe estar en perfectas condiciones de operación, para asegurar la producción de soldaduras sin defectos, la continuidad de la construcción y la seguridad de las personas."'
      },
      {
        q: '¿Qué recaudo se toma para realizar trabajos de soldadura en condiciones climáticas adversas (lluvia, viento, nieve, llovizna)?',
        options: ['Colocar carpas según las necesidades', 'Suspender la obra en forma indefinida', 'Aumentar la corriente de soldadura', 'Reducir el uso de EPP para mayor movilidad', 'Trabajar únicamente en horario nocturno'],
        correct: 0,
        explanation: 'El procedimiento indica: "Se toman todos los recaudos necesarios para realizar trabajos de soldadura con condiciones climáticas adversas (lluvia, viento, nieve, llovizna), colocándose carpas según las necesidades."'
      },
    ]
  },
  {
    id: 'ob053',
    name: 'OPS-PO-OB Nº 053 - Pintura: Proceso de Cepillado y Pintura Exterior',
    color: '#b556bf',
    questions: [
      {
        q: 'Entre los recursos necesarios para el cepillado y pintura exterior de cañerías, ¿qué elemento de protección para las manos se menciona?',
        options: ['Guantes de PVC y/o de algodón moteados', 'Guantes de soldador de cuero largo', 'Guantes quirúrgicos descartables', 'No se requieren guantes para esta tarea', 'Manoplas de amianto'],
        correct: 0,
        explanation: 'El procedimiento lista entre los recursos: "Guantes de PVC y/o de algodón moteados".'
      },
      {
        q: '¿Qué protección eléctrica deben tener los tableros eléctricos utilizados en la tarea, según los recursos listados?',
        options: ['Disyuntor', 'Transformador de aislación de 220V a 12V', 'Ninguna protección especial', 'Fusible térmico de alta sensibilidad', 'Varilla de puesta a tierra únicamente'],
        correct: 0,
        explanation: 'El procedimiento menciona entre los recursos: "tableros eléctricos con disyuntor".'
      },
      {
        q: 'Para iniciar los trabajos, además de las hojas de datos del material, ¿qué otra documentación de seguridad debe disponerse según marco legal vigente?',
        options: ['Hojas de seguridad del material', 'Certificado de antecedentes penales', 'Licencia de conducir del operario', 'Certificado médico anual', 'Pasaporte vigente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Para iniciar los trabajos deberá disponerse de las hojas de datos característicos del material y hojas de seguridad de acuerdo a marco legal vigente."'
      },
      {
        q: '¿Qué se debe hacer con los solventes servidos no grasos utilizados en la limpieza de los equipos de aplicación?',
        options: ['Recuperarse por decantación, filtrado o destilación, o desecharse en los repositorios autorizados', 'Verterse en el desagüe más cercano', 'Quemarse directamente en la obra', 'Reutilizarse sin ningún tratamiento previo', 'Enterrarse en el terreno de la obra'],
        correct: 0,
        explanation: 'El procedimiento indica: "usar todos los solventes servidos, no grasos, deben recuperarse por decantación y filtrado, y/o por destilación o serán desechados en los repositorios autorizados."'
      },
      {
        q: '¿Qué procedimiento se cita como referencia vinculado a trabajos en altura, aplicable al cepillado y pintura exterior?',
        options: ['OPS-PO-GEN N° 015 Trabajos en altura', 'OPS-PO-GEN N° 017 Espacio Confinado', 'OPS-PO-GEN N° 029 Trabajos Eléctricos', 'OPS-PO-GEN N° 022 Armado y Uso de Andamio', 'OPS-PO-GEN N° 030 Trabajos en Caliente'],
        correct: 0,
        explanation: 'Entre las referencias del procedimiento figura: "OPS-PO-GEN N° 015 Trabajos en altura".'
      },
    ]
  },
  {
    id: 'ob057',
    name: 'OPS-PO-OB Nº 057 - Prueba Hidraulica de Recipientes',
    color: '#bd56bf',
    questions: [
      {
        q: '¿Qué debe verificar el Técnico en Seguridad antes de una Prueba Hidráulica de Recipientes?',
        options: ['El costo del ensayo', 'Realizar la inspección de los lugares de trabajo para identificar posibles riesgos y dejar registro de los resultados obtenidos', 'La cantidad de personal administrativo', 'El cronograma de entrega del recipiente', 'El color de pintura del recipiente'],
        correct: 1,
        explanation: 'El procedimiento indica como tarea del Técnico en Seguridad: "Realizar la inspección de los lugares de trabajo para identificar posibles riegos y dejar registro de resultados obtenidos."'
      },
      {
        q: '¿A qué ritmo máximo debe subirse la presión durante la Prueba Hidráulica?',
        options: ['3 kg/cm² por minuto', '1,5 kg/cm² por minuto', '5 kg/cm² por minuto', '10 kg/cm² por minuto', 'Sin límite, lo más rápido posible'],
        correct: 1,
        explanation: 'El procedimiento establece: "La subida de presión será realizada a un ritmo no superior a 1,5 kg/cm² por minuto."'
      },
      {
        q: 'Durante la Prueba Hidráulica, ¿qué medida de seguridad debe adoptarse respecto a personas ajenas a la tarea?',
        options: ['Pueden observar desde una distancia de 1 metro', 'Verificar que no hayan personas ajenas a este tipo de tareas cerca del área de prueba', 'Pueden ingresar con autorización verbal del supervisor', 'No hay restricciones si usan casco', 'Solo se restringe el acceso a menores de edad'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deberán tomar todas las medidas de seguridad que permitan el normal desarrollo de las tareas, verificar que no hallan personas ajenas a este tipo de tareas cerca del área de prueba, etc."'
      },
      {
        q: '¿Qué se debe colocar en el trayecto sometido a la Prueba Hidráulica y en los puntos de máximo riesgo?',
        options: ['Cámaras de seguridad', 'Señalización', 'Vallado eléctrico', 'Personal de vigilancia privada únicamente', 'Nada, no se requiere señalización'],
        correct: 1,
        explanation: 'El procedimiento establece: "Además, se debe colocar la señalización del trayecto sometido a dicha prueba, como así también en los puntos de máximo riesgo."'
      },
      {
        q: '¿Qué requisito de capacitación debe cumplir el personal afectado a la Prueba Hidráulica?',
        options: ['Tener un curso de buceo', 'Estar capacitado para dicha operación de acuerdo a la charla de inducción previa a la tarea', 'Tener licencia de conducir profesional', 'No se requiere capacitación específica', 'Solo el supervisor debe estar capacitado'],
        correct: 1,
        explanation: 'El procedimiento indica: "Todo el personal afectado a la prueba hidráulica estará capacitado para dicha operación de acuerdo a la charla de inducción previa a la tarea."'
      },
    ]
  },
  {
    id: 'ob058',
    name: 'OPS-PO-OB Nº 058 - Movimiento de Suelo',
    color: '#bf56b8',
    questions: [
      {
        q: '¿Qué medida de seguridad se debe adoptar cuando no se rellena una zona donde está previsto un posterior desmonte o excavación?',
        options: ['No se requiere ninguna medida adicional', 'Deberán colocarse las señales de advertencia correspondientes', 'Se debe cercar con alambre de púas únicamente', 'Se prohíbe el ingreso del personal a la obra', 'Se debe iluminar las 24 horas con reflectores'],
        correct: 1,
        explanation: 'El procedimiento indica: "No se realizará el relleno de las zonas donde esté previsto una posterior excavación o desmonte, siempre y cuando, pueda asegurarse el desagüe de las aguas que pudieran acumularse. En este caso deberán colocarse las señales de advertencia correspondientes."'
      },
    ]
  },
  {
    id: 'ob059',
    name: 'OPS-PO-OB Nº 059 - Fabricacion de Sistemas de Cañerias y Estructuras Metalicas',
    color: '#bf56b0',
    questions: [
      {
        q: '¿Qué debe hacerse antes de autorizar la ejecución de una actividad de fabricación cuyo riesgo no resulte no significativo o tolerable?',
        options: ['Suspender definitivamente la actividad', 'Establecer las barreras de seguridad efectivas para bajar el riesgo y poder autorizar la ejecución', 'Delegar la decisión al cliente únicamente', 'Continuar la tarea sin cambios ya que es solo una recomendación', 'Reducir el personal asignado a la tarea'],
        correct: 1,
        explanation: 'El procedimiento establece: "Se deben identificar los peligros de cada actividad, evaluación del riesgo y el mismo de acuerdo a los objetivos de la Compañía deben ser no significativos o tolerables por lo que si no están dentro de ese valor se deben establecer las barreras de seguridad efectivas para bajar el riesgo y poder autorizar la ejecución."'
      },
      {
        q: '¿Qué riesgo eléctrico se menciona específicamente para las naves de fabricación?',
        options: ['El uso de generadores sin puesta a tierra', 'Evitar el uso de prolongadores de longitud inadecuada, ya que generan calentamiento de cables, daños mecánicos y caídas de personas', 'La ausencia de disyuntores diferenciales en toda la planta', 'El uso de herramientas manuales no certificadas', 'La falta de iluminación nocturna'],
        correct: 1,
        explanation: 'El procedimiento indica: "Los riesgos eléctricos, las naves de fabricación cuentan con instalaciones eléctricas seguras, sin embargo, se debe evitar el uso de prolongadores de longitud inadecuada. Un puesto de trabajo cercano a la toma corriente evita calentamientos de los cables, daños mecánicos del cable por estar expuesto al tránsito, además evita las caídas de personas."'
      },
      {
        q: '¿Qué consideración de seguridad se indica para los movimientos con puente grúa dentro de las naves?',
        options: ['Deben realizarse siempre a máxima velocidad para ahorrar tiempo', 'Deben realizarse con movimientos transversales y longitudinales por el centro de la nave, nunca pasando sobre los puestos de trabajo', 'Solo pueden operarse de noche', 'No requieren ningún tipo de faja ni amarre especial', 'Pueden pasar sobre materiales apilados sin restricción'],
        correct: 1,
        explanation: 'El procedimiento establece: "Los movimientos con el uso del puente grúa dentro de las naves deben realizarse con movimientos transversales y longitudinales por el centro de la nave, nunca se debe pasar por los puestos de trabajo o sobre materiales de altura que podrían entorpecer y provocar caídas."'
      },
      {
        q: '¿Qué elementos de seguridad son obligatorios en los procesos de limpieza por chorro abrasivo según el procedimiento?',
        options: ['Solo protección auditiva', 'Dispositivos anti látigo y el dispositivo hombre muerto, además de los EPP propios de la actividad y controles de aire asistido', 'Únicamente guantes de descarne', 'Casco sin barbijo', 'No se especifican elementos de seguridad particulares'],
        correct: 1,
        explanation: 'El procedimiento indica: "En los procesos de limpieza por chorro abrasivo utilizar siempre para la seguridad de las personas los dispositivos anti látigo y el dispositivo hombre muerto, como así también la obligatoriedad de utilizar los elementos de protección personal propios para esas actividades y los controles del aire asistido al operador."'
      },
      {
        q: 'Durante las Pruebas Hidráulicas (PH) y los procesos de END, ¿qué se debe garantizar respecto a terceros?',
        options: ['Que puedan observar libremente la prueba desde cualquier distancia', 'Delimitar siempre con barreras físicas y cartelerías que impidan el paso de personas ajenas a la operación', 'Que solo se les permita el ingreso con autorización verbal', 'No se requiere ninguna delimitación si el recipiente es pequeño', 'Que usen protección auditiva solamente'],
        correct: 1,
        explanation: 'El procedimiento establece: "Durante las PH y los procesos de END se deben considerar las distancias de seguridad con respecto al resto de las operaciones para evitar incidentes, estas deben ser siempre delimitadas con barreras físicas y con cartelerías que impidan el paso de personas ajenas a la operación que se está llevando a cabo."'
      },
      {
        q: '¿Qué política de estricto cumplimiento menciona el procedimiento dentro de las herramientas de la Compañía para el entorno de seguridad?',
        options: ['Política de ascensos y promociones', 'Control de alcohol y drogas, de conducta de manejo, y detención de tareas riesgosas', 'Política de uniformes obligatorios', 'Política de horarios flexibles', 'Política de capacitación en idiomas'],
        correct: 1,
        explanation: 'El procedimiento indica: "Políticas de la compañía de estricto cumplimiento: control de alcohol y drogas, de conducta de manejo, detención de tareas riesgosas."'
      },
      {
        q: '¿Qué recomendación de seguridad se da a los supervisores durante las tareas de chorro abrasivo y pintura?',
        options: ['Que los operarios trabajen sin pausas para terminar antes', 'Considerar siempre un descanso saludable durante la actividad para que el operador cambie de aire y mueva sus músculos', 'Reducir el uso de EPP para mayor comodidad', 'Aumentar la presión del chorro para acelerar el trabajo', 'Eliminar las pausas de hidratación'],
        correct: 1,
        explanation: 'El procedimiento establece: "Para las actividades de limpieza por chorro abrasivo y pintura, una buena recomendación a tener siempre en cuenta por los supervisores, es que deben considerar siempre para estas actividades un descanso saludable durante la actividad para asegurarse que el operador pueda cambiar de aire y mover sus músculos."'
      },
    ]
  },
  {
    id: 'ob060',
    name: 'OPS-PO-OB Nº 060 - Prueba Neumatica de Piping',
    color: '#bf56a8',
    questions: [
      {
        q: '¿Cómo se define la "Distancia de Seguridad" en este procedimiento?',
        options: ['La distancia entre dos uniones soldadas', 'La distancia mínima entre el sistema de cañerías a ensayar y las personas o edificaciones, a fin de evitar accidentes en caso de rotura', 'La separación mínima entre dos soldadores', 'La distancia entre el manómetro y el registrador', 'La distancia máxima permitida para el transporte de gases'],
        correct: 1,
        explanation: 'El procedimiento define: "DISTANCIA DE SEGURIDAD: distancia mínima entre el sistema de cañerías a ensayar y las personas o edificaciones, a fin de evitar accidentes en caso de rotura de cualquier parte del sistema de cañería a ensayar."'
      },
      {
        q: '¿Qué debe hacerse antes de poner una línea bajo presión en la Prueba Neumática?',
        options: ['Pintarla completamente', 'Inmovilizarla, anclada con U Bolt a soportes o patines', 'Retirar todos los manómetros', 'Despresurizar el sistema de nitrógeno', 'No se requiere ninguna acción previa'],
        correct: 1,
        explanation: 'El procedimiento establece: "En ningún caso se pondrá la línea bajo presión sin haberla inmovilizado (anclada con U Bolt a soportes o patines)."'
      },
      {
        q: '¿Qué elementos de protección personal son obligatorios durante la Prueba Neumática?',
        options: ['Solo calzado de seguridad', 'Casco de seguridad, anteojos de seguridad, ropa de trabajo, calzado de seguridad, guantes y protección auditiva', 'Únicamente guantes y anteojos', 'Ropa de trabajo solamente', 'No se especifican EPP obligatorios'],
        correct: 1,
        explanation: 'El procedimiento indica: "En el lugar, el personal deberá usar durante todas las actividades, dentro del área de trabajo, el equipo completo de seguridad reglamentario: casco de seguridad, anteojos de seguridad, ropa de trabajo, calzado de seguridad, guantes, protección auditiva."'
      },
      {
        q: '¿Qué se debe hacer si se observa alguna deformación, pérdida o desperfecto durante la Prueba de Resistencia?',
        options: ['Acercarse de inmediato para inspeccionar el defecto', 'No se debe acercar al equipo hasta que se haya reducido la presión a un nivel menor que el alcanzado previamente', 'Aumentar la presión para verificar la falla', 'Golpear la zona con una herramienta para confirmar la fuga', 'Ignorar la anomalía y continuar con la prueba'],
        correct: 1,
        explanation: 'El procedimiento establece: "Al observar alguna deformación, pérdida o desperfecto, no se debe acercar al equipo para realizar dicha inspección hasta que se haya reducido la presión a un nivel menor que el alcanzado previamente."'
      },
      {
        q: '¿Quién debe permanecer en los alrededores desde el inicio de la presurización hasta la finalización de la Prueba Neumática?',
        options: ['Todo el personal de la obra', 'Ninguna persona ajena a la ejecución de la misma', 'Solo el personal administrativo', 'Visitantes autorizados por el cliente', 'El personal de limpieza'],
        correct: 1,
        explanation: 'El procedimiento indica: "Desde el momento en que se inicia la presurización de la línea, y hasta la finalización de la misma, NINGUNA persona ajena a la ejecución de la misma permanecerá en los alrededores."'
      },
      {
        q: '¿Qué actividad previa deben realizar el Jefe de obra, el THS y el Supervisor antes de iniciar la Prueba Neumática?',
        options: ['Firmar el acta de prueba sin reunión previa', 'Una reunión de pre trabajo en el lugar para analizar las maniobras, identificar agentes de riesgo y diseñar medidas de prevención', 'Solicitar la factura del gas a utilizar', 'Inspeccionar únicamente el manómetro digital', 'Reservar el área de estacionamiento'],
        correct: 1,
        explanation: 'El procedimiento establece: "El Jefe de obra / THS / Supervisor realizaran la reunión de pre trabajo en el lugar para analizar las maniobras a realizar con todo el personal interviniente: se identificarán los agentes de riesgos presentes y se diseñarán las medidas de prevención que correspondan."'
      },
      {
        q: '¿Qué se debe verificar en los acoples antes de la Prueba Neumática?',
        options: ['Que tengan pintura anticorrosiva', 'El uso de anti látigos', 'Que estén etiquetados con el nombre del operario', 'Que tengan garantía del fabricante', 'Que sean de un color específico'],
        correct: 1,
        explanation: 'El procedimiento indica como último punto de las consideraciones de seguridad: "Verificar el uso de anti látigos en los acoples."'
      },
    ]
  },
  {
    id: 'ob061',
    name: 'OPS-PO-OB Nº 061 - Proceso Operativo de Obras, Construcción y Montaje',
    color: '#bf569f',
    questions: [
      {
        q: '¿Qué establece la "Regla N°1" mencionada en este procedimiento?',
        options: ['Queda prohibido fumar en cualquier sector de la obra', 'Queda prohibido utilizar el celular durante cualquier maniobra con equipos, vehículos o cuando se camina por una instalación o locación', 'Queda prohibido trabajar sin casco', 'Queda prohibido circular sin chaleco reflectivo', 'Queda prohibido ingresar sin inducción de seguridad'],
        correct: 1,
        explanation: 'El procedimiento establece: "REGLA N°1: Queda Prohibido utilizar el celular durante cualquier maniobra con equipos, vehículos o cuando se camina por una instalación o locación. Solo podrá utilizarse en los lugares habilitados para tal fin."'
      },
      {
        q: '¿Qué debe identificar el Jefe de Obra en la recorrida por el área de ejecución antes de iniciar la construcción?',
        options: ['Solamente el estado de los caminos de acceso', 'Los puntos de intervención de instalaciones en servicio, el entorno de trabajo y los peligros y riesgos potenciales significativos', 'Únicamente la disponibilidad de materiales', 'El clima previsto para la semana', 'La cantidad de proveedores locales'],
        correct: 1,
        explanation: 'El procedimiento indica: "el Jefe de Obra realizará la recorrida por el área de ejecución de la Obra... para identificar el entorno del trabajo, los puntos de intervención de las instalaciones en servicio, para desmontar la existente y montar las nuevas instalaciones, identificación de los peligros y riesgos potenciales más significativos que estarán presentes durante la ejecución."'
      },
      {
        q: '¿Qué documentación legal obligatoria debe tener relevada el Coordinador de Seguridad de Obra al inicio del proyecto?',
        options: ['Solo el organigrama de la empresa', 'Los peligros relevados y riesgos evaluados para completar la documentación legal aprobada por la ART', 'El plan de marketing del proyecto', 'El presupuesto financiero de la obra', 'El listado de proveedores habilitados'],
        correct: 1,
        explanation: 'El procedimiento establece como tarea del Coordinador de Seguridad: "Al inicio del proyecto tener relevado los peligros y evaluado los riesgos para completar la documentación legal, obligatoria que será aprobada por la Aseguradora de Riesgo del Trabajo."'
      },
      {
        q: '¿Qué se debe tener en cuenta al ubicar el obrador respecto a la dirección predominante de los vientos?',
        options: ['Solo para evitar que se moje el cemento', 'Para evitar que en caso de venteos o pérdidas en plantas en servicio quede envuelto con productos tóxicos o explosivos', 'Para mejorar la señal de internet', 'Para evitar reflejos solares en las oficinas', 'No tiene relación con la seguridad'],
        correct: 1,
        explanation: 'El procedimiento indica: "El sitio donde se ubicará el obrador debe considerarse la dirección predominante de los vientos, para evitar que en caso de venteos o perdidas en las cercanías de plantas en servicio o pozos quede envuelto con los productos de venteo tóxicos o explosivos."'
      },
      {
        q: '¿Qué característica deben tener las puertas de los tráileres utilizados para albergar personas?',
        options: ['Deben ser de vidrio templado', 'Deben ser consideradas de emergencia y tener un amortiguador con limitador de apertura para los días de viento', 'Deben permanecer cerradas con llave en todo momento', 'No tienen requisitos especiales', 'Deben abrir únicamente hacia adentro'],
        correct: 1,
        explanation: 'El procedimiento establece: "las puertas deben ser consideradas de emergencias y deben tener un amortiguador con limitador de apertura para los días de vientos."'
      },
      {
        q: '¿Qué se debe verificar antes de izar los tráileres, según las recomendaciones del procedimiento?',
        options: ['El color de la pintura exterior', 'El certificado de ensayo no destructivo de los cáncamos de izado para evitar accidentes por caída de cargas', 'La capacidad de almacenamiento de agua', 'El número de serie del motor', 'La antigüedad del tráiler'],
        correct: 1,
        explanation: 'El procedimiento indica: "Para el izado se debe verificar el certificado de ensayo no destructivo de los cáncamos de izado para evitar accidentes por caída de cargas."'
      },
      {
        q: '¿Qué recomendación de seguridad se da respecto al almacenamiento de materiales inflamables en los obradores?',
        options: ['Pueden almacenarse junto a cualquier otro material sin restricción', 'Mantenerlos separados por tipos y protegidos de las altas temperaturas y zonas de trabajos en caliente', 'Deben almacenarse únicamente en contenedores de vidrio', 'No requieren ninguna separación especial', 'Deben mezclarse con los residuos biodegradables'],
        correct: 1,
        explanation: 'El procedimiento establece: "previniendo de mantener los inflamables separados por tipos y protegidos de las altas temperaturas y zonas de trabajos en caliente."'
      },
      {
        q: '¿Qué elemento de seguridad contra incendios debe estar disponible en las áreas de amolado y soldadura del obrador?',
        options: ['Mangueras de riego exclusivamente', 'Matafuegos disponibles en caso de un connato de incendio', 'Baldes con agua únicamente', 'Ninguno, basta con el orden y la limpieza', 'Alarmas sonoras solamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Deben estar provistos de matafuegos para que estén disponible en caso de un connato de incendio, que no debería ocurrir si se mantiene el orden y la limpieza y las recomendaciones de mantenimiento."'
      },
    ]
  },
  {
    id: 'ob062',
    name: 'OPS-PO-OB Nº 062 - Pintura: Proceso de Cepillado y Pintura Interior de Equipos',
    color: '#bf5697',
    questions: [
      {
        q: '¿Qué se debe realizar antes de ingresar a un espacio confinado para el cepillado y pintura interior de equipos?',
        options: ['Solamente avisar al supervisor por mensaje de texto', 'Una evaluación de riesgos para determinar qué medidas deben ser tomadas para preservar la seguridad', 'Pintar primero el exterior del equipo', 'Nada especial, se procede directamente', 'Esperar la aprobación del cliente únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Evaluación de riesgo en los espacios confinados (si es el caso). Antes de realizar un trabajo que incluya la entrada a un espacio confinado, es necesario realizar una evaluación de riesgos para determinar qué medidas deben ser tomadas para preservar la seguridad."'
      },
      {
        q: '¿Qué documentación de seguridad debe estar disponible antes de iniciar los trabajos de cepillado y pintura según el punto de Control de Calidad?',
        options: ['Solo el manual del fabricante del equipo', 'Las hojas de datos característicos del material y hojas de seguridad de acuerdo al marco legal vigente', 'El certificado de garantía de la pintura', 'El organigrama de la empresa', 'El cronograma de entrega del proyecto'],
        correct: 1,
        explanation: 'El procedimiento establece: "Para iniciar los trabajos deberá disponerse de las hojas de datos característicos del material y hojas de seguridad de acuerdo a marco legal vigente."'
      },
    ]
  },
  {
    id: 'ob064',
    name: 'OPS-PO-OB Nº 064 - Proceso de Chorreado Abrasivo',
    color: '#bf568f',
    questions: [
      {
        q: '¿Qué debe revisar el operario antes de comenzar la tarea de granallado?',
        options: ['Solo el nivel de combustible del compresor', 'El EPP a utilizar (escafandra, mameluco, botas, campera y guantes de descarne), el suministro de aire y el funcionamiento del dispositivo Hombre Muerto', 'Únicamente el horario de la jornada laboral', 'El color de la pieza a granallar', 'Nada en particular, se puede iniciar directamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "El operario debe hacer la revisión del EPP a utilizar (escafandra, mameluco, botas, campera de descarne, guantes de descarne) así como el suministro de aire hacia la escafandra y funcionamiento adecuado del sistema de la válvula de cierre rápido (Hombre Muerto), Nivel de tolva y purga antes de comenzar la tarea."'
      },
      {
        q: '¿Qué está completamente prohibido respecto a los EPP y maquinaria usados en el granallado?',
        options: ['Lavarlos con agua', 'Desmontar algún accesorio o componente de los EPP y/o maquinaria usadas en el granallado', 'Guardarlos en el pañol al finalizar la tarea', 'Usarlos más de una vez por semana', 'Prestarlos a otro operario capacitado'],
        correct: 1,
        explanation: 'El procedimiento establece: "queda completamente prohibido desmontar algún accesorio o componente de los EPP y/o maquinaria usadas en el granallado."'
      },
      {
        q: '¿Cuál es la función del operario "vigía" durante el proceso de granallado?',
        options: ['Supervisar la calidad de la pintura', 'No abandonar su puesto en ningún momento, y en caso de emergencia detener de inmediato la maquinaria y activar el rol de emergencias', 'Controlar el stock de granalla', 'Realizar las compras de insumos', 'Firmar los registros de calidad únicamente'],
        correct: 1,
        explanation: 'El procedimiento indica: "En toda jornada de trabajo debe existir un operario quien se desempeñará como vigía en cada proceso de granallado, este no deberá abandonar su puesto en ningún momento, ya que en caso de emergencia deberá detener de inmediato la maquinaria y activar el rol de emergencias."'
      },
      {
        q: '¿Qué restricción tiene el operario ayudante respecto al portón de entrada de la sala de granallado?',
        options: ['Puede abrirlo libremente en cualquier momento', 'Por ningún motivo puede abrir el portón de entrada para introducir cañería o spooles mientras se esté trabajando en la sala', 'Solo puede abrirlo los días de lluvia', 'Debe abrirlo cada 10 minutos para ventilar', 'No existe ninguna restricción al respecto'],
        correct: 1,
        explanation: 'El procedimiento establece: "por ningún motivo el operario ayudante puede apertura el portón de entrada para introducir cañería o spooles mientras se esté trabajando en la sala, si existiese la necesidad de parar los trabajos se debe despresurizar la tolva y dar señal por las ventanillas de la sala al operador."'
      },
    ]
  },
  {
    id: 'ob069',
    name: 'OPS-PO-OB Nº 069 - Planificación, Aprobación y Ejecución de Tareas en Áreas de Grandes Trabajos',
    color: '#bf5687',
    questions: [
      {
        q: '¿Qué significa la sigla ARO en este procedimiento?',
        options: ['Área de Recursos Operativos', 'Análisis de riesgo operacional', 'Autorización de Rendimiento Óptimo', 'Área Restringida de Obra', 'Aprobación de Recursos de Obra'],
        correct: 1,
        explanation: 'El procedimiento define: "ARO: Análisis de riesgo operacional."'
      },
      {
        q: '¿Qué significa la sigla ATS en el contexto de este procedimiento?',
        options: ['Análisis Técnico de Soldadura', 'Asignación de Trabajo Seguro', 'Área de Trabajo Supervisado', 'Autorización Temporal de Servicio', 'Auditoría de Trabajos de Seguridad'],
        correct: 1,
        explanation: 'El procedimiento define: "ATS: Asignación de Trabajo Seguro."'
      },
      {
        q: '¿Cómo se define el nivel de riesgo de una actividad en la planificación semanal?',
        options: ['Según el costo estimado de la tarea', 'Según el riesgo residual más alto del Análisis de Riesgo de la tarea analizada', 'Según la cantidad de personal asignado', 'Según la antigüedad del supervisor a cargo', 'Según el clima previsto para la semana'],
        correct: 1,
        explanation: 'El procedimiento establece: "El nivel de riesgo de la actividad será definido según el riesgo residual mas alto del Análisis de Riesgo de la tarea analizada, es decir, en un ARO especifico de una tarea, se seleccionará el nivel de riesgo residual mas alto y se colocará en la planilla de planificación como el riesgo de dicha tarea."'
      },
      {
        q: '¿Quién debe participar de la aprobación de tareas de riesgo Importante (Significativo)?',
        options: ['Únicamente el planificador', 'El Gerente de Proyecto', 'Solamente el responsable de calidad', 'El personal administrativo', 'El cliente final exclusivamente'],
        correct: 1,
        explanation: 'El procedimiento indica como tarea del Gerente de Proyecto: "Participar de la aprobación de tareas de riesgo Importante, (Significativo) y aquellas que se carguen fuera de programa."'
      },
      {
        q: '¿Qué responsabilidad tiene el Supervisor respecto a tareas no aprobadas?',
        options: ['Puede ejecutarlas si considera que el riesgo es bajo', 'No podrá realizar ninguna actividad que no esté aprobada', 'Puede aprobarlas verbalmente en el lugar de trabajo', 'Debe consultarlo solo si hay un incidente', 'Puede delegar la aprobación en cualquier operario'],
        correct: 1,
        explanation: 'El procedimiento establece como tarea del Supervisor: "No podrá realizar ninguna actividad que no está aprobada."'
      },
      {
        q: '¿Cuántas personas como mínimo deben participar en las reuniones de revisión y aprobación de tareas?',
        options: ['1 persona', '2 personas', '3 personas como mínimo', '5 personas como mínimo', 'No se establece un mínimo'],
        correct: 2,
        explanation: 'El procedimiento indica: "En las reuniones de revisión y aprobación de tareas en todos los casos debe haber como mínimo 3 personas."'
      },
    ]
  },
  {
    id: 'ob071',
    name: 'OPS-PO-OB Nº 071 - Planificacion de TIE-IN',
    color: '#bf567f',
    questions: [
      {
        q: '¿Qué tarea tiene asignada el Técnico en Seguridad en la planificación de un TIE-IN?',
        options: ['Firmar el contrato con el cliente', 'Realizar la inspección de los lugares de trabajo para identificar posibles riesgos y dejar registro de los resultados obtenidos', 'Aprobar el presupuesto de la obra', 'Coordinar la logística de materiales', 'Diseñar los planos de ingeniería'],
        correct: 1,
        explanation: 'El procedimiento indica como tarea del Técnico en Seguridad: "Realizar la inspección de los lugares de trabajo para identificar posibles riegos y dejar registro de resultados obtenidos."'
      },
      {
        q: '¿Cuál de los siguientes documentos de seguridad se incluye entre los tópicos a considerar en la planificación de un TIE-IN?',
        options: ['Plan de rescate en altura', 'Catálogo de proveedores', 'Listado de feriados nacionales', 'Manual de identidad corporativa', 'Plan de marketing del proyecto'],
        correct: 0,
        explanation: 'Entre los tópicos listados para la planificación del TIE-IN figura: "PLAN RESCATE EN ALTURA" junto con otros como "PERMISO DE TRABAJO" e "IPCR, ATS".'
      },
      {
        q: '¿Qué certificaciones del personal se requieren verificar según la lista de documentación del TIE-IN?',
        options: ['Solo el certificado de estudios secundarios', 'Certificaciones de operadores de equipos de izaje, certificado de operador de plataforma elevadora y certificado de andamista', 'Únicamente el carnet de conducir particular', 'El certificado de vacunación', 'La licencia de piloto de drones'],
        correct: 1,
        explanation: 'El procedimiento lista entre los documentos: "CERTIFICACIONES OPERADORES DE EQUIPOS DE IZAJE", "CERTIFICADO OPERADOR PLATAFORMA ELEVADORA" y "CERTIFICADO ANDAMISTA."'
      },
      {
        q: '¿Cuál es una de las tareas del Supervisor y Operarios durante la ejecución del TIE-IN?',
        options: ['Diseñar la ingeniería del proyecto', 'Comunicar cualquier condición peligrosa detectada o desvío', 'Aprobar el presupuesto final de la obra', 'Contratar nuevo personal', 'Fijar el cronograma general del proyecto'],
        correct: 1,
        explanation: 'El procedimiento indica como tarea de Supervisor y Operarios: "Comunicar cualquier condición peligrosa detectada o desvío."'
      },
    ]
  },
  {
    id: 'ob073',
    name: 'OPS-PO-OB Nº 073 - Instalaciones de PAT en ECT TN-S',
    color: '#bf5676',
    questions: [
      {
        q: '¿Cuál es el propósito del conductor de protección (PE) en un esquema de conexión a tierra TN-S?',
        options: ['Mejorar la estética del tablero eléctrico', 'Un conductor previsto con fines de seguridad, por ejemplo protección contra los choques eléctricos', 'Reducir el consumo eléctrico de la instalación', 'Aumentar la velocidad de transmisión de datos', 'Servir únicamente como soporte mecánico de los cables'],
        correct: 1,
        explanation: 'El procedimiento define: "Conductor de protección (identificación: PE): Conductor verde/amarillo aislado previsto con fines de seguridad, por ejemplo, protección contra los choques eléctricos."'
      },
      {
        q: '¿Qué corriente diferencial es de uso obligatorio en los circuitos terminales de iluminación y tomacorrientes para proteger a las personas contra choques eléctricos?',
        options: ['300 mA', '30 mA', '500 mA', '100 mA', 'No se especifica ningún valor'],
        correct: 1,
        explanation: 'El procedimiento establece: "Utilizar de manera obligatoria interruptores diferenciales de 30 mA en circuitos terminales referidos a sistemas de iluminación, tomacorrientes, tracing, etc."'
      },
      {
        q: 'Según el procedimiento, ¿qué valor de resistencia de puesta a tierra se recomienda para los sistemas de protección contra descargas atmosféricas (SPCDA)?',
        options: ['Preferentemente menor a 10 ohm', 'Mayor a 100 ohm', 'Exactamente 50 ohm', 'No existe un valor de referencia', 'Mayor a 1000 ohm'],
        correct: 0,
        explanation: 'El procedimiento indica: "se recomienda una resistencia de tierra baja, preferentemente menor a 10 ohm y de ser posible medida con un telurímetro."'
      },
      {
        q: '¿Qué objetivo tiene el ensayo de continuidad de los conductores de protección y las conexiones equipotenciales?',
        options: ['Determinar el color de los cables', 'Verificar que exista un camino conductor efectivo que garantice la protección contra choques eléctricos', 'Calcular el costo del cableado', 'Medir la temperatura ambiente', 'Verificar la marca del instrumento utilizado'],
        correct: 1,
        explanation: 'El procedimiento señala que ante un defecto de aislación "es de suma importancia poseer las protecciones con los calibres y/o ajustes de corriente y tolerancias adecuadas para que puedan despejar las fallas" y establece el ensayo de continuidad de los conductores de protección como parte de las mediciones para la liberación de la instalación.'
      },
      {
        q: '¿Qué normativa de Higiene y Seguridad en el Trabajo se cita como referencia en este procedimiento?',
        options: ['Ley 24.557', 'Ley de Higiene y Seguridad en el Trabajo 19.587 y sus decretos reglamentarios', 'Ley 20.744', 'Ley 26.773', 'No se cita ninguna ley de higiene y seguridad'],
        correct: 1,
        explanation: 'El procedimiento cita entre sus referencias: "Ley de Higiene y Seguridad en el Trabajo 19587 y sus decretos reglamentarios."'
      },
    ]
  },
  {
    id: 'ob074',
    name: 'OPS-PO-OB Nº 074 - Tendido de Tuberia (Monotubo-Bitubo-Tritubo)',
    color: '#bf566e',
    questions: [
      {
        q: '¿Qué medida de seguridad debe adoptarse al colocar el carrete de tubo* para el montaje?',
        options: ['Colocarlo en una pendiente para facilitar el desenrollado', 'Colocarse en terreno firme y nivelado, para evitar vuelco y golpe al operario', 'No requiere ninguna condición especial del terreno', 'Colocarse únicamente sobre superficie de hormigón', 'Debe colocarse en movimiento constante'],
        correct: 1,
        explanation: 'El procedimiento indica: "El carrete deberá colocarse en terreno firme y nivelado, para evitar vuelco y golpe al operario."'
      },
      {
        q: '¿Qué riesgo se busca eliminar al planificar que el personal no ingrese al interior de la excavación durante el tendido del tubo?',
        options: ['El riesgo de manchar la ropa de trabajo', 'El riesgo de atrapamiento por desmoronamiento', 'El riesgo de perder herramientas en la zanja', 'El riesgo de retrasar el cronograma', 'El riesgo de contaminar el material de relleno'],
        correct: 1,
        explanation: 'El procedimiento establece: "Se deberá planificar de tal forma de evitar que el personal ingrese al interior de la excavación, eliminando el riesgo de atrapamiento por desmoronamiento."'
      },
      {
        q: '¿Qué se debe evitar al planificar los cruces con interferencias durante el tendido de tubería?',
        options: ['Usar maquinaria pesada en el cruce', 'Exponer al operario a la línea de fuego de la presión de ductos y la electrocución por cruces con líneas eléctricas', 'Realizar el cruce en horario diurno', 'Utilizar más de dos operarios en el cruce', 'Usar arena en el relleno del cruce'],
        correct: 1,
        explanation: 'El procedimiento indica: "Se deben planificar los cruces con interferencias para evitar exponer al operario a la línea de fuego de la presión de ductos, electrocución por cruces con líneas eléctricas."'
      },
      {
        q: '¿Qué dispositivo de retención debe colocarse en el extremo del tubo durante el barrido con aire para evitar que la bola de verificación sea disparada?',
        options: ['Una tapa de goma simple', 'Una cesta de retención y ranurada asegurada en el extremo del tubo', 'Una válvula de alivio manual', 'Un tapón de madera', 'No se requiere ningún dispositivo'],
        correct: 1,
        explanation: 'El procedimiento establece: "Riesgo: principalmente en la salida de la bola de verificación, deberá colocarse una cesta de retención y ranurada en el extremo del tubo asegurada para evitar ser disparada."'
      },
      {
        q: '¿Qué "Reglas para cuidar vidas" se deben cumplir según este procedimiento?',
        options: ['Regla N°1: Manejo defensivo', 'N°4: Excavaciones, N°5: Área de Proyección y Contacto, N°6: Bloqueo y etiquetado', 'Regla N°2: Uso de EPP y N°3: Higiene personal', 'Solo la regla de uso de celular', 'No se mencionan reglas para cuidar vidas en este procedimiento'],
        correct: 1,
        explanation: 'El procedimiento indica: "Cumplir con las Reglas para cuidar vidas N°4: Excavaciones, N°5: Área de Proyección y Contacto, N°6 Bloqueo y etiquetado, y la raíz del árbol Planificar."'
      },
    ]
  },
  {
    id: 'ob075',
    name: 'OPS-PO-OB Nº 075 - Plan para Control del Tráfico',
    color: '#bf5666',
    questions: [
      {
        q: '¿Cómo se define a un "Vigía" en este procedimiento?',
        options: ['Un operario encargado exclusivamente de la limpieza del sitio', 'Un colaborador capacitado y competente que se encarga de dirigir y supervisar el movimiento de camiones y maquinaria pesada', 'El responsable de facturación de la obra', 'Un cargo administrativo sin funciones de campo', 'El encargado de la seguridad perimetral nocturna únicamente'],
        correct: 1,
        explanation: 'El procedimiento define: "Vigía: Colaborador capacitado y competente que se encarga de dirigir y supervisar el movimiento de camiones y maquinaria pesada en obras de construcción y zonas industriales."'
      },
      {
        q: '¿Cuándo se debe designar un vigía según el procedimiento?',
        options: ['Siempre, independientemente de la tecnología disponible', 'Únicamente cuando los equipos o vehículos no cuenten con sistemas tecnológicos de asistencia para la detección de puntos ciegos', 'Solo durante la noche', 'Nunca, ya que la tecnología siempre reemplaza al vigía', 'Solo si lo solicita el cliente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Asignación de vigía: Se deberá designar un vigía únicamente cuando los equipos o vehículos no cuenten con sistemas tecnológicos de asistencia para la detección de puntos ciegos, tales como cámaras panorámicas de 360°."'
      },
      {
        q: '¿Qué elementos debe tener el vigía para su identificación y comunicación?',
        options: ['Un megáfono eléctrico únicamente', 'Chaleco reflectivo de alta visibilidad, paleta o cartel de Pare/Siga, silbato y radio de comunicación', 'Solo un silbato', 'Un casco de color distintivo sin otros elementos', 'Un handy sin chaleco'],
        correct: 1,
        explanation: 'El procedimiento establece: "El vigía deberá contar con los elementos necesarios para su identificación y comunicación, incluyendo chaleco reflectivo de alta visibilidad, paleta o cartel de Pare/Siga, silbato y radio de comunicación."'
      },
      {
        q: '¿Qué riesgos significativos se mencionan por el uso de vehículos en movimiento en operaciones de carga y descarga?',
        options: ['Solo el riesgo de demora en el cronograma', 'Vuelco de equipos en terrenos irregulares, atropello/aplastamiento, caída de cargas y choque o colisión', 'Únicamente el desgaste de neumáticos', 'Solo el consumo excesivo de combustible', 'No se mencionan riesgos significativos'],
        correct: 1,
        explanation: 'El procedimiento indica: "pueden ser peligrosas y plantear varios riesgos significativos: Posibilidad de que los equipos/vehículos vuelquen en terrenos irregulares. Riesgo de atropello/aplastamiento... Posibilidad de que se caigan las cargas... Riesgo de choque o colisión contra peatones, instalaciones, equipos."'
      },
      {
        q: '¿Qué debe hacer el vigía si está cansado y no puede concentrarse en su tarea?',
        options: ['Continuar trabajando igual hasta el final del turno', 'Dar aviso al supervisor para que otro vigía lo reemplace', 'Tomarse un descanso sin avisar a nadie', 'Delegar la tarea en cualquier operario cercano', 'Reducir el ritmo de señalización sin informar'],
        correct: 1,
        explanation: 'El procedimiento establece: "Si está cansado y no puede concentrarse en su tarea, deberá dar aviso al supervisor para que otro vigía lo reemplace."'
      },
      {
        q: '¿Qué dispositivo portátil tiene prohibido usar el vigía mientras controla un vehículo o equipo en movimiento?',
        options: ['La radio de comunicación asignada para la tarea', 'Teléfonos móviles, tabletas o sistemas de navegación por satélite', 'El silbato reglamentario', 'La paleta de Pare/Siga', 'El chaleco reflectivo'],
        correct: 1,
        explanation: 'El procedimiento indica: "Prohibir el uso de dispositivos portátiles (como teléfonos móviles, tabletas, sistemas de navegación por satélite) mientras se controla un vehículo/equipo en movimiento."'
      },
      {
        q: '¿Qué requisito deben cumplir las personas autorizadas para operar un vehículo o equipo?',
        options: ['Solo tener más de 18 años', 'Contar con licencias habilitantes, LINTI y cursos de manejo defensivo teórico-práctico', 'Ser empleado de planta permanente únicamente', 'Tener experiencia previa sin certificación formal', 'No se requiere ningún requisito formal'],
        correct: 1,
        explanation: 'El procedimiento establece: "Solo las personas autorizadas/aprobadas (licencias habilitantes, LINTI, cursos de manejo defensivo teórico-práctico flota liviana y pesada) podrán operar un vehículo o equipo."'
      },
    ]
  },
  {
    id: 'pre001',
    name: 'OPS-PO-PRE N° 001 - Precomisionado',
    color: '#bf565e',
    questions: [
      {
        q: 'Según las responsabilidades del Jefe de Obra, ¿con quiénes debe planificar la consignación de las instalaciones a intervenir y evaluar los riesgos?',
        options: ['Con el supervisor y el técnico en seguridad', 'Únicamente con el cliente', 'Con el Departamento de Calidad exclusivamente', 'Con el Vendor del equipamiento', 'Con el Gerente de Logística'],
        correct: 0,
        explanation: 'El procedimiento indica que el Jefe de Obra debe "Planificar la actividad de consignación de las instalaciones a intervenir y evaluar riesgos en conjunto con el supervisor y técnico en seguridad."'
      },
      {
        q: '¿Qué debe controlar el Jefe de Obra respecto de las barreras de seguridad antes del inicio de las actividades?',
        options: ['Que estén pintadas de color reglamentario', 'Que sean eficaces y estén en óptimas condiciones', 'Que hayan sido aprobadas por el cliente únicamente', 'Que no excedan un determinado costo', 'Que estén firmadas por el Departamento de Calidad'],
        correct: 1,
        explanation: 'El procedimiento indica: "Controlar que las barreras de seguridad dispuestas sean eficaces y estén en óptimas condiciones previo al inicio de las actividades."'
      },
      {
        q: '¿Qué tarea en materia de seguridad deben realizar los Supervisores acorde a la tarea a desarrollar?',
        options: ['El permiso de trabajo acorde a la tarea a realizar', 'El Status Index del Subsistema', 'El Acta de Cierre de Equipo', 'El listado de bloqueos y consignaciones para el cliente', 'El dossier de Precomisionado y Comisionado'],
        correct: 0,
        explanation: 'El procedimiento indica que los Supervisores deben "Realizar el permiso de trabajo acorde a la tarea a realizar."'
      },
      {
        q: '¿Qué deben confeccionar los Operarios, participando activamente de la evaluación de peligros y control de riesgos previo a la ejecución de las actividades?',
        options: ['El Check List de la especialidad eléctrica', 'El Análisis de Trabajo Seguro (ATS)', 'El Plan de Izaje', 'El Punch List de pendientes', 'El certificado de calibración de instrumentos'],
        correct: 1,
        explanation: 'El procedimiento indica: "Participar activamente de la evaluación de peligros y control de riesgos, previo a la ejecución de las actividades. Confeccionar el análisis de tarea segura (ATS)."'
      },
      {
        q: '¿Qué deben leer los Operarios junto al técnico en seguridad antes de ejecutar la tarea?',
        options: ['El Análisis de Riesgo Operativo (ARO)', 'El Manual de Gestión Integrado (OPS-MGI)', 'El Listado de Equipos del proyecto', 'El Plan de Calidad de I&C', 'Las recomendaciones del Vendor'],
        correct: 0,
        explanation: 'El procedimiento indica: "Leer junto al técnico en seguridad el análisis de riesgo operativo (ARO)."'
      },
      {
        q: 'Según las responsabilidades de los Operarios, ¿qué está prohibido realizar sin la debida autorización?',
        options: ['Completar el Check List de Precomisionado', 'Operar cualquier equipo', 'Mantener el lugar de trabajo en orden y limpieza', 'Conocer el presente procedimiento', 'Participar de la reunión de planificación'],
        correct: 1,
        explanation: 'El procedimiento indica: "No operar ningún equipo sin autorización."'
      },
      {
        q: '¿A quién deben difundir los Técnicos en Seguridad el Análisis de Riesgo Operativo (ARO)?',
        options: ['Solo al Jefe de Obra', 'A todo el personal interviniente en la tarea', 'Únicamente al Departamento de Calidad', 'Solo a los Vendors', 'Solo al cliente'],
        correct: 1,
        explanation: 'El procedimiento indica: "Difundir el análisis de riesgo operativo (ARO) a todo el personal interviniente en la tarea."'
      },
      {
        q: 'Según las recomendaciones de seguridad del procedimiento, ¿qué EPP debe asegurarse que usen todos los trabajadores durante el Precomisionado y Comisionado?',
        options: ['Cascos, guantes, gafas de seguridad, mameluco ignífugo y calzado de seguridad, utilizando arnés de cuerpo completo cuando sea necesario', 'Únicamente mameluco ignífugo', 'Solo gafas de seguridad y calzado común', 'Guantes dieléctricos exclusivamente', 'Casco y protección auditiva solamente'],
        correct: 0,
        explanation: 'El procedimiento indica: "Asegurarse de que todos los trabajadores usen el EPP adecuado, incluyendo cascos, guantes, gafas de seguridad, mameluco ignífugo y calzado de seguridad. En caso de ser necesario, se utilizará arnés de cuerpo completo."'
      },
      {
        q: '¿Qué práctica diaria de coordinación y comunicación establece el procedimiento, además de aplicar un rol de llamada ante un evento no deseado?',
        options: ['Una charla diaria de 5 minutos indicando en qué condición se encuentra la planta', 'Una reunión semanal con el cliente', 'Un simulacro mensual de emergencia', 'Una auditoría diaria de documentación de calidad', 'Un reporte fotográfico diario de avance de obra'],
        correct: 0,
        explanation: 'El procedimiento indica: "Realizar una charla diaria de 5 minutos indicando en qué condición se encuentra la planta. Aplicar rol de llamada en caso de un evento no deseado, cumpliendo con el procedimiento OPS-PG N°007 - Plan de respuesta ante emergencia."'
      },
    ]
  },
];

// Id estable para una pregunta (no depende de su posición en el array, así
// que sigue sirviendo aunque se reordenen o se agreguen preguntas). Se usa
// para poder "eliminar" una pregunta reportada (ver excludedQuestions en
// Firestore) sin tener que tocar este archivo ni volver a publicar la app.
function questionId(catId, qtext){
  const s = String(catId || '') + '::' + String(qtext || '');
  let h = 5381;
  for(let i = 0; i < s.length; i++){
    h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  }
  return 'q' + (h >>> 0).toString(36);
}
