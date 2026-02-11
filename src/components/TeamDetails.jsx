import React, { useState, useEffect } from 'react'; 
import { getLastMatches } from '../services/api'; 
import { getTeamLogo } from '../utils/teamLogos'; 
import { getStadiumImage } from '../utils/teamStadiums'; 

const TeamDetails = ({ team, onBack }) => { 
  const [matches, setMatches] = useState([]); 
  const [loading, setLoading] = useState(false); 

  useEffect(() => { 
    if (team && team.idTeam) { 
      setLoading(true); 
      getLastMatches(team.idTeam).then(data => { 
        setMatches(data); 
        setLoading(false); 
      }); 
    } 
  }, [team]); 

  if (!team) return null; 

  // Obtenemos la URL limpia (ej: https://...jpg)
  const stadiumUrl = getStadiumImage(team.strTeam);

  const heroStyle = { 
    // AGREGAMOS url("") MANUALMENTE AQUÍ
    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.85), transparent), url("${stadiumUrl}")`, 
    backgroundSize: 'cover', 
    backgroundPosition: 'center', 
    backgroundColor: '#37003c' 
  }; 

  return ( 
    <div className="details-container"> 
      <div className="hero-banner" style={heroStyle}> 
        
        <div className="back-btn-container">
          <button className="back-btn" onClick={onBack} title="Volver">←</button>
        </div>

        <div className="hero-overlay"> 
          <div className="team-intro"> 
            <img 
              src={getTeamLogo(team.strTeam, team.strTeamBadge)} 
              alt={team.strTeam} 
              style={{ width: '100px', height: '100px', objectFit: 'contain' }} 
            /> 
            <div className="team-text"> 
              <h2>{team.strTeam}</h2> 
              <p>🌍 {team.strCountry} | 🏟️ {team.strStadium}</p> 
            </div> 
          </div> 
        </div> 
      </div> 

      <div className="content-body"> 
        <h3 className="section-title">Últimos 5 resultados </h3>

        {loading ? ( 
  <div className="loader-container">
    <div className="spinner"></div>
    <p className="loader-text">Consultando resultados...</p> 
  </div>
) : ( 
  <div className="matches-list">
            {matches && matches.length > 0 ? ( 
              matches.map((match) => ( 
                <div key={match.idEvent} className="match-card"> 
                  <span className="match-date">{match.dateEvent}</span> 
                  <span className="team-name-row text-right">{match.strHomeTeam}</span>
                  <span className="match-score">{match.intHomeScore} - {match.intAwayScore}</span> 
                  <span className="team-name-row text-left">{match.strAwayTeam}</span>
                </div> 
              )) 
            ) : ( 
              <p style={{color: 'white'}}>No se encontraron resultados para este equipo.</p> 
            )} 
          </div> 
        )} 
      </div> 
    </div> 
  ); 
}; 

export default TeamDetails;