import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar roles
  console.log('📋 Criando perfis de acesso...');
  
  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: {
      name: 'admin',
      description: 'Administrador do sistema',
      permissions: {
        all: true,
        users: { create: true, read: true, update: true, delete: true },
        tutors: { create: true, read: true, update: true, delete: true },
        pets: { create: true, read: true, update: true, delete: true },
        appointments: { create: true, read: true, update: true, delete: true },
        consultations: { create: true, read: true, update: true, delete: true },
        invoices: { create: true, read: true, update: true, delete: true },
        reports: { read: true },
      },
    },
  });

  const vetRole = await prisma.role.upsert({
    where: { name: 'veterinario' },
    update: {},
    create: {
      name: 'veterinario',
      description: 'Veterinário',
      permissions: {
        appointments: { read: true, update: true },
        consultations: { create: true, read: true, update: true },
        pets: { read: true, update: true },
        tutors: { read: true },
      },
    },
  });

  const tutorRole = await prisma.role.upsert({
    where: { name: 'tutor' },
    update: {},
    create: {
      name: 'tutor',
      description: 'Tutor de pet (cliente)',
      permissions: {
        pets: { create: true, read: true, update: true },
        appointments: { create: true, read: true },
        consultations: { read: true },
        invoices: { read: true },
      },
    },
  });

  const attendantRole = await prisma.role.upsert({
    where: { name: 'atendente' },
    update: {},
    create: {
      name: 'atendente',
      description: 'Atendente',
      permissions: {
        appointments: { create: true, read: true, update: true },
        tutors: { create: true, read: true, update: true },
        pets: { create: true, read: true, update: true },
      },
    },
  });

  console.log('✅ Perfis criados com sucesso!');

  // Criar usuário admin padrão
  console.log('👤 Criando usuário administrador...');

  const hashedPassword = await bcrypt.hash('admin123', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@vetflow.com' },
    update: {},
    create: {
      email: 'admin@vetflow.com',
      password: hashedPassword,
      firstName: 'Administrador',
      lastName: 'VetFlow',
      phone: '(11) 99999-9999',
      roleId: adminRole.id,
      status: 'ATIVO',
    },
  });

  console.log('✅ Administrador criado!');
  console.log('📧 Email: admin@vetflow.com');
  console.log('🔑 Senha: admin123');

  // Criar veterinário de exemplo
  console.log('👨‍⚕️ Criando veterinário de exemplo...');

  const vetPassword = await bcrypt.hash('vet123', 10);

  const vetUser = await prisma.user.upsert({
    where: { email: 'veterinario@vetflow.com' },
    update: {},
    create: {
      email: 'veterinario@vetflow.com',
      password: vetPassword,
      firstName: 'Dr. Carlos',
      lastName: 'Silva',
      phone: '(11) 98888-8888',
      roleId: vetRole.id,
      status: 'ATIVO',
    },
  });

  await prisma.veterinarian.upsert({
    where: { userId: vetUser.id },
    update: {},
    create: {
      userId: vetUser.id,
      crmv: 'SP-12345',
      specialty: 'Clínica Geral',
      bio: 'Veterinário com 10 anos de experiência em clínica geral e cirurgias.',
    },
  });

  console.log('✅ Veterinário criado!');
  console.log('📧 Email: veterinario@vetflow.com');
  console.log('🔑 Senha: vet123');

  // Criar tutor de exemplo
  console.log('👤 Criando tutor de exemplo...');

  const tutorPassword = await bcrypt.hash('tutor123', 10);

  const tutorUser = await prisma.user.upsert({
    where: { email: 'tutor@vetflow.com' },
    update: {},
    create: {
      email: 'tutor@vetflow.com',
      password: tutorPassword,
      firstName: 'Maria',
      lastName: 'Santos',
      phone: '(11) 97777-7777',
      roleId: tutorRole.id,
      status: 'ATIVO',
    },
  });

  const tutor = await prisma.tutor.upsert({
    where: { userId: tutorUser.id },
    update: {},
    create: {
      userId: tutorUser.id,
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '01234-567',
      cpf: '123.456.789-00',
    },
  });

  console.log('✅ Tutor criado!');
  console.log('📧 Email: tutor@vetflow.com');
  console.log('🔑 Senha: tutor123');

  // Criar pets de exemplo
  console.log('🐾 Criando pets de exemplo...');

  await prisma.pet.create({
    data: {
      tutorId: tutor.id,
      name: 'Rex',
      species: 'Cão',
      breed: 'Golden Retriever',
      gender: 'MACHO',
      birthDate: new Date('2020-05-15'),
      weight: 32.5,
      color: 'Dourado',
      notes: 'Pet muito dócil e brincalhão',
    },
  });

  await prisma.pet.create({
    data: {
      tutorId: tutor.id,
      name: 'Mimi',
      species: 'Gato',
      breed: 'Persa',
      gender: 'FEMEA',
      birthDate: new Date('2021-08-20'),
      weight: 4.2,
      color: 'Branco',
      notes: 'Gata tranquila, gosta de carinho',
    },
  });

  console.log('✅ Pets criados!');

  // Criar serviços
  console.log('🏥 Criando serviços...');

  const services = [
    { name: 'Consulta Veterinária', category: 'Consulta', price: 150.0, duration: 30 },
    { name: 'Vacinação V10', category: 'Vacina', price: 80.0, duration: 15 },
    { name: 'Vacinação Antirrábica', category: 'Vacina', price: 60.0, duration: 15 },
    { name: 'Cirurgia Pequeno Porte', category: 'Cirurgia', price: 800.0, duration: 120 },
    { name: 'Cirurgia Grande Porte', category: 'Cirurgia', price: 1500.0, duration: 180 },
    { name: 'Castração Macho', category: 'Cirurgia', price: 400.0, duration: 90 },
    { name: 'Castração Fêmea', category: 'Cirurgia', price: 600.0, duration: 120 },
    { name: 'Banho e Tosa', category: 'Estética', price: 100.0, duration: 60 },
    { name: 'Banho Simples', category: 'Estética', price: 50.0, duration: 30 },
    { name: 'Exame de Sangue Completo', category: 'Exame', price: 200.0, duration: 20 },
    { name: 'Raio-X', category: 'Exame', price: 250.0, duration: 30 },
    { name: 'Ultrassom', category: 'Exame', price: 300.0, duration: 40 },
    { name: 'Internação Diária', category: 'Internação', price: 150.0, duration: null },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { name: service.name },
      update: {},
      create: service,
    });
  }

  console.log('✅ Serviços criados!');

  // Criar medicamentos
  console.log('💊 Criando medicamentos...');

  const medications = [
    { name: 'Amoxicilina 500mg', category: 'Antibiótico', price: 45.0, stock: 100, manufacturer: 'Agener' },
    { name: 'Dipirona 500mg', category: 'Analgésico', price: 25.0, stock: 150, manufacturer: 'Ourofino' },
    { name: 'Ivermectina', category: 'Antiparasitário', price: 35.0, stock: 80, manufacturer: 'Ceva' },
    { name: 'Prednisolona 20mg', category: 'Anti-inflamatório', price: 60.0, stock: 60, manufacturer: 'Vetnil' },
    { name: 'Omeprazol 20mg', category: 'Protetor Gástrico', price: 40.0, stock: 90, manufacturer: 'Agener' },
    { name: 'Meloxicam 2mg', category: 'Anti-inflamatório', price: 55.0, stock: 70, manufacturer: 'Ourofino' },
    { name: 'Enrofloxacina 150mg', category: 'Antibiótico', price: 80.0, stock: 50, manufacturer: 'Bayer' },
  ];

  for (const medication of medications) {
    await prisma.medication.upsert({
      where: { name: medication.name },
      update: {},
      create: medication,
    });
  }

  console.log('✅ Medicamentos criados!');

  console.log('\n🎉 Seed concluído com sucesso!\n');
  console.log('═══════════════════════════════════════');
  console.log('📋 CREDENCIAIS DE ACESSO');
  console.log('═══════════════════════════════════════');
  console.log('\n👨‍💼 ADMINISTRADOR:');
  console.log('   Email: admin@vetflow.com');
  console.log('   Senha: admin123');
  console.log('\n👨‍⚕️ VETERINÁRIO:');
  console.log('   Email: veterinario@vetflow.com');
  console.log('   Senha: vet123');
  console.log('\n👤 TUTOR (CLIENTE):');
  console.log('   Email: tutor@vetflow.com');
  console.log('   Senha: tutor123');
  console.log('\n═══════════════════════════════════════\n');
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

