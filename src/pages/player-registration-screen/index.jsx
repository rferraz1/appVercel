import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import PlayerRegistrationForm from './components/PlayerRegistrationForm';
import RecentPlayersList from './components/RecentPlayersList';
import SuccessNotification from './components/SuccessNotification';
import QuickActions from './components/QuickActions';

const PlayerRegistrationScreen = () => {
  const navigate = useNavigate();
  const [players, setPlayers] = useState([]);
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [lastRegisteredPlayer, setLastRegisteredPlayer] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(false); // Add this state for GlobalHeader

  // Mock data for demonstration
  const mockPlayers = [
    {
      id: 1,
      name: "Gabriel Silva Santos",
      position: "centroavante",
      birthYear: 2005,
      age: 19,
      registeredAt: "2025-08-29T10:30:00.000Z"
    },
    {
      id: 2,
      name: "Lucas Oliveira Costa",
      position: "meio-campo",
      birthYear: 2004,
      age: 20,
      registeredAt: "2025-08-29T14:15:00.000Z"
    },
    {
      id: 3,
      name: "Rafael Pereira Lima",
      position: "zagueiro",
      birthYear: 2003,
      age: 21,
      registeredAt: "2025-08-30T09:45:00.000Z"
    },
    {
      id: 4,
      name: "João Carlos Ferreira",
      position: "lateral-direito",
      birthYear: 2006,
      age: 18,
      registeredAt: "2025-08-30T16:20:00.000Z"
    },
    {
      id: 5,
      name: "Pedro Henrique Alves",
      position: "volante",
      birthYear: 2005,
      age: 19,
      registeredAt: "2025-08-30T18:10:00.000Z"
    }
  ];

  useEffect(() => {
    // Load players from localStorage or use mock data
    const savedPlayers = localStorage.getItem('vascobase_players');
    if (savedPlayers) {
      setPlayers(JSON.parse(savedPlayers));
    } else {
      setPlayers(mockPlayers);
      localStorage.setItem('vascobase_players', JSON.stringify(mockPlayers));
    }
  }, []);

  const handlePlayerSubmit = async (playerData) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newPlayers = [playerData, ...players];
    setPlayers(newPlayers);
    
    // Save to localStorage
    localStorage.setItem('vascobase_players', JSON.stringify(newPlayers));
    
    // Show success notification
    setLastRegisteredPlayer(playerData);
    setShowSuccessNotification(true);
  };

  const handleFormClear = () => {
    console.log('Formulário limpo');
  };

  const handleViewPlayer = (player) => {
    console.log('Visualizar jogador:', player);
    // Could navigate to player details or scout screen
    navigate('/scout-analytics-dashboard', { state: { selectedPlayer: player } });
  };

  const handleNavigateToScout = () => {
    setShowSuccessNotification(false);
    navigate('/scout-analytics-dashboard', { 
      state: { selectedPlayer: lastRegisteredPlayer } 
    });
  };

  const handleCloseNotification = () => {
    setShowSuccessNotification(false);
    setLastRegisteredPlayer(null);
  };

  // Add this handler for GlobalHeader
  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader onToggleCollapse={handleToggleCollapse} />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <BreadcrumbNavigation />
          
          {/* Enhanced Header with Vasco Theme */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 vasco-gradient rounded-lg flex items-center justify-center shadow-lg">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                >
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-1">
                  Cadastro de Jogador
                </h1>
                <div className="flex items-center space-x-2">
                  <div className="w-1 h-6 bg-accent rounded-full"></div>
                  <p className="text-muted-foreground">
                    Adicione novos jogadores ao sistema VascoBase para avaliação e acompanhamento de desempenho.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Vasco-themed accent bar */}
            <div className="w-full h-1 vasco-gradient rounded-full shadow-sm"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - Registration Form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="vasco-accent-border bg-card rounded-lg p-6 shadow-md">
                <PlayerRegistrationForm
                  onSubmit={handlePlayerSubmit}
                  onClear={handleFormClear}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <QuickActions recentPlayersCount={players?.length} />
              
              <div className="vasco-accent-border bg-card rounded-lg shadow-md">
                <RecentPlayersList
                  players={players?.slice(0, 8)}
                  onViewPlayer={handleViewPlayer}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Success Notification Modal */}
      <SuccessNotification
        isVisible={showSuccessNotification}
        onClose={handleCloseNotification}
        playerName={lastRegisteredPlayer?.name}
        onNavigateToScout={handleNavigateToScout}
        autoHideDuration={8000}
      />
    </div>
  );
};

export default PlayerRegistrationScreen;