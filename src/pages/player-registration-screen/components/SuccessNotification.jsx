import React, { useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessNotification = ({ 
  isVisible, 
  onClose, 
  playerName, 
  onNavigateToScout,
  autoHideDuration = 5000 
}) => {
  useEffect(() => {
    if (isVisible && autoHideDuration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, autoHideDuration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, autoHideDuration, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full elevation-3 animate-in fade-in-0 zoom-in-95">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center flex-shrink-0">
            <Icon name="CheckCircle" size={24} className="text-success-foreground" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-card-foreground mb-2">
              Jogador Cadastrado com Sucesso!
            </h3>
            
            <p className="text-sm text-muted-foreground mb-4">
              <strong>{playerName}</strong> foi adicionado ao sistema VascoBase e está pronto para avaliação.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="default"
                onClick={onNavigateToScout}
                iconName="BarChart3"
                iconPosition="left"
                className="flex-1"
              >
                Avaliar Jogador
              </Button>
              
              <Button
                variant="outline"
                onClick={onClose}
                iconName="X"
                iconPosition="left"
                className="flex-1 sm:flex-none"
              >
                Fechar
              </Button>
            </div>
          </div>
        </div>

        {/* Progress bar for auto-hide */}
        {autoHideDuration > 0 && (
          <div className="mt-4 w-full bg-muted rounded-full h-1 overflow-hidden">
            <div 
              className="h-full bg-success transition-all ease-linear"
              style={{
                animation: `shrink ${autoHideDuration}ms linear forwards`
              }}
            />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};

export default SuccessNotification;