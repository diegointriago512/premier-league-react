// src/utils/teamStadiums.js

export const TEAM_STADIUMS = {
  "Arsenal": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Emirates_Stadium_-_East_stand_Club_Level.jpg/1920px-Emirates_Stadium_-_East_stand_Club_Level.jpg",
  "Aston Villa": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/TheHolteEnd.jpg/1920px-TheHolteEnd.jpg",
  "Bournemouth": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Deancourt_14092013_vblackpool.jpg/3840px-Deancourt_14092013_vblackpool.jpg",
  "Brentford": "https://img.chelseafc.com/image/upload/f_auto,w_1440,c_fill,q_90/chelsea-app/Brentford-community-Stadium-GettyImages-1339638300.jpg",
  "Brighton": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/AmexPanorama.jpg/960px-AmexPanorama.jpg",
  "Brighton and Hove Albion": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Falmer_Stadium_-_League_debut_2.jpg/1920px-Falmer_Stadium_-_League_debut_2.jpg",
  "Burnley": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Turf_Moor_panorama.jpg/1280px-Turf_Moor_panorama.jpg",
  "Chelsea": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Stamford_Bridge%2C_Chelsea_vs_Nottingham_Forest%2C_5_January_2020.jpg/3840px-Stamford_Bridge%2C_Chelsea_vs_Nottingham_Forest%2C_5_January_2020.jpg",
  "Crystal Palace": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Selhurst_Park_Stadium.jpg/3840px-Selhurst_Park_Stadium.jpg",
  "Everton": "https://upload.wikimedia.org/wikipedia/commons/a/a3/GoodisonApril2024.jpg",
  "Fulham": "https://images-v2.fulhamfc.com/fit-in/1600x1600/644aaa10-5726-11ea-b2db-f906bf05761d.jpg",
  "Leeds United": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Leeds_United_-_31559864360.jpg/1920px-Leeds_United_-_31559864360.jpg",
  "Liverpool": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Panorama_of_Anfield_with_new_main_stand_%2829676137824%29.jpg/1920px-Panorama_of_Anfield_with_new_main_stand_%2829676137824%29.jpg",
  "Manchester City": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Etihad_Stadium.jpg/500px-Etihad_Stadium.jpg",
  "Manchester United": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/The_East_Stand_%E2%80%93_Old_Trafford.jpg/3840px-The_East_Stand_%E2%80%93_Old_Trafford.jpg",
  "Newcastle United": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/StJamesParkPanorama.jpg/1280px-StJamesParkPanorama.jpg",
  "Nottingham Forest": "https://upload.wikimedia.org/wikipedia/commons/a/ae/CityGroundFromAboveTrentBridgeCricketGround.jpg",
  "Sheffield United": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Sunderland_Supporters_v_Sheffield_United_-_geograph.org.uk_-_8059678.jpg/250px-Sunderland_Supporters_v_Sheffield_United_-_geograph.org.uk_-_8059678.jpg",
  "Sunderland": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/The_Strongbow_Stand_at_the_Stadium_of_Light_-_geograph.org.uk_-_6233873.jpg/1920px-The_Strongbow_Stand_at_the_Stadium_of_Light_-_geograph.org.uk_-_6233873.jpg",
  "Tottenham Hotspur": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Spurs_stadium_south_stand_cropped.jpg/3840px-Spurs_stadium_south_stand_cropped.jpg",
  "West Ham United": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/London_Stadium_panorama_picture.jpg/3840px-London_Stadium_panorama_picture.jpg",
  "Wolverhampton Wanderers": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Wolves_vs_Man_City_kick_off.jpg/1920px-Wolves_vs_Man_City_kick_off.jpg"
};

export const getStadiumImage = (teamName) => {
  const cleanName = teamName ? teamName.trim() : "";
  // Devolvemos SOLO la URL, sin el 'url()'
  return TEAM_STADIUMS[cleanName] || "https://images.unsplash.com/photo-1522770179533-24471fcdba45?q=80&w=1000"; // Imagen genérica si falla
};