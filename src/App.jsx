import { useState, useEffect } from 'react'; 
import { getTeams } from './services/api.js'; 
import TeamCard from './components/TeamCard'; 
import TeamDetails from './components/TeamDetails'; 
import './App.css'; 

function App() { 
  const [teams, setTeams] = useState([]); 
  const [selectedTeam, setSelectedTeam] = useState(null); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => { 
    getTeams() 
      .then(data => setTeams(data)) 
      .catch(() => setError("Error al conectar con la API")) 
      .finally(() => setLoading(false)); 
  }, []); 

  return ( 
    <div className="app-container"> 
      <header> 
        <img 
          src="https://assets.football-logos.cc/logos/england/256x256/english-premier-league--no-text-white.3453b612.png" 
          alt="Premier League" 
          className="header-logo"
        />
        <h1>Premier League</h1> 
      </header> 

      <main> 
        {loading ? (
    <div className="loader-container">
      <div className="spinner"></div>
      <p className="loader-text">Actualizando datos de la liga...</p>
    </div>
  ) : (
          <> 
            {selectedTeam ? ( 
              <TeamDetails  
                team={selectedTeam}  
                onBack={() => setSelectedTeam(null)}  
              /> 
            ) : ( 
              <div className="teams-grid"> 
                {teams.map((team) => ( 
                  <TeamCard  
                    key={team.idTeam}  
                    team={team}  
                    onSelect={setSelectedTeam}  
                  /> 
                ))} 
              </div> 
            )} 
          </> 
        )} 
      </main> 
    </div> 
  ); 
} 

export default App;