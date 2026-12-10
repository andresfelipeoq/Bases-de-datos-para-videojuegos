"use strict";
/* [titulo, texto, demo]; demo = ['pregunta',[etiqueta,resultado],...] o nombre de demo especial */
const MODULOS = [
{ id:"m1", cls:"a", nombre:"Módulo 1: Introducción a las Bases de Datos para Videojuegos",
  intro:"Todo juego recuerda algo: quién eres, qué tienes y hasta dónde llegaste. Con juegos conectados, servicios en vivo y experiencias personalizadas por IA, los datos se convirtieron en parte central del diseño y la base de datos es el cimiento que los sostiene.",
  t:[
   ["Conceptos fundamentales y su aplicación en videojuegos","Una base de datos organiza información para consultarla, modificarla y protegerla de forma segura. En un juego guarda perfiles, inventarios, partidas, logros y compras. Existen modelos relacionales, que usan tablas y SQL, y modelos no relacionales como documentos, clave-valor y grafos. Hoy muchos estudios combinan varios según cada necesidad.",["Necesito guardar:",["Perfil y compras","Relacional: exige consistencia y relaciones claras."],["Sesión y ranking en vivo","Clave-valor en memoria: lecturas ultrarrápidas."],["Configuración flexible","Documentos: cada jugador puede tener campos distintos."],["Amigos y alianzas","Grafos: ideales para relaciones entre jugadores."]]],
   ["Modelado de datos: entidades, atributos y relaciones","Una entidad es algo del juego que merece una tabla, como Jugador, Objeto o Partida. Sus atributos la describen y las relaciones las conectan: un jugador tiene muchos objetos, y un objeto puede pertenecer a muchos jugadores. Un buen modelo se dibuja antes de programar y evita rediseños costosos.","er"]]},
{ id:"m2", cls:"b", nombre:"Módulo 2: Diseño de la Estructura de la Base de Datos",
  intro:"Diseñar bien al inicio ahorra meses después. Un esquema claro soporta millones de jugadores, nuevas temporadas y contenido adicional sin romper lo existente.",
  t:[
   ["Identificación de los datos a almacenar y sus requerimientos","Se parte de preguntas: qué debe recordar el juego, durante cuánto tiempo y con qué rapidez debe leerse. Algunos datos son permanentes, como el perfil, y otros temporales, como la posición actual en un combate. También se definen requisitos de seguridad, privacidad y volumen esperado.",["¿Se guarda en la base de datos?",["Nombre de usuario","Sí, es permanente."],["Posición exacta cada segundo","No, es temporal y vive en memoria."],["Compras realizadas","Sí, con máxima integridad."],["Puntaje final de la partida","Sí, para ranking y estadísticas."]]],
   ["Diseño de tablas y relaciones","Cada entidad pasa a ser una tabla con clave primaria, y las relaciones se expresan con claves foráneas. Para relaciones de muchos a muchos se crea una tabla intermedia. Elige un jugador y observa cómo una consulta con JOIN trae sus objetos.","tablas"],
   ["Normalización para evitar redundancias y anomalías","Normalizar es repartir los datos para que cada hecho aparezca una sola vez. Así se evitan errores al insertar, actualizar o borrar. Cambia el modo y renombra un objeto para ver la diferencia.","norm"]]},
{ id:"m3", cls:"a", nombre:"Módulo 3: Implementación de la Base de Datos en el Videojuego",
  intro:"Pasar del diseño a la realidad: elegir el sistema, crear las tablas y conectar el código del juego para guardar y recuperar información sin que el jugador lo note.",
  t:[
   ["Selección de un sistema de gestión de bases de datos","La elección depende del tipo de juego y de la plataforma. SQLite funciona sin servidor y es muy usado en móviles y prototipos. PostgreSQL y MySQL atienden juegos en línea. Redis acelera sesiones y rankings, y MongoDB aporta flexibilidad en documentos. Los servicios en la nube reducen la administración.",["Mi proyecto es:",["Juego móvil sin conexión","SQLite: integrado en el dispositivo."],["Juego en línea con compras","PostgreSQL o MySQL: transacciones sólidas."],["Ranking global","Redis para lecturas rápidas."],["Prototipo para clase","SQLite: cero instalación."]]],
   ["Creación de la base de datos y sus tablas en el entorno de desarrollo","Con sentencias SQL como CREATE TABLE se definen columnas, tipos, claves y restricciones. Se versionan los cambios mediante migraciones para que todo el equipo tenga el mismo esquema. Mira arriba cómo cada sentencia cambia la tabla de jugadores.",["Sentencia:",["CREATE TABLE","Define la estructura: columnas, tipos y claves."],["INSERT","Agrega una fila nueva."],["UPDATE","Modifica filas que cumplen una condición."],["DELETE","Elimina filas con un WHERE preciso."]]],
   ["Integración con el código del juego","El código del juego no debe mezclar SQL por todas partes. Se crea una capa de acceso a datos que ofrece funciones claras como guardarProgreso o cargarJugador. Se usan consultas parametrizadas para evitar inyección SQL y operaciones asíncronas para no congelar el juego.",["Al terminar un nivel:",["Guardar en el momento","Seguro, pero puede causar pausas."],["Guardar en segundo plano","Fluido: se usa una cola de escritura."],["Guardar al salir","Riesgo de perder datos si el juego se cierra."]]]]},
{ id:"m4", cls:"b", nombre:"Módulo 4: Gestión de la Interacción con el Jugador",
  intro:"Los datos hacen que el jugador sienta que el juego lo conoce. Progreso, estadísticas y personalización fidelizan y permiten ajustar la experiencia de cada persona.",
  t:[
   ["Almacenamiento del progreso y estadísticas","Se registran nivel, logros, tiempo jugado, victorias y derrotas. Esas estadísticas alimentan perfiles, rankings y análisis para balancear el juego. Gana y pierde partidas y observa cómo cambia el porcentaje de victorias.","stats"],
   ["Sistemas de guardado y carga de partidas","Guardar es serializar el estado del juego y almacenarlo; cargar es leerlo y reconstruir el mundo. Conviene usar versiones del formato y varias ranuras. Este ejemplo usa el almacenamiento de tu navegador: juega, guarda, recarga la página y carga.","save"],
   ["Personalización según acciones y preferencias","Al registrar cómo juega cada persona, el juego puede ajustar dificultad, sugerir contenido o cambiar la interfaz. Esto exige respetar la privacidad y pedir consentimiento para el uso de datos.",["Si el jugador...",["Falla mucho un nivel","Ofrece una pista o baja la dificultad."],["Prefiere el sigilo","Sugiere misiones y objetos de ese estilo."],["Juega de noche","Activa un tema oscuro automáticamente."],["Compra solo cosméticos","Muestra más opciones estéticas."]]]]},
{ id:"m5", cls:"a", fin:true, nombre:"Módulo 5: Proyecto Final de Bases de Datos para Videojuegos",
  intro:"Aplica todo en un juego propio con su base de datos completa: del modelo al guardado de partidas.",
  t:[
   ["Planeación y entrega del proyecto","Define el juego, sus datos y su alcance. Entrega el modelo entidad-relación, las tablas normalizadas, la integración con el código y una demostración del guardado y la carga. Marca tu avance en la lista.","check"],
   ["Criterios de calidad","Un buen proyecto tiene un esquema limpio, consultas seguras, datos de prueba y documentación breve. Probar con muchos registros muestra si el diseño aguanta el crecimiento.",["Revisión:",["Esquema","Sin redundancias y con claves definidas."],["Seguridad","Consultas parametrizadas y datos protegidos."],["Rendimiento","Índices en las columnas más consultadas."],["Documentación","Diagrama y diccionario de datos."]]]]}
];

