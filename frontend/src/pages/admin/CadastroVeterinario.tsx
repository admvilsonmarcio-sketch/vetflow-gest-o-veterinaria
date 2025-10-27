import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Stethoscope } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function CadastroVeterinario() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    crmv: '',
    specialty: '',
    bio: '',
  });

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
      await api.register({
        ...formData,
        roleName: 'veterinario',
      });

      toast.success('Veterinário cadastrado com sucesso!');
      navigate('/admin/veterinarios');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Erro ao cadastrar veterinário');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/veterinarios')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Voltar
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Cadastrar Novo Veterinário</h1>
        <p className="text-gray-600 mt-2">Preencha os dados do profissional</p>
      </div>

      <div className="card max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Dados Pessoais */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Stethoscope className="w-5 h-5 mr-2" />
              Dados Pessoais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="input"
                  placeholder="Ex: Dr. Carlos"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sobrenome *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="input"
                  placeholder="Ex: Silva"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input"
                  placeholder="(11) 99999-9999"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CRMV *
                </label>
                <input
                  type="text"
                  name="crmv"
                  value={formData.crmv}
                  onChange={handleChange}
                  className="input"
                  placeholder="Ex: SP-12345"
                  required
                />
              </div>
            </div>
          </div>

          {/* Dados Profissionais */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Dados Profissionais</h2>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Especialidade
                </label>
                <select
                  name="specialty"
                  value={formData.specialty}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="">Selecione...</option>
                  <option value="Clínica Geral">Clínica Geral</option>
                  <option value="Cirurgia">Cirurgia</option>
                  <option value="Dermatologia">Dermatologia</option>
                  <option value="Cardiologia">Cardiologia</option>
                  <option value="Ortopedia">Ortopedia</option>
                  <option value="Oftalmologia">Oftalmologia</option>
                  <option value="Odontologia">Odontologia</option>
                  <option value="Neurologia">Neurologia</option>
                  <option value="Oncologia">Oncologia</option>
                  <option value="Anestesiologia">Anestesiologia</option>
                  <option value="Medicina Felina">Medicina Felina</option>
                  <option value="Animais Exóticos">Animais Exóticos</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Biografia / Experiência
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="input"
                  rows={4}
                  placeholder="Descreva a experiência profissional, formação acadêmica, áreas de atuação, etc."
                />
              </div>
            </div>
          </div>

          {/* Dados de Acesso */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Dados de Acesso ao Sistema</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="veterinario@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input"
                  placeholder="Mínimo 6 caracteres"
                  minLength={6}
                  required
                />
              </div>
            </div>
          </div>

          {/* Botões */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate('/admin/veterinarios')}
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
              {isLoading ? 'Salvando...' : 'Salvar Veterinário'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

