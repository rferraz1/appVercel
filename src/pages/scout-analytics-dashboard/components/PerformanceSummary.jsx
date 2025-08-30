import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceSummary = ({ selectedPlayer, players = [], metrics, evaluationHistory = [] }) => {
  const playerData = selectedPlayer ? players?.find(p => p?.id === selectedPlayer) : null;

  const calculateTotalSuccesses = () => {
    return (metrics?.pass || 0) + (metrics?.shot || 0) + (metrics?.finishing || 0);
  };

  const calculateTotalErrors = () => {
    return (metrics?.attackErrors || 0) + (metrics?.defenseErrors || 0) + (metrics?.positioningErrors || 0);
  };

  const calculateEfficiencyRate = () => {
    const successes = calculateTotalSuccesses();
    const errors = calculateTotalErrors();
    const total = successes + errors;
    return total > 0 ? ((successes / total) * 100)?.toFixed(1) : 0;
  };

  const getPerformanceLevel = () => {
    const efficiency = parseFloat(calculateEfficiencyRate());
    if (efficiency >= 80) return { level: 'Excelente', color: 'text-green-600', bg: 'bg-green-100' };
    if (efficiency >= 60) return { level: 'Bom', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (efficiency >= 40) return { level: 'Regular', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: 'Precisa Melhorar', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('pt-BR')?.format(value);
  };

  const summaryStats = [
    {
      label: 'Total de Sucessos',
      value: formatNumber(calculateTotalSuccesses()),
      icon: 'TrendingUp',
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      label: 'Total de Erros',
      value: formatNumber(calculateTotalErrors()),
      icon: 'TrendingDown',
      color: 'text-red-600',
      bg: 'bg-red-100'
    },
    {
      label: 'Taxa de Eficiência',
      value: `${calculateEfficiencyRate()}%`,
      icon: 'Target',
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      label: 'Avaliações Realizadas',
      value: formatNumber(evaluationHistory?.length),
      icon: 'FileText',
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ];

  const performanceLevel = getPerformanceLevel();

  return (
    <div className="space-y-6">
      {/* Player Info Card */}
      <div className="bg-white rounded-lg border border-border p-6 elevation-1">
        <h3 className="text-lg font-semibold text-foreground mb-4">Informações do Jogador</h3>
        {playerData ? (
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={24} className="text-primary-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">{playerData?.name}</p>
                <p className="text-sm text-muted-foreground">{playerData?.position}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground">Ano de Nascimento</p>
                <p className="font-medium text-foreground">{playerData?.birthYear}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Idade</p>
                <p className="font-medium text-foreground">{new Date()?.getFullYear() - playerData?.birthYear} anos</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="UserX" size={32} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">Nenhum jogador selecionado</p>
          </div>
        )}
      </div>
      {/* Performance Level */}
      {selectedPlayer && (
        <div className="bg-white rounded-lg border border-border p-6 elevation-1">
          <h3 className="text-lg font-semibold text-foreground mb-4">Nível de Performance</h3>
          <div className={`p-4 rounded-lg ${performanceLevel?.bg}`}>
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-full bg-white ${performanceLevel?.color}`}>
                <Icon name="Award" size={20} />
              </div>
              <div>
                <p className={`font-semibold ${performanceLevel?.color}`}>{performanceLevel?.level}</p>
                <p className="text-sm text-muted-foreground">Taxa de eficiência: {calculateEfficiencyRate()}%</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Quick Stats */}
      <div className="bg-white rounded-lg border border-border p-6 elevation-1">
        <h3 className="text-lg font-semibold text-foreground mb-4">Estatísticas Rápidas</h3>
        <div className="space-y-4">
          {summaryStats?.map((stat, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-md ${stat?.bg} ${stat?.color}`}>
                  <Icon name={stat?.icon} size={16} />
                </div>
                <span className="text-sm font-medium text-foreground">{stat?.label}</span>
              </div>
              <span className="font-bold text-foreground">{stat?.value}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-border p-6 elevation-1">
        <h3 className="text-lg font-semibold text-foreground mb-4">Atividade Recente</h3>
        {evaluationHistory?.length > 0 ? (
          <div className="space-y-3">
            {evaluationHistory?.slice(0, 3)?.map((evaluation, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Avaliação de {evaluation?.playerName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {evaluation?.date?.toLocaleDateString('pt-BR')} às {evaluation?.date?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Clock" size={24} className="text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">Nenhuma avaliação recente</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PerformanceSummary;