const app = document.getElementById("app");
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const box = q => { const b = el("div", "demo"); b.appendChild(el("p", "q", q)); return b; };
const btn = (l, f) => { const b = el("button", "", l); b.type = "button"; b.onclick = f; return b; };
const barra = () => { const b = el("div", "bar"), i = document.createElement("i"); b.appendChild(i); return [b, i]; };
const live = o => { o.setAttribute("aria-live", "polite"); return o; };

function demoChoices(d) {
  const b = box(d[0]), o = el("div", "opts"), out = live(el("p", "out", "Selecciona una opción."));
  d.slice(1).forEach(([l, r]) => o.appendChild(btn(l, () => out.textContent = r))); b.append(o, out); return b;
}
function demoEr() {
  const E = { Jugador: ["Atributos: id, nombre, correo, nivel.", "Relación: un jugador tiene muchas partidas y muchos objetos."], Objeto: ["Atributos: id, nombre, rareza, daño.", "Relación: muchos objetos pueden estar en muchos inventarios."], Partida: ["Atributos: id, fecha, duración, puntaje.", "Relación: cada partida pertenece a un jugador."], Logro: ["Atributos: id, título, puntos.", "Relación: muchos jugadores pueden desbloquear el mismo logro."] };
  const b = box("Elige una entidad:"), o = el("div", "opts"), out = live(el("p", "out", "Toca una entidad para ver su modelo."));
  Object.keys(E).forEach(k => o.appendChild(btn(k, () => out.textContent = E[k].join(" ")))); b.append(o, out); return b;
}
function demoTablas() {
  const J = { 1: "Nova", 2: "Pixel" }, O = [[1, "Espada"], [1, "Poción"], [2, "Escudo"], [2, "Llave"], [2, "Mapa"]];
  const b = box("Consulta los objetos de:"), o = el("div", "opts"), out = live(el("p", "out", "Elige un jugador.")), lista = el("div");
  [1, 2].forEach(id => o.appendChild(btn(J[id], () => { out.textContent = "SELECT o.nombre FROM objetos o JOIN jugadores j ON o.jugador_id = j.id WHERE j.id = " + id + ";"; lista.textContent = ""; O.filter(x => x[0] === id).forEach(x => lista.appendChild(el("span", "chip", x[1]))); })));
  b.append(o, out, lista); return b;
}
function demoNorm() {
  const b = box("Modo de la base de datos:"), out = live(el("p", "out")); let norm = false;
  const m = btn("", () => { norm = !norm; u(); }), r = btn("Renombrar objeto Espada", () => { out.textContent = norm ? "Normalizada: 1 fila modificada en la tabla objetos. Todos los jugadores ven el cambio." : "Sin normalizar: 4 filas repetidas deben cambiarse. Si olvidas una, los datos quedan inconsistentes."; });
  const u = () => { m.textContent = "Modo: " + (norm ? "normalizada" : "sin normalizar"); out.textContent = norm ? "El nombre del objeto vive en una sola fila y las demás tablas lo referencian por id." : "El nombre Espada se repite en cada inventario que la contiene."; };
  u(); b.append(m, " ", r, out); return b;
}
function demoStats() {
  const b = box("Registra una partida:"), out = live(el("p", "out")), [br, fi] = barra(); let v = 0, d = 0;
  const u = () => { const t = v + d, p = t ? Math.round(100 * v / t) : 0; fi.style.width = p + "%"; out.textContent = "Partidas " + t + ", victorias " + v + ", derrotas " + d + ". Porcentaje de victorias: " + p + "%."; };
  u(); b.append(btn("Ganar", () => { v++; u(); }), " ", btn("Perder", () => { d++; u(); }), br, out); return b;
}
function demoSave() {
  const K = "bdv_partida", b = box("Partida actual:"), out = live(el("p", "out")); let s = { nivel: 1, monedas: 0 };
  const mostrar = (m) => out.textContent = "Nivel " + s.nivel + ", monedas " + s.monedas + ". " + (m || "");
  const seguro = f => { try { return f(); } catch (e) { return null; } };
  mostrar();
  b.append(btn("Jugar", () => { s.nivel++; s.monedas += 10; mostrar(); }), " ",
    btn("Guardar", () => { const ok = seguro(() => { localStorage.setItem(K, JSON.stringify(s)); return true; }); mostrar(ok ? "Partida guardada." : "No se pudo guardar en este navegador."); }), " ",
    btn("Cargar", () => { const r = seguro(() => localStorage.getItem(K)); if (r) { s = JSON.parse(r); mostrar("Partida cargada."); } else mostrar("No hay partida guardada."); }), " ",
    btn("Borrar", () => { seguro(() => localStorage.removeItem(K)); mostrar("Guardado eliminado."); }), out);
  return b;
}
function demoCheck() {
  const L = ["Modelo entidad-relación", "Tablas normalizadas", "Sistema de gestión elegido", "Guardado y carga de partidas", "Estadísticas del jugador", "Pruebas y documentación"];
  const b = box("Avance del proyecto:"), out = live(el("p", "out")), [br, fi] = barra();
  const u = () => { const n = b.querySelectorAll("input:checked").length; fi.style.width = Math.round(100 * n / L.length) + "%"; out.textContent = n + " de " + L.length + " listos" + (n === L.length ? ". Proyecto completo." : "."); };
  L.forEach(t => { const lb = el("label", "ck"), c = document.createElement("input"); c.type = "checkbox"; c.onchange = u; lb.append(c, " " + t); b.appendChild(lb); });
  b.append(br, out); u(); return b;
}
const DEMOS = { er: demoEr, tablas: demoTablas, norm: demoNorm, stats: demoStats, save: demoSave, check: demoCheck };

