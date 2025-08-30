import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import PlayerSelector from './components/PlayerSelector';
import ScoutingMetrics from './components/ScoutingMetrics';
import AnalyticsCharts from './components/AnalyticsCharts';
import PerformanceSummary from './components/PerformanceSummary';

const ScoutAnalyticsDashboard = () => {
  const navigate = useNavigate();
  const [selectedPlayer, setSelectedPlayer] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false); // Add this state for GlobalHeader
  const [metrics, setMetrics] = useState({
    pass: 0,
    shot: 0,
    finishing: 0,
    attackErrors: 0,
    defenseErrors: 0,
    positioningErrors: 0
  });
  const [evaluationHistory, setEvaluationHistory] = useState([]);

  // Mock players data
  const players = [
    { id: '1', name: 'Gabriel Pires', position: 'Meio-campo', birthYear: 2001 },
    { id: '2', name: 'Lucas Silva', position: 'Atacante', birthYear: 2000 },
    { id: '3', name: 'Rafael Santos', position: 'Zagueiro', birthYear: 1999 },
    { id: '4', name: 'João Mendes', position: 'Lateral', birthYear: 2002 },
    { id: '5', name: 'Pedro Costa', position: 'Goleiro', birthYear: 1998 },
    { id: '6', name: 'Mateus Oliveira', position: 'Volante', birthYear: 2001 },
    { id: '7', name: 'Diego Ferreira', position: 'Ponta', birthYear: 2000 },
    { id: '8', name: 'Bruno Alves', position: 'Meio-campo', birthYear: 1999 }
  ];

  // Mock chart data
  const chartData = {
    overview: [
      { name: 'Passes', sucessos: 45, erros: 8 },
      { name: 'Chutes', sucessos: 23, erros: 12 },
      { name: 'Finalizações', sucessos: 15, erros: 5 },
      { name: 'Ataques', sucessos: 32, erros: 18 },
      { name: 'Defesas', sucessos: 28, erros: 9 },
      { name: 'Posicionamento', sucessos: 38, erros: 7 }
    ],
    successDistribution: [
      { name: 'Passes', value: 45 },
      { name: 'Chutes', value: 23 },
      { name: 'Finalizações', value: 15 }
    ],
    errorDistribution: [
      { name: 'Erros de Ataque', value: 18 },
      { name: 'Erros de Defesa', value: 9 },
      { name: 'Erros de Posicionamento', value: 7 }
    ],
    performance: [
      { date: '01/08', performance: 75, efficiency: 68 },
      { date: '08/08', performance: 82, efficiency: 74 },
      { date: '15/08', performance: 78, efficiency: 71 },
      { date: '22/08', performance: 85, efficiency: 79 },
      { date: '29/08', performance: 88, efficiency: 83 }
    ],
    comparison: [
      { metric: 'Passes', jogadorAtual: 45, mediaEquipe: 38 },
      { metric: 'Chutes', jogadorAtual: 23, mediaEquipe: 28 },
      { metric: 'Finalizações', jogadorAtual: 15, mediaEquipe: 12 },
      { metric: 'Eficiência', jogadorAtual: 78, mediaEquipe: 65 }
    ],
    trends: [
      { week: 'Sem 1', passes: 42, chutes: 18, finalizacoes: 12 },
      { week: 'Sem 2', passes: 45, chutes: 21, finalizacoes: 14 },
      { week: 'Sem 3', passes: 48, chutes: 23, finalizacoes: 15 },
      { week: 'Sem 4', passes: 51, chutes: 25, finalizacoes: 17 }
    ]
  };

  // Check authentication on component mount
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('vascobase_authenticated');
    if (!isAuthenticated) {
      navigate('/login-screen');
    }
  }, [navigate]);

  // Load saved data on component mount
  useEffect(() => {
    const savedMetrics = localStorage.getItem('vascobase_metrics');
    const savedPlayer = localStorage.getItem('vascobase_selected_player');
    const savedHistory = localStorage.getItem('vascobase_evaluation_history');

    if (savedMetrics) {
      setMetrics(JSON.parse(savedMetrics));
    }
    if (savedPlayer) {
      setSelectedPlayer(savedPlayer);
    }
    if (savedHistory) {
      setEvaluationHistory(JSON.parse(savedHistory)?.map(item => ({
        ...item,
        date: new Date(item.date)
      })));
    }
  }, []);

  const handlePlayerChange = (playerId) => {
    setSelectedPlayer(playerId);
    localStorage.setItem('vascobase_selected_player', playerId);
    
    // Reset metrics when changing player
    const resetMetrics = {
      pass: 0,
      shot: 0,
      finishing: 0,
      attackErrors: 0,
      defenseErrors: 0,
      positioningErrors: 0
    };
    setMetrics(resetMetrics);
    localStorage.setItem('vascobase_metrics', JSON.stringify(resetMetrics));
  };

  const handleMetricChange = (key, value) => {
    const updatedMetrics = { ...metrics, [key]: value };
    setMetrics(updatedMetrics);
    localStorage.setItem('vascobase_metrics', JSON.stringify(updatedMetrics));
  };

  const handleSaveEvaluation = async () => {
    if (!selectedPlayer) {
      alert('Por favor, selecione um jogador antes de salvar a avaliação.');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const playerData = players?.find(p => p?.id === selectedPlayer);
    const newEvaluation = {
      id: Date.now(),
      playerId: selectedPlayer,
      playerName: playerData?.name || 'Jogador Desconhecido',
      metrics: { ...metrics },
      date: new Date(),
      totalSuccesses: metrics?.pass + metrics?.shot + metrics?.finishing,
      totalErrors: metrics?.attackErrors + metrics?.defenseErrors + metrics?.positioningErrors
    };

    const updatedHistory = [newEvaluation, ...evaluationHistory];
    setEvaluationHistory(updatedHistory);
    localStorage.setItem('vascobase_evaluation_history', JSON.stringify(updatedHistory));

    setIsLoading(false);
    alert('Avaliação salva com sucesso!');
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  // Add handler for GlobalHeader collapse toggle
  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader onToggleCollapse={handleToggleCollapse} />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <BreadcrumbNavigation />
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard de Análise Scout</h1>
            <p className="text-muted-foreground">
              Sistema completo de avaliação e análise de performance de jogadores
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Panel - Player Selection & Metrics */}
            <div className="lg:col-span-4 space-y-6">
              <PlayerSelector
                selectedPlayer={selectedPlayer}
                onPlayerChange={handlePlayerChange}
                players={players}
              />
              
              <ScoutingMetrics
                metrics={metrics}
                onMetricChange={handleMetricChange}
                onSaveEvaluation={handleSaveEvaluation}
                isLoading={isLoading}
              />
            </div>

            {/* Center Panel - Charts */}
            <div className="lg:col-span-5">
              <AnalyticsCharts
                activeTab={activeTab}
                onTabChange={handleTabChange}
                chartData={chartData}
                selectedPlayer={selectedPlayer}
                players={players}
              />
            </div>

            {/* Right Panel - Performance Summary */}
            <div className="lg:col-span-3">
              <PerformanceSummary
                selectedPlayer={selectedPlayer}
                players={players}
                metrics={metrics}
                evaluationHistory={evaluationHistory}
              />
            </div>
          </div>

          {/* Mobile Layout Adjustments */}
          <div className="lg:hidden mt-8">
            <div className="bg-white rounded-lg border border-border p-4 elevation-1">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Otimizado para visualização em desktop</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Para uma melhor experiência de análise, recomendamos o uso em telas maiores (desktop ou tablet).
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ScoutAnalyticsDashboard;