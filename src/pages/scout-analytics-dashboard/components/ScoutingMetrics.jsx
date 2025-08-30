import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ScoutingMetrics = ({ metrics, onMetricChange, onSaveEvaluation, isLoading = false }) => {
  const metricsList = [
    { key: 'pass', label: 'Passes', icon: 'Target', color: 'text-green-600' },
    { key: 'shot', label: 'Chutes', icon: 'Zap', color: 'text-blue-600' },
    { key: 'finishing', label: 'Finalizações', icon: 'Award', color: 'text-purple-600' },
    { key: 'attackErrors', label: 'Erros de Ataque', icon: 'AlertTriangle', color: 'text-red-600' },
    { key: 'defenseErrors', label: 'Erros de Defesa', icon: 'Shield', color: 'text-orange-600' },
    { key: 'positioningErrors', label: 'Erros de Posicionamento', icon: 'MapPin', color: 'text-yellow-600' }
  ];

  const handleIncrement = (key) => {
    const currentValue = metrics?.[key] || 0;
    onMetricChange(key, Math.min(currentValue + 1, 99));
  };

  const handleDecrement = (key) => {
    const currentValue = metrics?.[key] || 0;
    onMetricChange(key, Math.max(currentValue - 1, 0));
  };

  const handleInputChange = (key, value) => {
    const numValue = parseInt(value) || 0;
    onMetricChange(key, Math.min(Math.max(numValue, 0), 99));
  };

  return (
    <div className="bg-white rounded-lg border border-border p-6 elevation-1">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Métricas de Avaliação</h3>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Info" size={16} />
          <span>Valores de 0 a 99</span>
        </div>
      </div>
      <div className="space-y-6">
        {metricsList?.map((metric) => (
          <div key={metric?.key} className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-md bg-muted ${metric?.color}`}>
                  <Icon name={metric?.icon} size={18} />
                </div>
                <span className="font-medium text-foreground">{metric?.label}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleDecrement(metric?.key)}
                  disabled={!metrics?.[metric?.key] || metrics?.[metric?.key] <= 0}
                  className="h-8 w-8"
                >
                  <Icon name="Minus" size={14} />
                </Button>
                <div className="w-20">
                  <Input
                    type="number"
                    value={metrics?.[metric?.key] || 0}
                    onChange={(e) => handleInputChange(metric?.key, e?.target?.value)}
                    min="0"
                    max="99"
                    className="text-center"
                  />
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleIncrement(metric?.key)}
                  disabled={metrics?.[metric?.key] >= 99}
                  className="h-8 w-8"
                >
                  <Icon name="Plus" size={14} />
                </Button>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  metric?.key?.includes('Error') ? 'bg-red-500' : 'bg-green-500'
                }`}
                style={{ width: `${((metrics?.[metric?.key] || 0) / 99) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 pt-6 border-t border-border">
        <Button
          variant="default"
          onClick={onSaveEvaluation}
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
          fullWidth
          className="mb-3"
        >
          Salvar Avaliação
        </Button>
        <Button
          variant="outline"
          iconName="Download"
          iconPosition="left"
          fullWidth
        >
          Exportar Dados
        </Button>
      </div>
    </div>
  );
};

export default ScoutingMetrics;