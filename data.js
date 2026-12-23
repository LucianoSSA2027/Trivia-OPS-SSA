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
  },];
