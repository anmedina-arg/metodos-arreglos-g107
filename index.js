console.log('0', nombres);

var nombres = ['juan', 'carlos', 'andres'];

console.log('1', nombres, 'tiene una longitud de: ', nombres.length);

nombres.push('esteban', 'sergio');

console.log('2', nombres, 'tiene una longitud de: ', nombres.length);

nombres.unshift('maria', 'sandra');

console.log('3', nombres, 'tiene una longitud de: ', nombres.length); // ['maria', 'sandra', 'juan', 'carlos', 'andres', 'esteban', 'sergio']

// nombres.splice( x , y , z1 , z2 , ...)
var indice = 2;
var elementosAEliminar = 1;
nombres.splice(indice, elementosAEliminar); // ['maria', 'sandra', 'carlos', 'andres', 'esteban', 'sergio']

console.log(
  'despues del splice',
  nombres,
  'tiene una longitud de: ',
  nombres.length,
);

// shift && pop

var ultimoElemento = nombres.pop();

console.log(
  'nombres despues del pop',
  nombres,
  'longitud de nombres',
  nombres.length,
);
// ['maria', 'sandra', 'carlos', 'andres', 'esteban']

console.log('el elemento eliminado fue', ultimoElemento);

var primerElemento = nombres.shift();

console.log(
  'nombres despues del shift',
  nombres,
  'longitud de nombres',
  nombres.length,
);
// ['sandra', 'carlos', 'andres', 'esteban']

console.log('el elemento eliminado fue', primerElemento);

var elementoBuscado = 'luis';

var nombres = ['carlos', 'carlos', 'carlos', 'luis'];

console.log('con que variable nombres estoy trabajando? ', nombres);

var indiceBuscadoConFindIndex = nombres.findIndex(function (e) {
  return e === elementoBuscado;
});
var indiceBuscadoConFindLastIndex = nombres.findLastIndex(function (e) {
  return e === elementoBuscado;
});

console.log('indiceBuscadoConFindIndex', indiceBuscadoConFindIndex);
console.log('indiceBuscadoConFindLastIndex', indiceBuscadoConFindLastIndex);

function encontrarElementosUnicos(arreglo) {
  /*
	if (indiceBuscadoConFindIndex === indiceBuscadoConFindLastIndex) {
	} else {
		
		}
	*/
}

const invitados = [
  { id: 431, nombre: 'Jhonny Depp' },
  { id: 124, nombre: 'Brad Pitt' },
  { id: 541, nombre: 'Leonardo DiCaprio' },
  { id: 664, nombre: 'Morgan Freeman' },
  // <-- {}
];

const invitadoInput = document.getElementById('invitado');

const btnAgregar = document.getElementById('boton');
//console.log(btnAgregar);

const listaDeInvitados = document.getElementById('listaDeInvitados');

function borrar(param) {
  const index = invitados.findIndex((ele) => ele.id === param);
  invitados.splice(index, 1);
  renderInvitados();
}

btnAgregar.addEventListener('click', () => {
  nuevoInvitado = { id: Date.now(), nombre: invitadoInput.value };
  invitados.push(nuevoInvitado);
  invitadoInput.value = '';
  renderInvitados();
});

function renderInvitados() {
  let html = '';
  for (invitado of invitados) {
    html += `<li>${invitado.nombre} <button
onclick="borrar(${invitado.id})"> x </button>
</li>`;
  }
  listaDeInvitados.innerHTML = html;
}