const jump = document.getElementById("jump");
MODULOS.forEach((m, k) => {
  const sec = el("section", "mod " + m.cls); sec.id = m.id;
  const inner = el("div", "inner"), bt = el("button", "mod-btn" + (m.fin ? " fin" : "")); bt.type = "button"; bt.setAttribute("aria-expanded", "false"); bt.setAttribute("aria-controls", m.id + "-p");
  bt.append(el("span", "", m.nombre), el("span", "ic", "\u25BC"));
  const panel = el("div", "panel"); panel.id = m.id + "-p"; const wrap = el("div"), pin = el("div", "panel-in"), g = el("div", "grid");
  pin.appendChild(el("p", "intro", m.intro));
  m.t.forEach(([h, txt, d]) => { const c = el("article", "card"); c.append(el("h3", "", h), el("p", "", txt)); c.appendChild(typeof d === "string" ? DEMOS[d]() : demoChoices(d)); g.appendChild(c); });
  pin.appendChild(g); wrap.appendChild(pin); panel.appendChild(wrap); inner.append(bt, panel); sec.appendChild(inner); app.appendChild(sec);
  const toggle = v => { v = v ?? !panel.classList.contains("open"); panel.classList.toggle("open", v); bt.setAttribute("aria-expanded", v); };
  bt.onclick = () => toggle();
  const a = el("a", k % 2 ? "b" : "a", "Módulo " + (k + 1)); a.href = "#" + m.id; a.onclick = () => toggle(true); jump.appendChild(a);
});

