import React from 'react';
import Select from '../../../components/ui/Select';

const PlayerSelector = ({ selectedPlayer, onPlayerChange, players = [] }) => {
  const playerOptions = players?.map(player => ({
    value: player?.id,
    label: `${player?.name} - ${player?.position}`,
    description: `Nascido em ${player?.birthYear}`
  }));

  return (
    <div className="bg-white rounded-lg border border-border p-6 elevation-1">
      <h3 className="text-lg font-semibold text-foreground mb-4">Seleção de Jogador</h3>
      <Select
        label="Escolher Jogador"
        placeholder="Selecione um jogador para avaliar"
        options={playerOptions}
        value={selectedPlayer}
        onChange={onPlayerChange}
        searchable
        required
        className="mb-4"
      />
      {selectedPlayer && (
        <div className="mt-4 p-4 bg-muted rounded-md">
          <p className="text-sm text-muted-foreground">Jogador selecionado para avaliação</p>
          <p className="font-medium text-foreground">
            {players?.find(p => p?.id === selectedPlayer)?.name || 'Jogador não encontrado'}
          </p>
        </div>
      )}
    </div>
  );
};

export default PlayerSelector;