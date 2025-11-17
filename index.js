
    // const fraseInput = document.getElementById('fraseInput');
    // const frasePreview = document.getElementById('frasePreview');
    // fraseInput.addEventListener('input', () => {
    //   const text = fraseInput.value.replace(/{{(.*?)}}/g, '<span class="text-amber-400 font-semibold">{{$1}}</span>');
    //   frasePreview.innerHTML = text;
    // });

    // // Añadir preguntas dinámicas
    // const preguntasDiv = document.getElementById('preguntas');
    // const addBtn = document.getElementById('addPregunta');
    // let contador = 1;
    // addBtn.addEventListener('click', () => {
    //   contador++;
    //   const input = document.createElement('input');
    //   input.type = 'text';
    //   input.placeholder = `Pregunta ${contador}`;
    //   input.className = "w-full rounded-xl border-0 bg-slate-800/60 px-3 py-2 text-slate-100 shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500";
    //   preguntasDiv.appendChild(input);
    // });

    // // Overlay de carga con 5s
    // const overlay = document.getElementById('overlay');
    // const btnEnviar = document.getElementById('btnEnviar');
    // const loading = document.getElementById('loading');
    // const resultado = document.getElementById('resultado');

document.addEventListener("DOMContentLoaded", function(event) {
  let id_registro;
  // const preguntasDiv = document.getElementById('preguntas');
  // const addBtn = document.getElementById('addPregunta');
  // let contador = 1;
  // addBtn.addEventListener('click', () => {
  //   contador++;
  //   const input = document.createElement('input');
  //   input.type = 'text';
  //   input.placeholder = `Pregunta ${contador}`;
  //   input.className = "w-full rounded-xl border-0 bg-slate-800/60 px-3 py-2 text-slate-100 shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-indigo-500";
  //   preguntasDiv.appendChild(input);
  // });


  document.getElementById("btnEnviar").addEventListener("click", async () => {

  //   frase_introductoria = document.getElementById('frase_introductoria').value;
  //   despedida = document.getElementById('frase_despedida').value;
 

  // if (!frase_introductoria || !despedida) {
  //   showError("Debes rellenar todos los campos obligatorios.");
  //   return; // detener ejecución
  // }

  // // Preguntas dinámicas
  // const preguntas = Array.from(document.querySelectorAll("#preguntas input"))
  //   .map(input => input.value)
  //   .filter(q => q.trim() !== "");

  preguntas = ["Primera pregunta, ¿Actualmente te encuentras buscando piso?","Vale, y por último, ¿Cuanto es el máximo que estarías dispuesto a invertir en una vivienda?"]
  despedida = "Perfecto, pues enviaré tus respuestas a mi superior para que se pueda poner en contacto contigo. Muchas gracias y que tenga un buen día."
  frase_introductoria = "Hola buenas, soy una demostración de Martí Miranda. Necesito hacerte unas preguntas por tu interés en la inmobiliaria, ¿Estás preparado?"
  payload = {
    preguntas: preguntas,
    nombre_usuario: "Martí",
    telefono_usuario: "34689667587",
    campaign_id: 1,
    despedida: despedida,
    frase_introductoria: frase_introductoria,
  }
  
  

try {
    const response = await fetch("https://ready-mollusk-true.ngrok-free.app/call", {
      
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
    const errorData = await response.json(); // aquí tienes {detail: "..."}
    throw new Error(errorData.detail);
    }
    const data = await response.json(); 
    id_registro = data.id_registro
    console.log(id_registro)


  } catch (err) {
    showError(err);
    
  }

});

function showError(message) {
  const popup = document.getElementById("errorPopup");
  const msg = document.getElementById("errorMessage");
  const box = popup.querySelector("div");

  msg.textContent = message;

  popup.classList.remove("hidden");
  // animación suave de entrada
  requestAnimationFrame(() => {
    box.classList.remove("opacity-0", "scale-95");
    box.classList.add("opacity-100", "scale-100");
  });
}

function hideError() {
  const popup = document.getElementById("errorPopup");
  const box = popup.querySelector("div");

  // animación de salida
  box.classList.remove("opacity-100", "scale-100");
  box.classList.add("opacity-0", "scale-95");

  setTimeout(() => {
    popup.classList.add("hidden");
  }, 200); // tiempo igual al de la transición
}

document.getElementById("closeError").addEventListener("click", hideError);

document.getElementById("btnVerResultados").addEventListener("click", async () => {  
  const url = "https://ready-mollusk-true.ngrok-free.app/get-resultado-encuesta/"+id_registro;
  
  try {
    const response = await fetch(url, {
      headers: {
        "ngrok-skip-browser-warning": "true"
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    printar_data(data);
  } catch (error) {
    console.error("Error fetching data:", error.message);
  }
});


function printar_data(data) {
  data = JSON.parse(data)
  console.log(data.nombre_usuario)
  console.log(data.telefono_usuario)
  console.log(data["nombre_usuario"])
  // Creamos el contenedor principal
  const contenedor = document.createElement("div");
  contenedor.className = `
    mt-10 p-6 bg-slate-800/60 rounded-2xl shadow-xl ring-1 ring-white/10 
    backdrop-blur space-y-4 text-slate-100
  `;

  // Encabezado con nombre y teléfono
  const header = document.createElement("div");
  header.innerHTML = `
    <h2 class="text-2xl font-semibold text-emerald-400">${data["nombre_usuario"]}</h2>
    <p class="text-slate-300 text-sm">📞 ${data["telefono_usuario"]}</p>
  `;
  contenedor.appendChild(header);

  // Título de preguntas
  const tituloPreguntas = document.createElement("h3");
  tituloPreguntas.textContent = "Preguntas y respuestas:";
  tituloPreguntas.className = "text-lg font-semibold text-indigo-400 mt-4";
  contenedor.appendChild(tituloPreguntas);

  // Lista de preguntas y respuestas
  const lista = document.createElement("div");
  lista.className = "space-y-3 mt-2";

  for (const [pregunta, respuesta] of Object.entries(data["preguntas_y_respuestas"])) {
    const item = document.createElement("div");
    item.className = `
      p-4 bg-slate-900/50 rounded-xl ring-1 ring-white/10 
      shadow-inner hover:ring-indigo-500 transition-all
    `;
    item.innerHTML = `
      <p class="font-medium text-slate-200">❓ ${pregunta}</p>
      <p class="text-slate-400 mt-1">💬 ${respuesta}</p>
    `;
    lista.appendChild(item);
  }

  contenedor.appendChild(lista);

  // Insertamos el contenedor al final del body o donde quieras
  const main = document.querySelector("main");
  main.appendChild(contenedor);
}

});



 
