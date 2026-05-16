let inputPokemon = document.getElementById("input-pokemon");
let listaHabilidades = document.getElementById("lista-habilidades");
let contenedorMovimientos = document.getElementById("contenedor-movimientos");
let botonBuscarPokemon=document.getElementById("boton-buscar-pokemon");
let imagenPokemon=document.querySelector(".imagen-pokemon");
let datosPokemon;
let descripcioneningles;

botonBuscarPokemon.addEventListener("click", actualizarPokemon);
async function actualizarPokemon() {
    let nombrePokemon=inputPokemon.value;
    let respuesta=await fetch("https://pokeapi.co/api/v2/pokemon/"+nombrePokemon);
    datosPokemon=await respuesta.json();
    let tipoPokemon=datosPokemon.types[0].type.name;
    let nombrePokemontexto=document.getElementById("nombre-pokemon");
    nombrePokemontexto.innerHTML=datosPokemon.name+" - "+tipoPokemon;
    imagenPokemon.src=datosPokemon.sprites.front_default;
    actualizarHabilidades();
    actualizarMovimientos();
    actualizarDescripcion();
}

async function actualizarHabilidades() {
    listaHabilidades.innerHTML="";
    for (let i=0; i<datosPokemon.abilities.length; i=i+1) {
        let li=document.createElement("li");
        li.textContent=datosPokemon.abilities[i].ability.name;
        listaHabilidades.appendChild(li);
    }
    let cantidadHabilidades=document.getElementById("cantidad-habilidades");
    cantidadHabilidades.textContent=datosPokemon.abilities.length;
}

function actualizarMovimientos() {
    contenedorMovimientos.innerHTML="";
    if (datosPokemon.moves.length>10) {
        for (let i=0; i<10; i=i+1) {
        let movimiento=document.createElement("p");
        movimiento.textContent=datosPokemon.moves[i].move.name;
        contenedorMovimientos.appendChild(movimiento);
    }
}
    else {
        for (let i=0; i<datosPokemon.moves.length; i=i+1) {
        let movimiento=document.createElement("p");
        movimiento.textContent=datosPokemon.moves[i].move.name;
        contenedorMovimientos.appendChild(movimiento);
    }
}
    let cantidadMovimientos=document.getElementById("cantidad-movimientos");
    cantidadMovimientos.textContent=datosPokemon.moves.length;
}

async function actualizarDescripcion() {
    let nombrePokemon=inputPokemon.value;
    let respuesta=await fetch("https://pokeapi.co/api/v2/pokemon-species/"+nombrePokemon);
    let datosDescripcion=await respuesta.json();
    let descripcionPokemon=document.getElementById("descripcion-pokemon");
    for (let i=0; i<datosDescripcion.flavor_text_entries.length; i=i+1) {
        if (datosDescripcion.flavor_text_entries[i].language.name==="en") {
            descripcioneningles=datosDescripcion.flavor_text_entries[i];
            break;
        }
    }
    descripcionPokemon.textContent=descripcioneningles.flavor_text.replace(/\f/g, " ").replace(/\n/g, " ").toLowerCase();
}