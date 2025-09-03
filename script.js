

const jugadores = [
{ nombre: "Lionel Messi", equipo: "Inter Miami", clase: "psg" },
{ nombre: "Cristiano Ronaldo", equipo: "Al Nassr", clase: "real-madrid" },


{ nombre: "Vinicius Jr", equipo: "Real Madrid", clase: "real-madrid" },
{ nombre: "Jude Bellingham", equipo: "Real Madrid", clase: "real-madrid" },


{ nombre: "Pedri González", equipo: "Barcelona", clase: "barcelona" },
{ nombre: "Gavi Pablo", equipo: "Barcelona", clase: "barcelona" },

{ nombre: "Mohamed Salah", equipo: "Liverpool", clase: "liverpool" },
{ nombre: "Virgil van Dijk", equipo: "Liverpool", clase: "liverpool" },

{ nombre: "Harry Kane", equipo: "Bayern Munich", clase: "bayern" },
{ nombre: "Jamal Musiala", equipo: "Bayern Munich", clase: "bayern" },


{ nombre: "Erling Haaland", equipo: "Manchester City", clase: "city" },
{ nombre: "Kevin De Bruyne", equipo: "Manchester City", clase: "city" },


{ nombre: "Kylian Mbappé", equipo: "PSG", clase: "psg" },
{ nombre: "Neymar Jr", equipo: "Al Hilal", clase: "psg" }
];

const searchInput = document.getElementById('searchInput');
const suggestionsDiv = document.getElementById('suggestions');

function buscarJugadores(texto) {
if (!texto.trim()) {
return [];
}

texto = texto.toLowerCase();

const resultados = jugadores.filter(jugador => {
const nombreCompleto = `${jugador.nombre} ${jugador.equipo}`.toLowerCase();
return nombreCompleto.includes(texto);
});

const empiezan = resultados.filter(j =>
j.nombre.toLowerCase().startsWith(texto) ||
j.equipo.toLowerCase().startsWith(texto)
);
const contienen = resultados.filter(j =>
!j.nombre.toLowerCase().startsWith(texto) &&
!j.equipo.toLowerCase().startsWith(texto)
);

return [...empiezan, ...contienen];
}

function mostrarSugerencias(resultados) {
if (resultados.length === 0) {
suggestionsDiv.innerHTML = '<div class="no-results"> No encontré nada</div>';
return;
}

let html = '';
resultados.slice(0, 5).forEach(jugador => {
html += `
<div class="suggestion-item" onclick="seleccionarJugador('${jugador.nombre}')">
<strong>${jugador.nombre}</strong>
<span class="team-badge ${jugador.clase}">${jugador.equipo}</span>
</div>
`;
});

suggestionsDiv.innerHTML = html;
}

function seleccionarJugador(nombre) {
searchInput.value = nombre;
suggestionsDiv.innerHTML = '<div class="no-results"> ¡Crack seleccionado!</div>';
}


searchInput.addEventListener('input', (e) => {
const busqueda = e.target.value;

if (!busqueda.trim()) {
suggestionsDiv.innerHTML = '<div class="no-results">Escribe algo para ver las sugerencias </div>';
return;
}

const resultados = buscarJugadores(busqueda);
mostrarSugerencias(resultados);
});


searchInput.addEventListener('focus', () => {
if (searchInput.value.trim()) {
const resultados = buscarJugadores(searchInput.value);
mostrarSugerencias(resultados);
}
});


searchInput.addEventListener('keydown', (e) => {
if (e.key === 'Escape') {
searchInput.value = '';
suggestionsDiv.innerHTML = '<div class="no-results">Escribe algo para ver las sugerencias </div>';
}
});
