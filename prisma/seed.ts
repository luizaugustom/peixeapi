import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar admin padrão
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@peixeapi.com' },
    update: {},
    create: {
      email: 'admin@peixeapi.com',
      password: hashedPassword,
    },
  });

  console.log('✅ Admin criado:', admin.email);

  // Criar pescadores de exemplo
  const pescador1 = await prisma.pescador.upsert({
    where: { id: '1' },
    update: {},
    create: {
      nome: 'João Pescador',
    },
  });

  const pescador2 = await prisma.pescador.upsert({
    where: { id: '2' },
    update: {},
    create: {
      nome: 'Maria da Praia',
    },
  });

  console.log('✅ Pescadores criados:', pescador1.nome, pescador2.nome);

  // Criar mercadorias de exemplo
  const mercadoria1 = await prisma.mercadoria.upsert({
    where: { id: '1' },
    update: {},
    create: {
      nome: 'Peixe Fresco',
      valor: 25.50,
      tipo: 'ENTRADA',
    },
  });

  const mercadoria2 = await prisma.mercadoria.upsert({
    where: { id: '2' },
    update: {},
    create: {
      nome: 'Combustível',
      valor: -50.00,
      tipo: 'SAIDA',
    },
  });

  const mercadoria3 = await prisma.mercadoria.upsert({
    where: { id: '3' },
    update: {},
    create: {
      nome: 'Camarão',
      valor: 45.00,
      tipo: 'ENTRADA',
    },
  });

  console.log('✅ Mercadorias criadas:', mercadoria1.nome, mercadoria2.nome, mercadoria3.nome);

  // Criar entradas de exemplo
  const entrada1 = await prisma.entrada.create({
    data: {
      pescadorId: pescador1.id,
      mercadoriaId: mercadoria1.id,
      quantidade: 10,
      dataEntrada: new Date('2024-01-15'),
    },
  });

  const entrada2 = await prisma.entrada.create({
    data: {
      pescadorId: pescador1.id,
      mercadoriaId: mercadoria2.id,
      quantidade: 1,
      dataEntrada: new Date('2024-01-15'),
    },
  });

  const entrada3 = await prisma.entrada.create({
    data: {
      pescadorId: pescador2.id,
      mercadoriaId: mercadoria3.id,
      quantidade: 5,
      dataEntrada: new Date('2024-01-16'),
    },
  });

  console.log('✅ Entradas criadas:', entrada1.id, entrada2.id, entrada3.id);

  console.log('🎉 Seed finalizado com sucesso!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Erro no seed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });