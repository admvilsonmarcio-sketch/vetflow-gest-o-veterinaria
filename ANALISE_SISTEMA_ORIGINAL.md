# Análise do Sistema VetProConnect Original

## Estrutura de Banco de Dados Identificada

### Tabelas Principais

1. **user** - Usuários do sistema (admin, doctor, patient)
   - id, first_name, last_name, email, password, status
   - user_type (admin/doctor/patient)
   - phone, city, zipcode, address, token, profile_pic

2. **pets** - Cadastro de animais de estimação
   - id, owner_id, name, breed, age, weight, gender

3. **appointment** - Agendamentos de consultas
   - id, doctor_id, doctor_name, patient_id, pet_id
   - date, timeslot, status

4. **patient_reports** - Relatórios de atendimento
   - id, doctor_id, appointment_id, patient_id, pet_id
   - services (JSON array), symptoms (JSON array), medication (JSON array)
   - status

5. **invoice** - Faturamento e pagamentos
   - id, patient_id, total, date, invo_note
   - ser_name, ser_qty, ser_price, ser_desc (JSON arrays)
   - med_name, med_qty, med_price, med_desc (JSON arrays)

6. **services** - Serviços oferecidos
   - id, name, price, status

7. **medication** - Medicamentos disponíveis
   - id, name, quantity, price

8. **symptom** - Sintomas catalogados
   - id, name

9. **pet_board** - Hospedagem de pets
   - id, patient_id, pet_id, status, check_in, check_out

10. **tbl_doctor_slots** - Configuração de horários do médico
    - id, doctor_id, start_time, end_time, number_of_slots, duration

11. **timeslot** - Slots de horários disponíveis
    - id, slot, dr_id, doctor_slots_id

## Funcionalidades Identificadas

### Controllers Existentes

**Admin:**
- Appointment - Gerenciamento de consultas
- Doctor - Gerenciamento de veterinários
- Invoice - Faturamento
- Medication - Controle de medicamentos
- Patient - Gerenciamento de pacientes/tutores
- PetBoarded - Hospedagem de pets
- Reports - Relatórios
- Services - Serviços oferecidos
- Symptom - Sintomas

**Doctor:**
- slotController - Gerenciamento de horários

**Patient:**
- Pet - Gerenciamento de pets do tutor

**Auth:**
- Autenticação e login

## Lógica de Negócio Identificada

1. **Sistema de Agendamento:**
   - Médicos configuram slots de horários
   - Pacientes agendam consultas em slots disponíveis
   - Status: Pending → Complete

2. **Fluxo de Atendimento:**
   - Appointment criado
   - Patient Report gerado durante consulta
   - Invoice gerado ao final (serviços + medicamentos)

3. **Tipos de Usuário:**
   - admin: Acesso total ao sistema
   - doctor: Acesso aos seus pacientes e horários
   - patient: Acesso aos seus pets e consultas

4. **Hospedagem de Pets:**
   - Check-in/Check-out
   - Motivos: Owner Vacation, Sickness

## Melhorias Necessárias para VetFlow

### Adições ao Sistema Original:

1. **Tabelas Novas:**
   - roles (gerenciamento de permissões)
   - vaccines (controle de vacinação separado)
   - consultations (histórico médico detalhado)
   - payments (pagamentos separados de invoices)
   - notes (anotações gerais)
   - logs (auditoria do sistema)
   - notifications (sistema de notificações)
   - chat_messages (chat IA/N8n)

2. **Funcionalidades Novas:**
   - Dashboard com métricas e gráficos
   - Controle de etapas (pré-atendimento, em consulta, pós-consulta, retorno)
   - Portal do tutor com chat IA
   - Sistema de notificações automáticas
   - Integração N8n via webhooks
   - Convênios/planos de saúde pet

3. **Melhorias Técnicas:**
   - Migração PHP → Node.js + TypeScript
   - MySQL → PostgreSQL (Supabase)
   - Autenticação JWT
   - API REST organizada
   - Frontend React moderno
   - Validações robustas
   - Logs e auditoria

