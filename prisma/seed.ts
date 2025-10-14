import { PrismaClient, Role, EducationLevel } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // ===========================
  // USERS
  // ===========================
  const usersData = [
    {
      id: '11111111-1111-1111-1111-111111111111',
      name: 'Gustavo Cauã',
      email: 'gustavo@example.com',
      cpf: '11111111112',
      password: 'senha123',
      role: Role.ADMIN,
    },
    {
      id: '22222222-2222-2222-2222-222222222222',
      name: 'Gustavo Cauã',
      email: 'gustavo2@example.com',
      cpf: '11111111113',
      password: 'senha123',
      role: Role.ADVISOR,
    },
    {
      id: '33333333-3333-3333-3333-333333333333',
      name: 'Gustavo Cauã',
      email: 'gustavo3@example.com',
      cpf: '11111111114',
      password: 'senha123',
      role: Role.PARLIAMENTARY,
    },
  ];

  for (const user of usersData) {
    const exists = await prisma.user.findUnique({ where: { email: user.email } });
    if (!exists) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await prisma.user.create({
        data: { ...user, password: hashedPassword },
      });
      console.log(`Usuário ${user.email} criado.`);
    } else {
      console.log(`Usuário ${user.email} já existe.`);
    }
  }

  // ===========================
  // STATE
  // ===========================
  const stateId = '44444444-4444-4444-4444-444444444444';
  const stateExists = await prisma.state.findUnique({ where: { id: stateId } });
  if (!stateExists) {
    await prisma.state.create({
      data: {
        id: stateId,
        name: 'Sergipe',
        uf: 'SE',
      },
    });
    console.log('State criada.');
  }

  // ===========================
  // CITY
  // ===========================
  const cityId = '55555555-5555-5555-5555-555555555555';
  const cityExists = await prisma.city.findUnique({ where: { id: cityId } });
  if (!cityExists) {
    await prisma.city.create({
      data: {
        id: cityId,
        name: 'Aracaju',
        stateId,
      },
    });
    console.log('City criada.');
  }

  // ===========================
  // PARLIAMENTARY
  // ===========================
  const parliamentaryId = '66666666-6666-6666-6666-666666666666';
  const parliamentaryExists = await prisma.parliamentary.findUnique({
    where: { userId: '33333333-3333-3333-3333-333333333333' },
  });
  if (!parliamentaryExists) {
    await prisma.parliamentary.create({
      data: {
        id: parliamentaryId,
        userId: '33333333-3333-3333-3333-333333333333',
        cityId,
        type: 'SENADOR',
      },
    });
    console.log('Parliamentary criada.');
  }

  // ===========================
  // ADVISOR
  // ===========================
  const advisorId = '77777777-7777-7777-7777-777777777777';
  const advisorExists = await prisma.advisor.findUnique({
    where: { userId: '22222222-2222-2222-2222-222222222222' },
  });
  if (!advisorExists) {
    await prisma.advisor.create({
      data: {
        id: advisorId,
        userId: '22222222-2222-2222-2222-222222222222',
        parliamentaryId,
        team: 'INTERNO',
      },
    });
    console.log('Advisor criada.');
  }

  // ===========================
  // ADDRESS
  // ===========================
  const addressId = '88888888-8888-8888-8888-888888888888';
  const addressExists = await prisma.address.findUnique({ where: { id: addressId } });
  if (!addressExists) {
    await prisma.address.create({
      data: {
        id: addressId,
        street: 'Avenida Maria Pastora',
        district: 'Farolândia',
        cityId,
        number: '1234',
        latitude: -23.561684,
        longitude: -46.655981,
      },
    });
    console.log('Address criada.');
  }

  // ===========================
  // CONTACT
  // ===========================
  const contactId = '99999999-9999-9999-9999-999999999999';
  const contactExists = await prisma.contact.findMany({ where: { email: 'gustavo.ferreira@example.com' } });
  if (!contactExists) {
    await prisma.contact.create({
      data: {
        id: contactId,
        name: 'Gustavo Ferreira',
        email: 'gustavo.ferreira@example.com',
        phone: '+55 79 99876-5432',
        dateOfBirth: new Date('2002-04-15'),
        education: EducationLevel.SUPERIOR_INCOMPLETO,
        addressId,
        advisorId,
      },
    });
    console.log('Contact criada.');
  }
  // ===========================
  // CATEGORY
  // ===========================
  const categoryExists = await prisma.category.findFirst({
    where: { name: 'Geral' },
  });

  if (!categoryExists) {
    await prisma.category.create({
      data: {
        id: '10101010-1010-1010-1010-101010101010',
        name: 'Geral',
      },
    });
    console.log('Default category created.');
  }
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
