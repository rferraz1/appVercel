import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  const currentYear = new Date()?.getFullYear();

  return (
    <footer className="mt-12 text-center">
      <div className="space-y-4">
        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Users" size={16} />
            <span>Gestão de Jogadores</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <Icon name="BarChart3" size={16} />
            <span>Análise de Performance</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Shield" size={16} />
            <span>Dados Seguros</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-4">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 text-xs text-muted-foreground">
            <p>
              © {currentYear} VascoBase Scout. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <Icon name="MapPin" size={12} />
                <span>Rio de Janeiro, Brasil</span>
              </span>
              <span className="flex items-center space-x-1">
                <Icon name="Globe" size={12} />
                <span>Português (BR)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="flex items-center justify-center space-x-6 pt-2">
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="Award" size={14} />
            <span>CBF Certificado</span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="Lock" size={14} />
            <span>SSL Seguro</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LoginFooter;