/* ---------- Tabla viva del hero ---------- */
(function () {
  const tb = document.getElementById("tbody"), sql = document.getElementById("sql");
  const NOM = ["Nova", "Pixel", "Lumi", "Orbit", "Zeta", "Kira", "Atlas", "Mica", "Rex", "Vega"];
  let id = 0, filas = [], timer;
  const add = (n, lv, pt) => filas.push({ id: ++id, n, lv, pt });
  add("Nova", 12, 4200); add("Pixel", 7, 2150); add("Lumi", 9, 3100);
  function escribir(t) { clearInterval(timer); let i = 0; sql.textContent = ""; timer = setInterval(() => { sql.textContent = t.slice(0, ++i); if (i >= t.length) clearInterval(timer); }, 18); }
  function pintar(f) {
    tb.textContent = "";
    filas.forEach(r => { const tr = document.createElement("tr"); if (r.id === f) tr.className = "flash"; [r.id, r.n, r.lv, r.pt].forEach(v => { const td = document.createElement("td"); td.textContent = v; tr.appendChild(td); }); tb.appendChild(tr); });
  }
  document.getElementById("bIns").onclick = () => { if (filas.length >= 8) { escribir("-- Tabla llena para la demostración. Usa DELETE."); return; } const n = NOM[Math.floor(Math.random() * NOM.length)]; add(n, 1, 0); escribir("INSERT INTO jugadores (nombre, nivel, puntaje) VALUES ('" + n + "', 1, 0);"); pintar(id); };
  document.getElementById("bUpd").onclick = () => { if (!filas.length) return; const r = filas[Math.floor(Math.random() * filas.length)], p = 100 * (1 + Math.floor(Math.random() * 9)); r.pt += p; if (Math.random() < .5) r.lv++; escribir("UPDATE jugadores SET puntaje = puntaje + " + p + " WHERE id = " + r.id + ";"); pintar(r.id); };
  document.getElementById("bSel").onclick = () => { filas.sort((a, b) => b.pt - a.pt); escribir("SELECT * FROM jugadores ORDER BY puntaje DESC;"); pintar(filas[0] && filas[0].id); };
  document.getElementById("bDel").onclick = () => { const r = filas.pop(); if (!r) { escribir("-- No hay filas para eliminar."); return; } escribir("DELETE FROM jugadores WHERE id = " + r.id + ";"); pintar(); };
  pintar();
})();
