import { PrismaClient, Role, EducationLevel } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // ===========================
  // USERS
  // ===========================
  const usersData = [
    {
      id: '4662b646-4735-4fd4-9f3c-f1d27d37fcff',
      name: 'Gustavo Cauã',
      email: 'gustavo@example.com',
      cpf: '11111111112',
      password: 'senha123',
      role: Role.ADMIN,
    },
    {
      id: 'e902e3c1-f4ba-4f29-a079-c1b3eff448e5',
      name: 'Gustavo Cauã',
      email: 'gustavo2@example.com',
      cpf: '11111111113',
      password: 'senha123',
      role: Role.ADVISOR,
    },
    {
      id: 'd162ec56-ef2c-4b3d-a761-93992aad1b23',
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
  const stateId = '26aae4a9-4bc2-46ac-baf5-57680501b814';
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
  const cityId = 'f341f4a4-7f6e-4196-a06b-672bca3e3daa';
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
  const parliamentaryId = 'edc1333f-50b9-4187-af79-d5ea6dc5e213';
  const parliamentaryExists = await prisma.parliamentary.findUnique({
    where: { userId: 'd162ec56-ef2c-4b3d-a761-93992aad1b23' },
  });
  if (!parliamentaryExists) {
    await prisma.parliamentary.create({
      data: {
        id: parliamentaryId,
        userId: 'd162ec56-ef2c-4b3d-a761-93992aad1b23',
        cityId,
        type: 'SENADOR',
      },
    });
    console.log('Parliamentary criada.');
  }

  // ===========================
  // ADVISOR
  // ===========================
  const advisorId = '6824171a-fef1-45f4-8593-ae47fb5a3bd0';
  const advisorExists = await prisma.advisor.findUnique({
    where: { userId: 'e902e3c1-f4ba-4f29-a079-c1b3eff448e5' },
  });
  if (!advisorExists) {
    await prisma.advisor.create({
      data: {
        id: advisorId,
        userId: 'e902e3c1-f4ba-4f29-a079-c1b3eff448e5',
        parliamentaryId,
        team: 'INTERNO',
      },
    });
    console.log('Advisor criada.');
  }

  // ===========================
  // ADDRESS
  // ===========================
  const addressId = '922ca373-92f4-4080-b86a-59af9a9a2689';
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
  const contactId = 'af762a69-d741-461c-b32e-caf5e2f981f3';
  const contactExists = await prisma.contact.findFirst({ where: { email: 'gustavo.ferreira@example.com' } });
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
        id: '2f13bf85-2da9-4729-be17-6f58526a9977',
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
