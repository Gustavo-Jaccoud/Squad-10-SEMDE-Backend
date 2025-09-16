# Mandatuum - Backend

Este é o repositório do backend do projeto **Mandatuum**, desenvolvido pelo Squad 10 da SEMDE.

## 🚀 Como rodar o backend localmente

### 1. Clone o repositório
```bash
git clone https://github.com/Gustavo-Jaccoud/Squad-10-SEMDE-Backend.git  
cd Squad-10-SEMDE-Backend
```
### 2. Configure as variáveis de ambiente

- Copie o arquivo `.env.example`:
```bash
cp .env.example .env
```
- Edite o novo arquivo `.env` com as configurações corretas para sua máquina.  
  > Caso vá rodar o banco **localmente**, defina as credenciais corretas da sua instância na **string de conexão** do banco.

### 3. Subindo o banco de dados com Docker (opcional)
```bash
docker compose up -d
```
### 4. Instale as dependências do projeto

Você pode usar **Yarn** ou **NPM**:
```bash
# Com Yarn  
yarn

# Ou com NPM  
npm install
```
### 5. Rode as migrations e gere o client do Prisma

#### Aplicando as migrations 
```bash
# Com Yarn 
yarn prisma migrate dev  

# Com Yarn 
npx prisma migrate dev
```
#### Gerando o client do Prisma 
```bash
# Com Yarn
yarn prisma generate  

# Ou com NPM  
npx prisma generate
```
### 6. Popule o banco com os dados iniciais (seeds)
```bash
# Com Yarn
yarn prisma db seed

# Ou com NPM
npx prisma db seed
```
### 7. Inicie o servidor em modo de desenvolvimento
```bash
# Com Yarn
yarn start:dev  

# Ou com NPM  
npx nest start --watch
```
## ✅ Pronto!

Agora o backend do Mandatuum deve estar rodando em modo de desenvolvimento 🚀
