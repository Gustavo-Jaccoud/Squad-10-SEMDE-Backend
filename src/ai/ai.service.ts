// src/ai/ai.service.ts
import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Client } from 'pg';

@Injectable()
export class AiService {
  private model;
  private db;

  constructor() {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
    this.model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' }); // usa modelo estável

    this.db = new Client({
      connectionString: process.env.DATABASE_URL,
    });
    this.db.connect();
  }

  async ask(query: string) {
    const schemaDescription = `
  Tabela: user
  Colunas: id (uuid), name (text), email (text), cpf (char(11)), role (text), createdAt (timestamp), updatedAt (timestamp)
  Observação: a coluna 'password' existe no banco, mas NÃO deve ser acessada, exibida nem enviada à IA.
`;


    // 1️⃣ Gera o SQL com base na pergunta
    const prompt = `
      Você é um assistente que gera SQL com base no schema abaixo.
      ${schemaDescription}

      Pergunta do usuário: "${query}"
      Gere apenas o SQL necessário dentro de blocos \`\`\`sql ... \`\`\`.
    `;

    const result = await this.model.generateContent(prompt);
    const text = result.response.text();

    // 2️⃣ Extrai o SQL gerado
    const match = text.match(/```sql([\s\S]*?)```/);
    if (!match) return { resposta: 'Não consegui gerar o SQL.', text };

    const sql = match[1].trim();

    try {
      // 3️⃣ Executa a consulta no banco
      const dbResult = await this.db.query(sql);
      const rows = dbResult.rows;

      // 4️⃣ Pede pro modelo transformar o resultado em linguagem natural
      const interpretPrompt = `
        Você é um assistente que interpreta resultados de banco de dados.
        Responda em português de forma simples e direta.

        Pergunta original do usuário: "${query}"
        Resultado retornado do banco (JSON): ${JSON.stringify(rows, null, 2)}
      `;

      const friendly = await this.model.generateContent(interpretPrompt);
      const resposta = friendly.response.text();

      // 5️⃣ Retorna tudo: SQL, dados crus e resposta final
      return {
        resposta,
      };
    } catch (err) {
      return {
        error: err.message,
      };
    }
  }
}
