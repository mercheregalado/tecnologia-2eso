/* CONTENIDO DE LAS ACTIVIDADES (editable). Tipos de parte:
   texto  → respuesta escrita (claves: grupos de palabras que debe contener; modelo: respuesta de ejemplo)
   rel    → filas [enunciado, respuesta correcta o lista de correctas] con opciones op (["A","texto"] o "texto")
   multi  → casillas: op = opciones, ok = las correctas */
const CAT=["alimentación","vestido","transporte","ocio","salud e higiene","comunicación","trabajo","refugio"];
const ACC=["PENSAR","HACER","COMPROBAR"];
const CAJA=["Pintar y decorar la caja","Unir las piezas de la base, los laterales y la tapa mediante bisagras","Limar las piezas","Diseñar la caja: primero pensar y luego hacer los planos","Marcar sobre el material las piezas diseñadas y cortar"];
const MEM=["Portada","Índice","Definición de la propuesta","Investigación","Soluciones posibles","Descripción de la solución elegida","Planos de construcción","Planificación","Realización","Pruebas finales y conclusiones"];
const ACTS=[
{t:"¡Define la tecnología!",pista:"Infografía 1 · «¿Qué es la Tecnología?»",
 enun:"Completa la definición de tecnología con las palabras clave que faltan. Después escribe un ejemplo de conocimiento y otro de técnica que se utilicen para resolver un problema.",
 partes:[
 {tipo:"huecos",et:"Completa la definición con las palabras clave",texto:"Es el conjunto de {0} y {1} que utilizamos para satisfacer {2} y resolver {3}.",
  h:[["conocimientos","conocimiento","técnicas","técnica","tecnicas","tecnica"],["conocimientos","conocimiento","técnicas","técnica","tecnicas","tecnica"],["necesidades","necesidad"],["problemas","problema"]],
  modelo:"Es el conjunto de conocimientos y técnicas que utilizamos para satisfacer necesidades y resolver problemas."},
 {tipo:"texto",et:"Un ejemplo de conocimiento",modelo:"Física, matemáticas, dibujo…"},
 {tipo:"texto",et:"Un ejemplo de técnica",modelo:"Máquinas, herramientas y procedimientos (por ejemplo, serrar con una sierra)."}]},
{t:"¿Qué necesidad cubren?",pista:"Infografía 1 · «¿Qué necesidades cubre?»",
 enun:"Indica qué necesidad cubre principalmente cada producto.",
 partes:[{tipo:"rel",op:CAT,filas:[["Moto","transporte"],["Cepillo","salud e higiene"],["Microondas","alimentación"],["Ordenador",["trabajo","comunicación","ocio"]],["Metro","transporte"],["Nevera","alimentación"],["Teléfono móvil","comunicación"],["Televisión","ocio"],["Aparato de rayos X","salud e higiene"],["Tienda de campaña","refugio"],["Zapatillas de deporte",["vestido","ocio"]]]}]},
{t:"Las fases del método de proyectos",pista:"Infografía 1 · «El Método de Proyectos»",
 enun:"Relaciona cada fase con una de las tres grandes acciones: PENSAR, HACER o COMPROBAR.",
 partes:[{tipo:"rel",op:ACC,filas:[["Planteamiento del problema","PENSAR"],["Búsqueda de información","PENSAR"],["Diseño","PENSAR"],["Planificación","HACER"],["Construcción","HACER"],["Comprobación (evaluación)","COMPROBAR"]]}]},
{t:"¡Construimos una caja!",pista:"Infografía 1 · «Las fases del método de proyectos»",
 enun:"Ordena las instrucciones para construir una caja (del 1 al 5). Después indica cuáles son de PENSAR y cuáles de HACER, y cuándo comprobarías la caja.",
 partes:[
 {tipo:"rel",et:"a) Ordena los pasos",op:[["1","1.º"],["2","2.º"],["3","3.º"],["4","4.º"],["5","5.º"]],filas:CAJA.map((c,i)=>[c,["5","4","3","1","2"][i]])},
 {tipo:"rel",et:"b) ¿PENSAR o HACER?",op:["PENSAR","HACER"],filas:CAJA.map((c,i)=>[c,i==3?"PENSAR":"HACER"])},
 {tipo:"rel",et:"c) ¿Cuándo compruebas que está bien construida?",op:["Antes de empezar a diseñarla","Al terminar de construirla","Solo mientras la pinto"],filas:[["Compruebo que la caja cierra bien y es resistente…","Al terminar de construirla"]]}]},
{t:"El esqueleto de la memoria",pista:"Infografía 2 · «¿Qué debe incluir la Memoria?»",
 enun:"Relaciona cada apartado con lo que debe aparecer en él.",
 partes:[{tipo:"rel",op:[["A","Dibujos o esquemas necesarios para construir."],["B","Qué hemos hecho y cómo lo hemos llevado a cabo."],["C","Título del proyecto y datos del equipo."],["D","Comprobar si funciona y explicar qué mejoraríamos."],["E","Lista ordenada de los apartados y sus páginas."],["F","Qué problema tenemos que resolver o qué nos piden."],["G","Información consultada para conocer mejor el problema."],["H","Ideas diferentes que podríamos construir."],["I","Herramientas, materiales y reparto de tareas."],["J","Explicación de qué vamos a hacer y por qué elegimos esa opción."]],
  filas:MEM.map((m,i)=>[(i+1)+". "+m,"CEFGHJAIBD"[i]])}]},
{t:"Detectives de memorias",pista:"Infografía 2 · «¿Qué debe incluir la Memoria?»",
 enun:"Un equipo ha entregado una memoria con estos apartados: portada, índice, definición de la propuesta, investigación, planos y realización. Marca los apartados que FALTAN.",
 partes:[
 {tipo:"multi",et:"Apartados que faltan",op:MEM,ok:["Soluciones posibles","Descripción de la solución elegida","Planificación","Pruebas finales y conclusiones"]}]},
{t:"¿Buen compañero o compañero desastre?",pista:"Infografía 2 · «¿Cómo trabajamos en grupo?»",
 enun:"Lee cada situación y marca si es una conducta adecuada (SÍ) o inadecuada (NO).",
 partes:[
 {tipo:"rel",op:["SÍ","NO"],filas:[["Escuchar atentamente a los compañeros","SÍ"],["Dejar que una sola persona haga todo el trabajo","NO"],["Valorar las ideas de los demás","SÍ"],["Imponer siempre mi propia decisión","NO"],["Repartir las tareas de forma equilibrada","SÍ"],["Interrumpir cuando otra persona está hablando","NO"],["Ayudar a quien tiene dificultades","SÍ"],["Cumplir los acuerdos del grupo","SÍ"]]}]},
{t:"Cada persona tiene una misión",pista:"Infografía 2 · «Repartimos las tareas»",
 enun:"Relaciona cada responsabilidad con la tarea correspondiente.",
 partes:[
 {tipo:"rel",op:[["A","Mantiene ordenado el espacio y ayuda a dejarlo limpio."],["B","Organiza el trabajo del grupo y recuerda los acuerdos."],["C","Anota la información y se encarga de las cuentas."],["D","Controla y cuida las herramientas que se utilizan."],["E","Comprueba qué materiales hacen falta y los prepara."]],filas:[["Coordinador/a","B"],["Encargado/a de herramientas","D"],["Encargado/a de materiales","E"],["Encargado/a de limpieza","A"],["Secretario/a o tesorero/a","C"]]}]}
];
