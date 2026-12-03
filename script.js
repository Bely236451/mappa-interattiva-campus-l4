import { calcolaDijkstra } from "./dijkstra.js";

let grafo = {};

async function inizializza() {
  const [svgRes, localiRes, grafoRes] = await Promise.all([
    fetch("mappa.svg"),
    fetch("locali.json"),
    fetch("grafo.json")
  ]);

  document.getElementById("contenitore-mappa").innerHTML = await svgRes.text();
  const locali = await localiRes.json();
  grafo = await grafoRes.json();

  const selPartenza = document.getElementById("select-partenza");
  const selDestinazione = document.getElementById("select-destinazione");

  locali.forEach((locale) => {
    selPartenza.add(new Option(locale.nome, locale.id));
    selDestinazione.add(new Option(locale.nome, locale.id));
  });

  selPartenza.addEventListener("change", aggiornaEvidenziazione);
  selDestinazione.addEventListener("change", aggiornaEvidenziazione);
}

function ottieniCoordinateNodo(idNodo) {
  const el = document.getElementById(idNodo);
  if (!el) return null;

  if (el.tagName.toLowerCase() === "circle") {
    return {
      x: parseFloat(el.getAttribute("cx")),
      y: parseFloat(el.getAttribute("cy"))
    };
  }

  const rect = el.querySelector("rect");
  if (rect) {
    const x = parseFloat(rect.getAttribute("x")) + parseFloat(rect.getAttribute("width")) / 2;
    const y = parseFloat(rect.getAttribute("y")) + parseFloat(rect.getAttribute("height")) / 2;
    return { x, y };
  }

  return null;
}

function aggiornaEvidenziazione() {
  const inizio = document.getElementById("select-partenza").value;
  const fine = document.getElementById("select-destinazione").value;

  document.querySelectorAll(".edificio").forEach((el) => {
    el.classList.remove("partenza", "destinazione");
  });

  const layerNav = document.getElementById("layer-navigazione");
  layerNav.innerHTML = "";

  if (inizio) document.getElementById(inizio)?.classList.add("partenza");
  if (fine) document.getElementById(fine)?.classList.add("destinazione");

  if (!inizio || !fine || inizio === fine) return;

  const nodiPercorso = calcolaDijkstra(grafo, inizio, fine);
  const punti = nodiPercorso
    .map((id) => ottieniCoordinateNodo(id))
    .filter(Boolean)
    .map((pt) => `${pt.x},${pt.y}`)
    .join(" ");

  if (punti) {
    const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    polyline.setAttribute("points", punti);
    polyline.setAttribute("class", "percorso-animato");
    layerNav.appendChild(polyline);
  }
}

inizializza();
