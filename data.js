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
  }
];
