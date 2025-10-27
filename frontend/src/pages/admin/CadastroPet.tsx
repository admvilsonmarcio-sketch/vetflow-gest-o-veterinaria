import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, PawPrint } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function CadastroPet() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [tutores, setTutores] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    tutorId: '',
    name: '',
    species: 'Cão',
    breed: '',
    gender: 'MACHO',
    birthDate: '',
    weight: '',
    color: '',
    microchip: '',
    notes: '',
  });

  useEffect(() => {
    loadTutores();
  }, []);

  const loadTutores = async () => {
    try {
      const response = await api.getTutors();
      setTutores(response.data || []);
    } catch (error) {
      console.error('Erro ao carregar tutores:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = {
        ...formData,
        weight: formData.weight ? parseFloat(formData.weight) : null,
        birthDate: formData.birthDate || null,
      };

      await api.createPet(data);
      toast.success('Pet cadastrado com sucesso!');
      navigate('/admin/pets');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erro ao cadastrar pet');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/pets')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Voltar
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Cadastrar Novo Pet</h1>
        <p className="text-gray-600 mt-2">Preencha os dados do animal</p>
      </div>

      <div className="card max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tutor */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Tutor Responsável</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Selecione o Tutor *
              </label>
              <select
                name="tutorId"
                value={formData.tutorId}
                onChange={handleChange}
                className="input"
                required
              >
                <option value="">Selecione um tutor...</option>
                {tutores.map((tutor) => (
                  <option key={tutor.id} value={tutor.id}>
                    {tutor.user?.firstName} {tutor.user?.lastName} - {tutor.user?.email}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Dados do Pet */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <PawPrint className="w-5 h-5 mr-2" />
              Dados do Pet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Pet *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input"
                  placeholder="Ex: Rex"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Espécie *
                </label>
                <select
                  name="species"
                  value={formData.species}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  <option value="Cão">Cão</option>
                  <option value="Gato">Gato</option>
                  <option value="Pássaro">Pássaro</option>
                  <option value="Coelho">Coelho</option>
                  <option value="Hamster">Hamster</option>
                  <option value="Réptil">Réptil</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Raça
                </label>
                <input
                  type="text"
                  name="breed"
                  value={formData.breed}
                  onChange={handleChange}
                  className="input"
                  placeholder="Ex: Golden Retriever"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sexo *
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  <option value="MACHO">Macho</option>
                  <option value="FEMEA">Fêmea</option>
                  <option value="NAO_INFORMADO">Não Informado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data de Nascimento
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Peso (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="input"
                  placeholder="Ex: 25.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cor
                </label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  className="input"
                  placeholder="Ex: Dourado"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Microchip
                </label>
                <input
                  type="text"
                  name="microchip"
                  value={formData.microchip}
                  onChange={handleChange}
                  className="input"
                  placeholder="Número do microchip"
                />
              </div>
            </div>
          </div>

          {/* Observações */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Observações</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Informações Adicionais
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="input"
                rows={4}
                placeholder="Ex: Temperamento, alergias, medicações contínuas, etc."
              />
            </div>
          </div>

          {/* Botões */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate('/admin/pets')}
              className="btn btn-secondary"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary flex items-center"
              disabled={isLoading}
            >
              <Save className="w-5 h-5 mr-2" />
              {isLoading ? 'Salvando...' : 'Salvar Pet'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

