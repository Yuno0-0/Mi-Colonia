let usuario = {
  nombre: '',
  colonia: '',
  anonimo: false
};

const datosColonias = {
  "Calpule": {
    denuncias: [
      { tipo: 'Mal estacionamiento', desc: 'Carro tapando entrada del portón gris.', autor: 'Anónimo' },
      { tipo: 'Maltrato animal', desc: 'Perro sin agua en casa de rejas verdes.', autor: 'Anónimo' }
    ],
    avisos: [
      '💧 Llega el agua a las 6 AM en la parte baja.',
      '🔌 Se fue la luz en el bloque D.'
    ]
  },
  "Kennedy": {
    denuncias: [
      { tipo: 'Violencia doméstica', desc: 'Gritos constantes en el edificio C3.', autor: 'Anónimo' }
    ],
    avisos: [
      '🚌 No hay buses por protesta.',
      '🔧 No hay agua hasta las 4 PM por reparación.'
    ]
  },
  "El Sitio": {
    denuncias: [],
    avisos: ['📢 Junta de vecinos este viernes a las 6 PM.']
  },
  "Las Torres": {
    denuncias: [],
    avisos: ['⚠️ Robos recientes en la zona.']
  }
};

let denuncias = [];
let avisos = [];

function mostrarOtraColonia(valor) {
  const label = document.getElementById("otraColoniaLabel");
  label.classList.toggle("oculto", valor !== "otra");
}

document.getElementById("formPerfil").addEventListener("submit", function(e) {
  e.preventDefault();
  usuario.nombre = document.getElementById("nombre").value;
  const seleccion = document.getElementById("coloniaSelect").value;

  if (seleccion === "otra") {
    usuario.colonia = document.getElementById("coloniaPersonalizada").value || "Sin nombre";
  } else {
    usuario.colonia = seleccion;
  }

  usuario.anonimo = document.getElementById("anonimo").checked;

  // Cargar datos simulados
  const datos = datosColonias[usuario.colonia];
  denuncias = datos ? [...datos.denuncias] : [];
  avisos = datos ? [...datos.avisos] : [];

  document.getElementById("perfil").classList.add("oculto");
  document.getElementById("menuNav").classList.remove("oculto");

  alert(`¡Hola ${usuario.anonimo ? 'Anónimo' : usuario.nombre}! Bienvenida/o a la colonia ${usuario.colonia}.`);
  cargarDenuncias();
  cargarAvisos();
});

function mostrarSeccion(id) {
  ['denuncias', 'avisos', 'emprendimientos'].forEach(sec => {
    document.getElementById(sec).classList.add("oculto");
  });
  document.getElementById(id).classList.remove("oculto");
}

function cargarDenuncias() {
  const lista = document.getElementById("listaDenuncias");
  lista.innerHTML = "";
  denuncias.forEach(d => {
    const li = document.createElement("li");
    li.innerHTML = `🔴 <strong>${d.tipo}</strong>: ${d.desc} <em>- ${d.autor}</em>`;
    lista.appendChild(li);
  });
}

function cargarAvisos() {
  const lista = document.getElementById("listaAvisos");
  lista.innerHTML = "";
  avisos.forEach(a => {
    const li = document.createElement("li");
    li.textContent = a;
    lista.appendChild(li);
  });
}

document.getElementById("formDenuncia").addEventListener("submit", function(e) {
  e.preventDefault();
  const tipo = document.getElementById("tipoDenuncia").value;
  const desc = document.getElementById("descripcionDenuncia").value;

  denuncias.unshift({
    tipo: tipo,
    desc: desc,
    autor: usuario.anonimo ? "Anónimo" : usuario.nombre
  });

  document.getElementById("descripcionDenuncia").value = "";
  cargarDenuncias();
  alert("¡Denuncia enviada!");
});

function reiniciarPerfil() {
  usuario = { nombre: '', colonia: '', anonimo: false };
  denuncias = [];
  avisos = [];

  document.getElementById("perfil").classList.remove("oculto");
  document.getElementById("menuNav").classList.add("oculto");
  ['denuncias', 'avisos', 'emprendimientos'].forEach(sec => {
    document.getElementById(sec).classList.add("oculto");
  });
  document.getElementById("formPerfil").reset();
  document.getElementById("otraColoniaLabel").classList.add("oculto");

  alert("Has cerrado sesión. Por favor, crea un nuevo perfil.");
}