import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ recentPlayersCount = 0 }) => {
  const actions = [
    {
      title: 'Painel de Análise',
      description: 'Visualizar estatísticas e relatórios dos jogadores',
      icon: 'BarChart3',
      path: '/scout-analytics-dashboard',
      variant: 'default',
      color: 'text-primary'
    },
    {
      title: 'Voltar ao Dashboard',
      description: 'Retornar à tela principal do sistema',
      icon: 'Home',
      path: '/scout-analytics-dashboard',
      variant: 'outline',
      color: 'text-muted-foreground'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 elevation-1">
      <div className="flex items-center space-x-3 mb-4">
        <Icon name="Zap" size={20} className="text-accent" />
        <h3 className="text-lg font-medium text-card-foreground">Ações Rápidas</h3>
      </div>
      <div className="space-y-3">
        {actions?.map((action, index) => (
          <Link
            key={index}
            to={action?.path}
            className="block p-4 bg-muted/50 rounded-lg hover:bg-muted transition-smooth group"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                action?.variant === 'default' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              } group-hover:scale-105 transition-transform`}>
                <Icon name={action?.icon} size={18} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-card-foreground group-hover:text-primary transition-colors">
                  {action?.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {action?.description}
                </p>
              </div>
              
              <Icon 
                name="ChevronRight" 
                size={16} 
                className="text-muted-foreground group-hover:text-primary transition-colors" 
              />
            </div>
          </Link>
        ))}
      </div>
      {recentPlayersCount > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-success" />
              <span className="text-sm font-medium text-success">
                {recentPlayersCount} {recentPlayersCount === 1 ? 'jogador cadastrado' : 'jogadores cadastrados'}
              </span>
            </div>
            <Icon name="CheckCircle" size={16} className="text-success" />
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickActions;