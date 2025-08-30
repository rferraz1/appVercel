import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentPlayersList = ({ players = [], onViewPlayer }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getPositionColor = (position) => {
    const colors = {
      'goleiro': 'bg-yellow-100 text-yellow-800',
      'zagueiro': 'bg-blue-100 text-blue-800',
      'lateral-direito': 'bg-green-100 text-green-800',
      'lateral-esquerdo': 'bg-green-100 text-green-800',
      'volante': 'bg-purple-100 text-purple-800',
      'meio-campo': 'bg-indigo-100 text-indigo-800',
      'meia-atacante': 'bg-orange-100 text-orange-800',
      'ponta-direita': 'bg-red-100 text-red-800',
      'ponta-esquerda': 'bg-red-100 text-red-800',
      'centroavante': 'bg-pink-100 text-pink-800'
    };
    return colors?.[position] || 'bg-gray-100 text-gray-800';
  };

  const getPositionLabel = (position) => {
    const labels = {
      'goleiro': 'Goleiro',
      'zagueiro': 'Zagueiro',
      'lateral-direito': 'Lateral Direito',
      'lateral-esquerdo': 'Lateral Esquerdo',
      'volante': 'Volante',
      'meio-campo': 'Meio-campo',
      'meia-atacante': 'Meia-atacante',
      'ponta-direita': 'Ponta Direita',
      'ponta-esquerda': 'Ponta Esquerda',
      'centroavante': 'Centroavante'
    };
    return labels?.[position] || position;
  };

  if (players?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 elevation-1">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Users" size={20} className="text-muted-foreground" />
          <h3 className="text-lg font-medium text-card-foreground">Jogadores Recentes</h3>
        </div>
        
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="UserX" size={24} className="text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm">
            Nenhum jogador cadastrado ainda.
          </p>
          <p className="text-muted-foreground text-xs mt-1">
            Os jogadores cadastrados aparecerão aqui.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 elevation-1">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Users" size={20} className="text-muted-foreground" />
          <h3 className="text-lg font-medium text-card-foreground">Jogadores Recentes</h3>
        </div>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
          {players?.length} {players?.length === 1 ? 'jogador' : 'jogadores'}
        </span>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {players?.map((player) => (
          <div
            key={player?.id}
            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-smooth"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h4 className="text-sm font-medium text-card-foreground truncate">
                  {player?.name}
                </h4>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPositionColor(player?.position)}`}>
                  {getPositionLabel(player?.position)}
                </span>
              </div>
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={12} />
                  <span>{player?.age} anos</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} />
                  <span>{formatDate(player?.registeredAt)}</span>
                </div>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewPlayer?.(player)}
              iconName="Eye"
              iconSize={14}
              className="ml-2 flex-shrink-0"
            >
              Ver
            </Button>
          </div>
        ))}
      </div>
      {players?.length > 5 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            iconName="MoreHorizontal"
            iconPosition="left"
            className="w-full"
          >
            Ver todos os jogadores
          </Button>
        </div>
      )}
    </div>
  );
};

export default RecentPlayersList;