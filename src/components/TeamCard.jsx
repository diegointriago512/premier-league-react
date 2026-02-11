import React from 'react';
import { getTeamLogo } from '../utils/teamLogos.js';
import { getStadiumImage } from '../utils/teamStadiums.js';

const PLACEHOLDER_IMAGE = "https://cdn-icons-png.flaticon.com/512/53/53283.png";

const TeamCard = ({ team, onSelect }) => {
  // Usamos tu función híbrida para el logo
  const logoSrc = getTeamLogo(team.strTeam, team.strTeamBadge) || PLACEHOLDER_IMAGE;
  
  // Obtenemos la URL del estadio para el fondo del hover
  const stadiumUrl = getStadiumImage(team.strTeam);

  return (
    <div className="team-card" onClick={() => onSelect(team)}>
      {/* CAPA DE FONDO: Foto del estadio (se activa en el CSS con hover) */}
      <div 
        className="card-stadium-hover" 
        style={{ backgroundImage: `url("${stadiumUrl}")` }}
      ></div>

      {/* CAPA FRONTAL: Tu contenido original + Dato interesante */}
      <div className="card-content">
        <div className="card-image-container">
          <img 
            src={logoSrc} 
            alt={`Escudo de ${team.strTeam}`}
            className="card-logo"
            loading="lazy"
            onError={(e) => e.target.src = PLACEHOLDER_IMAGE}
          />
        </div>
        <h3>{team.strTeam}</h3>
        
        <div className="team-info-extra">
          {/* Mostramos el año de fundación como dato interesante de la API */}
          <p className="stadium-name">🏟️ {team.strStadium || "Estadio no disponible"}</p>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;