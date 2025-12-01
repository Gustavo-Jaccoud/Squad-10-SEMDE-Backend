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

SCHEMA DO BANCO DE DADOS (POSTGRES + PRISMA)

Tabelas, campos e relações importantes:

state
- id (uuid)
- name (text)
- uf (char(2))
- createdAt, updatedAt

city
- id (uuid)
- name (text)
- stateId (uuid) → referência para STATE.id
- createdAt, updatedAt

parliamentary
- id (uuid)
- cityId (uuid) → referência para CITY.id
- type (enum ParliamentaryType)
- createdAt, updatedAt
OBS: ignorar o campo userId

advisor
- id (uuid)
- parliamentaryId (uuid) → referência para PARLIAMENTARY.id
- team (enum Team)
- createdAt, updatedAt
OBS: ignorar o campo userId

address
- id
- street, district, number
- cityId → referência para CITY.id
- latitude, longitude
- createdAt, updatedAt

contact
- id
- advisorId → referência para ADVISOR.id
- name, email, phone
- dateOfBirth
- education (enum EducationLevel)
- addressId → referência para ADDRESS.id
- createdAt, updatedAt

category
- id
- name (único)
- createdAt, updatedAt

task
- id
- advisorId → referência para ADVISOR.id
- title, description
- date
- contactId (opcional)
- status (enum Status)
- priority (enum Priority)
- completed (boolean)
- createdAt, updatedAt
- categories (relação NxN com CATEGORY)

action
- id
- parliamentaryId → PARLIAMENTARY.id
- categoryId → CATEGORY.id
- addressId → ADDRESS.id
- title, description
- date
- status (enum Status)
- priority (enum Priority)
- createdAt, updatedAt

financial_category
- id
- name (único)
- createdAt, updatedAt

financial
- id
- parliamentaryId → PARLIAMENTARY.id
- financialCategoryId → FINANCIAL_CATEGORY.id
- description
- type (enum FinancialType)
- value (float)
- date
- createdAt

=====================================================
ENUMS (descrição clara dos valores permitidos)

Role
- ADMIN
- ADVISOR
- PARLIAMENTARY

ParliamentaryType
- VEREADOR
- DEPUTADO_ESTADUAL
- DEPUTADO_FEDERAL
- SENADOR

Team
- EXTERNO
- INTERNO

EducationLevel
- FUNDAMENTAL_INCOMPLETO
- FUNDAMENTAL_COMPLETO
- MEDIO_INCOMPLETO
- MEDIO_COMPLETO
- SUPERIOR_INCOMPLETO
- SUPERIOR_COMPLETO
- POS_GRADUACAO
- MESTRADO
- DOUTORADO

Status
- PENDENTE
- EM_ANDAMENTO
- CONCLUIDO
- CANCELADO

Priority
- BAIXA
- MEDIA
- ALTA
- URGENTE

FinancialType
- ENTRADA
- SAIDA

----------------------------------------------------------
`;

    // 1️⃣ Cria o prompt que gera SQL seguro
    const prompt = `
${schemaDescription}

Pergunta do usuário (parlamentar): "${query}"

IMPORTANTE – FORMATAÇÃO DE SQL:
- Gere **apenas um SELECT seguro**.
- NÃO coloque aspas em nomes de tabelas **em nenhuma circunstância**.
- Quando for se referir a uma coluna específica, coloque **somente o nome da coluna** entre aspas duplas — por exemplo: advisor."team".
- Nunca coloque o nome da tabela em aspas. Apenas a coluna pode receber aspas.
- Não use aspas simples, backticks ou outros tipos de escape para tabelas.
- Preserve exatamente esta regra em todo SQL gerado.

Retorne o SQL somente dentro do bloco:

\`\`\`sql
...
\`\`\`
`;


    const result = await this.model.generateContent(prompt);
    const text = result.response.text();

    // 2️⃣ Extrai somente o SQL
    const match = text.match(/```sql([\s\S]*?)```/);
    console.debug('Generated SQL:', match ? match[1].trim() : 'No SQL found');
    if (!match) return { resposta: 'Não consegui gerar o SQL.', text };

    const sql = match[1].trim();

    try {
      // 3️⃣ Executa a consulta no banco
      const dbResult = await this.db.query(sql);
      const rows = dbResult.rows;
      console.debug('Database rows:', rows);

      // 4️⃣ Traduz para linguagem natural
const interpretPrompt = `
Você é um assistente que interpreta resultados de banco de dados.

Explique sempre em português simples, direto e fácil de entender.
Se quiser usar marcações de texto, utilize apenas as básicas do HTML (
<b> - Negrito, 
<i> - itálico, 
<u> - sublinhando, 
<br> - quebra de linha, 
<ul> - lista não ordenada,
<ol> - lista ordenada,
<li> - item da lista).

Pergunta do parlamentar: "${query}"

Resultado SQL (JSON):
${JSON.stringify(rows, null, 2)}
`;

      const friendly = await this.model.generateContent(interpretPrompt);
      const resposta = friendly.response.text();

      return {
        sql,
        resposta,
        rows,
      };
    } catch (err) {
      console.debug('SQL Execution Error:', err);
      return {
        
        error: err.message,
        sqlAttempted: sql,
      };
    }
  }
}
