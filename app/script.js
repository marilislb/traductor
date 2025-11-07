const API_URL = "http://localhost:8800/palabras";

async function cargarPalabras() {
  const res = await fetch(API_URL);
  const data = await res.json();
  const tbody = document.querySelector("#tabla tbody");
  tbody.innerHTML = "";

  data.forEach((palabra) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${palabra.id}</td>
      <td>${palabra.palabra}</td>
      <td>${palabra.traduccion}</td>
      <td><button onclick="eliminarPalabra(${palabra.id})">❌ Eliminar</button></td>
    `;
    tbody.appendChild(fila);
  });
}

async function agregarPalabra() {
  const palabra = document.getElementById("palabra").value;
  const traduccion = document.getElementById("traduccion").value;

  if (!palabra || !traduccion) {
    alert("Por favor llena los dos campos.");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ palabra, traduccion }),
  });

  document.getElementById("palabra").value = "";
  document.getElementById("traduccion").value = "";
  cargarPalabras();
}

async function eliminarPalabra(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  cargarPalabras();
}

document.getElementById("agregarBtn").addEventListener("click", agregarPalabra);
cargarPalabras();
