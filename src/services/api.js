// src/services/api.js
const API_URL = "https://www.thesportsdb.com/api/v1/json/3";

export const getTeams = async () => {
  try {
    const response = await fetch(`${API_URL}/search_all_teams.php?l=English%20Premier%20League`);
    const data = await response.json();
    return data.teams || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getLastMatches = async (teamId) => {
  try {
    const searchId = String(teamId);
    let allEvents = [];
    // Pedimos solo las últimas 4 rondas para no saturar
    const rounds = [20, 21, 22, 23, 24, 25]; 

    // IMPORTANTE: Usamos un bucle for tradicional para que las peticiones
    // vayan una detrás de otra y NO todas al mismo tiempo (evita el error 429)
    for (const r of rounds) {
      const response = await fetch(`${API_URL}/eventsround.php?id=4328&r=${r}&s=2025-2026`);
      const data = await response.json();
      if (data.events) {
        allEvents = [...allEvents, ...data.events];
      }
      // Pequeña pausa de 100ms para que la API no se asuste
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    const teamMatches = allEvents
      .filter(event => 
        (String(event.idHomeTeam) === searchId || String(event.idAwayTeam) === searchId) &&
        event.intHomeScore !== null
      )
      .sort((a, b) => new Date(b.dateEvent) - new Date(a.dateEvent));

    return teamMatches.slice(0, 5);
  } catch (error) {
    console.error("Error en API:", error);
    return [];
  }
};