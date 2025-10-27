import React from 'react';
import { Calendar, PawPrint, MessageCircle, Bell } from 'lucide-react';

export default function TutorDashboard() {
  const myPets = [
    { id: 1, name: 'Rex', species: 'Cão', breed: 'Golden Retriever', photo: null },
    { id: 2, name: 'Mimi', species: 'Gato', breed: 'Persa', photo: null },
  ];

  const upcomingAppointments = [
    {
      id: 1,
      pet: 'Rex',
      date: '2024-10-28',
      time: '10:00',
      type: 'Consulta de Rotina',
      vet: 'Dr. Carlos Silva',
    },
    {
      id: 2,
      pet: 'Mimi',
      date: '2024-11-05',
      time: '14:30',
      type: 'Vacinação',
      vet: 'Dra. Ana Santos',
    },
  ];

  const notifications = [
    {
      id: 1,
      type: 'vaccine',
      message: 'Vacina de Rex está próxima do vencimento',
      date: '2024-10-26',
    },
    {
      id: 2,
      type: 'appointment',
      message: 'Lembrete: Consulta de Mimi amanhã às 14:30',
      date: '2024-10-27',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Portal do Tutor</h1>
        <p className="text-gray-600 mt-2">Gerencie a saúde e bem-estar dos seus pets</p>
      </div>

      {/* My Pets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {myPets.map((pet) => (
          <div key={pet.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <PawPrint className="w-8 h-8 text-primary-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{pet.name}</h3>
                <p className="text-sm text-gray-600">{pet.breed}</p>
                <p className="text-xs text-gray-500">{pet.species}</p>
              </div>
            </div>
            <button className="w-full mt-4 btn btn-secondary text-sm">Ver Detalhes</button>
          </div>
        ))}

        <div className="card border-2 border-dashed border-gray-300 hover:border-primary-500 hover:bg-primary-50 transition-colors cursor-pointer flex items-center justify-center">
          <div className="text-center">
            <PawPrint className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600">Adicionar Novo Pet</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Próximas Consultas</h2>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">{appointment.pet}</p>
                  <span className="badge badge-info">{appointment.type}</span>
                </div>
                <p className="text-sm text-gray-600">{appointment.vet}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(appointment.date).toLocaleDateString('pt-BR')} às {appointment.time}
                </p>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 btn btn-primary">Agendar Nova Consulta</button>
        </div>

        {/* Notifications */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Notificações</h2>
            <Bell className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            {notifications.map((notification) => (
              <div key={notification.id} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm font-medium text-gray-900">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(notification.date).toLocaleDateString('pt-BR')}
                </p>
              </div>
            ))}
          </div>

          {/* Chat Button */}
          <div className="mt-6 p-4 bg-primary-50 border border-primary-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-6 h-6 text-primary-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Precisa de ajuda?</p>
                <p className="text-xs text-gray-600">Converse com nossa IA</p>
              </div>
              <button className="btn btn-primary text-sm">Iniciar Chat</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

