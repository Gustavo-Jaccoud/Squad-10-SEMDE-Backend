// src/ai/ai.service.ts
import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Client } from 'pg';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AiService {
  private model;
  private db;

  constructor(private readonly prismaService: PrismaService) {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
    this.model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    this.db = new Client({
      connectionString: process.env.DATABASE_URL,
    });
    this.db.connect();
  }

  async ask(query: string, userId: string) {
    // 0️⃣ Pega o parlamentarId do userId
    const parliamentary = await this.prismaService.parliamentary.findUnique({
      where: { userId },
    });

    // 📌 SCHEMA DESCRITO COMPLETAMENTE (SEM TABELA USER)
    const schemaDescription = `
Você é um assistente especializado em gerar SQL SEGURO para PostgreSQL.

⚠ REGRAS DE SEGURANÇA (OBRIGATÓRIAS):

1. ❌ Você NÃO conhece, NÃO pode acessar e NÃO pode mencionar a tabela "User".
   ➜ Ela não existe para você.

2. ❌ Você NÃO pode gerar:
   - INSERT
   - UPDATE
   - DELETE
   - DROP
   - ALTER
   - UPSERT
   Apenas SELECT é permitido.

3. ❌ Não devolver dados sensíveis (email, telefone, cpf, endereço completo, data de nascimento, latitude, longitude),
   exceto se o usuário pedir explicitamente. Mesmo assim, preferir mascarar.

4. ✔ TODA consulta deve ser limitada ao parlamentar autenticado:
     WHERE parliamentary.id = '${parliamentary?.id}'
     ou via joins equivalentes.

5. ✔ Não retornar dados de outros parlamentares.

6. ✔ A resposta deve ser **somente um bloco SQL**:

\`\`\`sql
...consulta aqui...
\`\`\`

----------------------------------------------------------
SCHEMA COMPLETO DISPONÍVEL (SEM TABELA USER):

STATE
- id (uuid)
- name (text)
- uf (char(2))
- createdAt (timestamp)
- updatedAt (timestamp)

CITY
- id (uuid)
- name (text)
- stateId (uuid)
- createdAt (timestamp)
- updatedAt (timestamp)

PARLIAMENTARY
- id (uuid)
- userId (uuid) (ignorar)
- cityId (uuid)
- type (enum)
- createdAt
- updatedAt

ADVISOR
- id (uuid)
- userId (ignorar)
- parliamentaryId (uuid)
- team (enum)
- createdAt
- updatedAt

ADDRESS
- id
- street
- district
- number
- cityId
- latitude
- longitude
- createdAt
- updatedAt

CONTACT
- id
- advisorId
- name
- email
- phone
- dateOfBirth
- education
- addressId
- createdAt
- updatedAt

CATEGORY
- id
- name
- createdAt
- updatedAt

TASK
- id
- advisorId
- title
- description
- date
- contactId
- status
- priority
- completed
- createdAt
- updatedAt

ACTION
- id
- parliamentaryId
- title
- description
- date
- status
- priority
- categoryId
- addressId
- createdAt
- updatedAt

FINANCIAL_CATEGORY
- id
- name
- createdAt
- updatedAt

FINANCIAL
- id
- parliamentaryId
- financialCategoryId
- description
- type
- value
- date
- createdAt
----------------------------------------------------------
`;

    // 1️⃣ Cria o prompt que gera SQL seguro
    const prompt = `
${schemaDescription}

Pergunta do usuário (parlamentar): "${query}"

Gere **apenas um SELECT seguro**, dentro de:

\`\`\`sql
...
\`\`\`
    `;

    const result = await this.model.generateContent(prompt);
    const text = result.response.text();

    // 2️⃣ Extrai somente o SQL
    const match = text.match(/```sql([\s\S]*?)```/);
    if (!match) return { resposta: 'Não consegui gerar o SQL.', text };

    const sql = match[1].trim();

    try {
      // 3️⃣ Executa a consulta no banco
      const dbResult = await this.db.query(sql);
      const rows = dbResult.rows;

      // 4️⃣ Traduz para linguagem natural
      const interpretPrompt = `
Você é um assistente que interpreta resultados de banco de dados.
Explique em português simples e direto.

Pergunta do parlamentar: "${query}"
Resultado SQL (JSON): ${JSON.stringify(rows, null, 2)}
      `;

      const friendly = await this.model.generateContent(interpretPrompt);
      const resposta = friendly.response.text();

      return {
        sql,
        resposta,
        rows,
      };
    } catch (err) {
      return {
        error: err.message,
        sqlAttempted: sql,
      };
    }
  }
}
