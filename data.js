// Fuente: Google Sheet (pestañas Instituciones y Programas TyT). Solo programas técnicos.
const IE = {
"Aguadas":["El Edén","Encimadas","La Mermita","Rioarriba","San Antonio de Arma","Viboral"],
"Anserma":["Alto Nubia","El Horro","Gómez Fernandez","Jerónimo de Tejelo","Juan XXIII","Ocuzca","San Pedro"],
"Aranzazu":["Alegrías","Juan Crisóstomo Osorio","Pío XI"],
"Belalcázar":["El Águila","El Madroño","San Isidro"],
"Chinchiná":["Eduardo Gómez Arrubla","El Trébol","Naranjal"],
"Filadelfia":["Antonio Nariño","Crisanto Luque","Filadelfia"],
"La Dorada":["Buenavista","El Japón","Guarinocito","Purnio"],
"La Merced":["La Felisa","Llanadas"],
"Manizales":["Adolfo Hoyos Ocampo","Giovanni Montini","Granada","José Antonio Galán","La Cabaña","La Linda","La Palma","La Trinidad","La Violeta","Maltería","María Goretti","Miguel Antonio Caro","Rafael Pombo","San Peregrino","Seráfico San Antonio de Padua"],
"Manzanares":["Aguabonita","Gregorio Gutiérrez González","José Antonio Galán","Llanadas","Manzanares","Romeral"],
"Marmato":["Cabras","El Llano","General Ramón Marín","Marmato","Rafael Pombo"],
"Marquetalia":["Antonio María Hincapié","El Placer","La Quiebra","Patio Bonito"],
"Marulanda":["Efrén Cardona Chica","Montebonito"],
"Neira":["Aguacatal","El Roble","Llanogrande","Pío XII","Pueblo Rico","San Luis"],
"Norcasia":["La Estrella"],
"Pácora":["Francisco José de Caldas","La Milagrosa","Las Coles","Mariscal Robledo"],
"Palestina":["Cartagena","José María Carbonell","Santágueda"],
"Pensilvania":["Camilo Olimpo Cardona","Daniel María López Rodríguez","Francisco Julian Olaya","Guacas","John F. Kennedy","La Rioja","Pablo VI","Santa Rita"],
"Riosucio":["Florencia","Nuestra Señora de Fátima"],
"Risaralda":["Francisco José de Caldas","Gabriel García Márquez","Quiebra de Santa Barbara"],
"Salamina":["El Perro","Luis Felipe Gutiérrez Loaiza","San Félix"],
"Samaná":["Dulce Nombre","El Bosque","El Silencio","Encimadas","Félix Naranjo","Pío XII","Rancho Largo"],
"San José":["La Libertad"],
"Supía":["Hojas Anchas","Obispo","Supía"],
"Victoria":["Cañaveral","Isaza"],
"Villamaría":["Colombia","Fortunato Gaviria Botero","Partidas","Pío XII"],
"Viterbo":["El Socorro"]};
const PROG = {
"Autónoma de Manizales":["Técnico Profesional en Control Industrial","Técnico Profesional en Mantenimiento Mecánico","Técnico Profesional en Programación de Computadores"],
"Católica de Manizales":["Técnico Profesional en Análisis de Alimentos","Técnico Profesional en Internet de las Cosas","Técnico Profesional en Operación de Empresas Turísticas","Técnico Profesional en Procesamiento Agroindustrial"],
"de Caldas":["Técnico Profesional en Formulación e Implementación de Proyectos Agropecuarios","Técnico Profesional en Producción Agrícola","Técnico Profesional en Producción Cafetera","Técnico Profesional en Saneamiento Ambiental"],
"de Manizales":["Técnico Profesional en Archivistica","Técnico Profesional en Archivistica (modalidad combinada)","Técnico Profesional en Atención al Cliente","Técnico Profesional en Atención al Cliente (modalidad combinada)","Técnico Profesional en Configuración de Servicios para Comercio Electrónico","Técnico Profesional en Configuración de Servicios para Comercio Electrónico (modalidad combinada)","Técnico Profesional en Gestión Comercial del Sector Agropecuario","Técnico Profesional en Gestión Comercial del Sector Agropecuario (modalidad combinada)"],
"IES CINOC":["Técnico Profesional en Procesos Contables","Técnico Profesional en Procesos Empresariales","Técnico Profesional en Producción Forestal"]};
const UNI = Object.fromEntries(Object.keys(PROG).map(k=>[k,(k==="IES CINOC"?"":"Universidad ")+k]));
// Rellena un <select> dependiente: fill(select, lista, placeholder)
function fill(sel, items, ph){ sel.innerHTML = `<option value="">${ph}</option>` + items.map(i=>`<option>${i}</option>`).join(""); sel.disabled = !items.length; }
