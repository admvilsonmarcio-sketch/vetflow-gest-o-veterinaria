import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, PawPrint, DollarSign, Activity } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const stats = [
    {
      name: 'Consultas de Hoje',
      value: '12',
      icon: Calendar,
      change: '+4.75%',
      changeType: 'positive',
    },
    {
      name: 'Tutores Cadastrados',
      value: '248',
      icon: Users,
      change: '+12.5%',
      changeType: 'positive',
    },
    {
      name: 'Pets Cadastrados',
      value: '456',
      icon: PawPrint,
      change: '+8.2%',
      changeType: 'positive',
    },
    {
      name: 'Receita do Mês',
      value: 'R$ 45.280',
      icon: DollarSign,
      change: '+15.3%',
      changeType: 'positive',
    },
  ];

  const recentAppointments = [
    {
      id: 1,
      tutor: 'Maria Silva',
      pet: 'Rex',
      time: '09:00',
      status: 'Confirmado',
      type: 'Consulta',
    },
    {
      id: 2,
      tutor: 'João Santos',
      pet: 'Mimi',
      time: '10:30',
      status: 'Em Atendimento',
      type: 'Vacinação',
    },
    {
      id: 3,
      tutor: 'Ana Costa',
      pet: 'Thor',
      time: '14:00',
      status: 'Agendado',
      type: 'Cirurgia',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Painel Administrativo</h1>
        <p className="text-gray-600 mt-2">Visão geral do sistema VetFlow CRM</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                </div>
                <div className="p-3 bg-primary-100 rounded-lg">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Consultas de Hoje</h2>
            <Activity className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            {recentAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{appointment.tutor}</p>
                  <p className="text-sm text-gray-600">Pet: {appointment.pet}</p>
                  <p className="text-xs text-gray-500 mt-1">{appointment.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{appointment.time}</p>
                  <span
                    className={`badge mt-1 ${
                      appointment.status === 'Confirmado'
                        ? 'badge-success'
                        : appointment.status === 'Em Atendimento'
                        ? 'badge-info'
                        : 'badge-warning'
                    }`}
                  >
                    {appointment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 btn btn-secondary">Ver Todas</button>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Ações Rápidas</h2>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/admin/agendamentos/novo')}
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <Calendar className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Nova Consulta</p>
            </button>

            <button 
              onClick={() => navigate('/admin/tutores/novo')}
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <Users className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Novo Tutor</p>
            </button>

            <button 
              onClick={() => navigate('/admin/pets/novo')}
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <PawPrint className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Novo Pet</p>
            </button>

            <button 
              onClick={() => navigate('/admin/veterinarios/novo')}
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
            >
              <DollarSign className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Novo Veterinário</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

