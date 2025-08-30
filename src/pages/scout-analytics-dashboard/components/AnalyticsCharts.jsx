import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsCharts = ({ activeTab, onTabChange, chartData, selectedPlayer, players = [] }) => {
  const tabs = [
    { id: 'overview', label: 'Visão Geral', icon: 'BarChart3' },
    { id: 'performance', label: 'Performance', icon: 'TrendingUp' },
    { id: 'comparison', label: 'Comparação', icon: 'GitCompare' },
    { id: 'trends', label: 'Tendências', icon: 'Activity' }
  ];

  const COLORS = ['#1B5E20', '#2E7D32', '#4CAF50', '#FF6F00', '#F44336', '#FF9800'];

  const formatNumber = (value) => {
    return new Intl.NumberFormat('pt-BR')?.format(value);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-3 border border-border rounded-lg elevation-2">
          <p className="font-medium text-foreground">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} style={{ color: entry?.color }} className="text-sm">
              {entry?.name}: {formatNumber(entry?.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderOverviewChart = () => (
    <div className="space-y-6">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData?.overview}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
            <XAxis 
              dataKey="name" 
              stroke="#666666"
              fontSize={12}
            />
            <YAxis 
              stroke="#666666"
              fontSize={12}
              tickFormatter={formatNumber}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="sucessos" fill="#4CAF50" name="Sucessos" radius={[4, 4, 0, 0]} />
            <Bar dataKey="erros" fill="#F44336" name="Erros" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-64">
          <h4 className="text-sm font-medium text-foreground mb-3">Distribuição de Sucessos</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData?.successDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
              >
                {chartData?.successDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatNumber(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="h-64">
          <h4 className="text-sm font-medium text-foreground mb-3">Distribuição de Erros</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData?.errorDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
              >
                {chartData?.errorDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatNumber(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderPerformanceChart = () => (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData?.performance}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
          <XAxis 
            dataKey="date" 
            stroke="#666666"
            fontSize={12}
          />
          <YAxis 
            stroke="#666666"
            fontSize={12}
            tickFormatter={formatNumber}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="performance" 
            stroke="#1B5E20" 
            strokeWidth={3}
            dot={{ fill: '#1B5E20', strokeWidth: 2, r: 4 }}
            name="Performance Geral"
          />
          <Line 
            type="monotone" 
            dataKey="efficiency" 
            stroke="#FF6F00" 
            strokeWidth={2}
            dot={{ fill: '#FF6F00', strokeWidth: 2, r: 3 }}
            name="Eficiência"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  const renderComparisonChart = () => (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData?.comparison} layout="horizontal">
          <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
          <XAxis 
            type="number"
            stroke="#666666"
            fontSize={12}
            tickFormatter={formatNumber}
          />
          <YAxis 
            type="category"
            dataKey="metric"
            stroke="#666666"
            fontSize={12}
            width={120}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="jogadorAtual" fill="#1B5E20" name="Jogador Atual" />
          <Bar dataKey="mediaEquipe" fill="#2E7D32" name="Média da Equipe" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  const renderTrendsChart = () => (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData?.trends}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
          <XAxis 
            dataKey="week" 
            stroke="#666666"
            fontSize={12}
          />
          <YAxis 
            stroke="#666666"
            fontSize={12}
            tickFormatter={formatNumber}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="passes" 
            stroke="#4CAF50" 
            strokeWidth={2}
            name="Passes"
          />
          <Line 
            type="monotone" 
            dataKey="chutes" 
            stroke="#2196F3" 
            strokeWidth={2}
            name="Chutes"
          />
          <Line 
            type="monotone" 
            dataKey="finalizacoes" 
            stroke="#9C27B0" 
            strokeWidth={2}
            name="Finalizações"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  const renderChart = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverviewChart();
      case 'performance':
        return renderPerformanceChart();
      case 'comparison':
        return renderComparisonChart();
      case 'trends':
        return renderTrendsChart();
      default:
        return renderOverviewChart();
    }
  };

  const playerName = selectedPlayer ? 
    players?.find(p => p?.id === selectedPlayer)?.name || 'Jogador Selecionado' : 
    'Nenhum jogador selecionado';

  return (
    <div className="bg-white rounded-lg border border-border p-6 elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Análise de Performance</h3>
          <p className="text-sm text-muted-foreground">{playerName}</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Calendar" size={16} />
          <span>Última atualização: {new Date()?.toLocaleDateString('pt-BR')}</span>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => onTabChange(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium border-b-2 transition-smooth ${
              activeTab === tab?.id
                ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Chart Content */}
      <div className="min-h-[320px]">
        {selectedPlayer ? (
          renderChart()
        ) : (
          <div className="flex flex-col items-center justify-center h-80 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Icon name="BarChart3" size={32} className="text-muted-foreground" />
            </div>
            <h4 className="text-lg font-medium text-foreground mb-2">Selecione um Jogador</h4>
            <p className="text-muted-foreground max-w-md">
              Escolha um jogador na seção de seleção para visualizar suas métricas de performance e análises detalhadas.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsCharts;