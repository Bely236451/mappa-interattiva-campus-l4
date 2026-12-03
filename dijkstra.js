export function calcolaDijkstra(grafo, inizio, fine) {
  const distanze = {};
  const precedenti = {};
  const nonVisitati = new Set(Object.keys(grafo));

  for (const nodo of nonVisitati) {
    distanze[nodo] = Infinity;
    precedenti[nodo] = null;
  }
  distanze[inizio] = 0;

  while (nonVisitati.size > 0) {
    let nodoCorrente = null;
    for (const nodo of nonVisitati) {
      if (nodoCorrente === null || distanze[nodo] < distanze[nodoCorrente]) {
        nodoCorrente = nodo;
      }
    }

    if (nodoCorrente === fine || distanze[nodoCorrente] === Infinity) {
      break;
    }

    nonVisitati.delete(nodoCorrente);

    const vicini = grafo[nodoCorrente];
    for (const vicino in vicini) {
      if (!nonVisitati.has(vicino)) continue;
      const nuovaDistanza = distanze[nodoCorrente] + vicini[vicino];
      if (nuovaDistanza < distanze[vicino]) {
        distanze[vicino] = nuovaDistanza;
        precedenti[vicino] = nodoCorrente;
      }
    }
  }

  const percorso = [];
  let attuale = fine;
  while (attuale !== null) {
    percorso.unshift(attuale);
    attuale = precedenti[attuale];
  }

  return percorso[0] === inizio ? percorso : [];
}
