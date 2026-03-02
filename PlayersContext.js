import React, { createContext, useState } from 'react';

export const PlayersContext = createContext();

export const PlayersProvider = ({ children }) => {

  const [players, setPlayers] = useState([]);
  const [impostors, setImpostors] = useState(1);

  const [selectedCategories, setSelectedCategories] = useState(['Todas']); 

  const [isRandomImpostors, setIsRandomImpostors] = useState(false);

  const [customWords, setCustomWords] = useState([]); 
  const [useCustomWords, setUseCustomWords] = useState(false); 
  
  const [isOracleActive, setIsOracleActive] = useState(false);
  const [isHunterActive, setIsHunterActive] = useState(false);
  
  const reorderPlayers = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= players.length) return;

    const updatedPlayers = [...players];
    const [movedPlayer] = updatedPlayers.splice(fromIndex, 1);
    updatedPlayers.splice(toIndex, 0, movedPlayer);
    setPlayers(updatedPlayers);
  };

  return (
    <PlayersContext.Provider value={{ 
        players, setPlayers, 
        impostors, setImpostors,
        selectedCategories, setSelectedCategories,
        isRandomImpostors, setIsRandomImpostors,
        customWords, setCustomWords,
        useCustomWords, setUseCustomWords,
        reorderPlayers,
        isOracleActive, setIsOracleActive,
        isHunterActive, setIsHunterActive
    }}>
      {children}
    </PlayersContext.Provider>
  );
};