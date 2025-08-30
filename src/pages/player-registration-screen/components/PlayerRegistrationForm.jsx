import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PlayerRegistrationForm = ({ onSubmit, onClear }) => {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    birthYear: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const positionOptions = [
    { value: 'goleiro', label: 'Goleiro' },
    { value: 'zagueiro', label: 'Zagueiro' },
    { value: 'lateral-direito', label: 'Lateral Direito' },
    { value: 'lateral-esquerdo', label: 'Lateral Esquerdo' },
    { value: 'volante', label: 'Volante' },
    { value: 'meio-campo', label: 'Meio-campo' },
    { value: 'meia-atacante', label: 'Meia-atacante' },
    { value: 'ponta-direita', label: 'Ponta Direita' },
    { value: 'ponta-esquerda', label: 'Ponta Esquerda' },
    { value: 'centroavante', label: 'Centroavante' }
  ];

  const validateForm = () => {
    const newErrors = {};
    const currentYear = new Date()?.getFullYear();

    if (!formData?.name?.trim()) {
      newErrors.name = 'Nome do jogador é obrigatório';
    } else if (formData?.name?.trim()?.length < 2) {
      newErrors.name = 'Nome deve ter pelo menos 2 caracteres';
    }

    if (!formData?.position) {
      newErrors.position = 'Posição é obrigatória';
    }

    if (!formData?.birthYear) {
      newErrors.birthYear = 'Ano de nascimento é obrigatório';
    } else {
      const year = parseInt(formData?.birthYear);
      if (isNaN(year) || year < 1950 || year > currentYear - 10) {
        newErrors.birthYear = `Ano deve estar entre 1950 e ${currentYear - 10}`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      const playerData = {
        id: Date.now(),
        name: formData?.name?.trim(),
        position: formData?.position,
        birthYear: parseInt(formData?.birthYear),
        registeredAt: new Date()?.toISOString(),
        age: new Date()?.getFullYear() - parseInt(formData?.birthYear)
      };

      await onSubmit(playerData);
      
      // Reset form after successful submission
      setFormData({
        name: '',
        position: '',
        birthYear: ''
      });
      
    } catch (error) {
      console.error('Erro ao cadastrar jogador:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClear = () => {
    setFormData({
      name: '',
      position: '',
      birthYear: ''
    });
    setErrors({});
    onClear?.();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 elevation-1">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Icon name="UserPlus" size={20} className="text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-card-foreground">Cadastro de Jogador</h2>
          <p className="text-sm text-muted-foreground">Adicione um novo jogador ao sistema</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Nome do Jogador"
          type="text"
          placeholder="Digite o nome completo do jogador"
          value={formData?.name}
          onChange={(e) => handleInputChange('name', e?.target?.value)}
          error={errors?.name}
          required
          className="w-full"
        />

        <Select
          label="Posição"
          placeholder="Selecione a posição do jogador"
          options={positionOptions}
          value={formData?.position}
          onChange={(value) => handleInputChange('position', value)}
          error={errors?.position}
          required
          searchable
          className="w-full"
        />

        <Input
          label="Ano de Nascimento"
          type="number"
          placeholder="Ex: 2005"
          value={formData?.birthYear}
          onChange={(e) => handleInputChange('birthYear', e?.target?.value)}
          error={errors?.birthYear}
          required
          min="1950"
          max={new Date()?.getFullYear() - 10}
          className="w-full"
        />

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Button
            type="submit"
            variant="default"
            loading={isSubmitting}
            iconName="UserPlus"
            iconPosition="left"
            className="flex-1"
          >
            {isSubmitting ? 'Cadastrando...' : 'Cadastrar Jogador'}
          </Button>
          
          <Button
            type="button"
            variant="outline"
            onClick={handleClear}
            iconName="RotateCcw"
            iconPosition="left"
            className="flex-1 sm:flex-none"
          >
            Limpar
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PlayerRegistrationForm;