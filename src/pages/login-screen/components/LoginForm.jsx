import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Mock credentials
  const VALID_CREDENTIALS = {
    username: 'VascoBase',
    password: 'Vasco123'
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.username?.trim()) {
      newErrors.username = 'Nome de usuário é obrigatório';
    }

    if (!formData?.password?.trim()) {
      newErrors.password = 'Senha é obrigatória';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors)?.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setErrors({});

    // Simulate API call delay
    setTimeout(() => {
      if (
        formData?.username === VALID_CREDENTIALS?.username &&
        formData?.password === VALID_CREDENTIALS?.password
      ) {
        // Store authentication state
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('user', JSON.stringify({
          username: formData?.username,
          loginTime: new Date()?.toISOString()
        }));
        
        // Navigate to player registration
        navigate('/player-registration-screen');
      } else {
        setErrors({
          general: 'Credenciais inválidas. Use: VascoBase / Vasco123'
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card border border-border rounded-lg elevation-2 p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-full mx-auto mb-4">
            <Icon name="Shield" size={32} className="text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-card-foreground mb-2">
            Acesso ao Sistema
          </h1>
          <p className="text-muted-foreground">
            Entre com suas credenciais para acessar o VascoBase Scout
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* General Error */}
          {errors?.general && (
            <div className="bg-error/10 border border-error/20 rounded-md p-3 flex items-center space-x-2">
              <Icon name="AlertCircle" size={16} className="text-error flex-shrink-0" />
              <span className="text-sm text-error">{errors?.general}</span>
            </div>
          )}

          {/* Username Field */}
          <Input
            label="Nome de Usuário"
            type="text"
            name="username"
            placeholder="Digite seu nome de usuário"
            value={formData?.username}
            onChange={handleInputChange}
            error={errors?.username}
            required
            disabled={isLoading}
          />

          {/* Password Field */}
          <Input
            label="Senha"
            type="password"
            name="password"
            placeholder="Digite sua senha"
            value={formData?.password}
            onChange={handleInputChange}
            error={errors?.password}
            required
            disabled={isLoading}
          />

          {/* Login Button */}
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isLoading}
            iconName="LogIn"
            iconPosition="right"
            disabled={isLoading}
          >
            {isLoading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Sistema de gestão de jogadores para scouts e treinadores
          </p>
        </div>
      </div>
      {/* Demo Credentials Info */}
      <div className="mt-6 bg-muted/50 border border-border rounded-md p-4">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground mb-1">Credenciais de Demonstração:</p>
            <p className="text-muted-foreground">
              <strong>Usuário:</strong> VascoBase<br />
              <strong>Senha:</strong> Vasco123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;