## Requisitos

* Node.js 22 ou superior - Conferir a versão: node -v
* MySQL 8 ou superior - Conferir a versão: mysql --version

## Como rodar o projeto baixado

Duplicar o arquivo ".env.example" e renomear para ".env".<br>
Alterar no arquivo .env as credenciais do banco de dados<br>

Instalar todas as dependencias indicada pelo package.json.
npm install

Compilar o arquivo TypeScript. Executar o arquivo gerado.
npm run start:wacth


Compilar o arquivo TypeScript. Executar o arquivo gerado.


Executar as seeds para cadastrar registro de teste nas tabelas no banco de dados.



## Sequencia para criar o projeto
Criar arquivo package

npm init

Instalar o Express paara gerenciar as requisições, rotas e URLS, entre outras

npm i express

Instala os pacotes para suporte as Typescript
npm i --save-dev @types/express
npm i --save-dev @types/node

Intalar o compilador do projeto com TypeScript e reinicar o projeto quando o arquivo é modificado
npm i --save-dev ts-node

Gerar o arquivo de configuração para o Typescript.
npxtsc --init

Compilar o arquivo  TypeScript    58
npx tsc

Executar o arquivo gerado com o Node.js
node dist/index.js

Instalar a dependencia para rodar processos simulltaneo.
npm i --save-dev concurrently

compilar o arquivo TypeScript. Executar o arquivo gerado.
npm run start:watch

Criar banco de dados myqsl
CREATE DATABASE nodeapi(nome do banco) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

Instalar a dependencia para conectar o Node.js(TS) com BD.  83
npm i typeorm --save

Biblioteca ultilizada no TypeScript para adicionar metadados(informações adicionais) a classes.np

npm i reflect-metadata --save

Instalar o drive da banco de dados mysql.
npm i mysql2 --save

//Manipular variaveis de ambiente
npm i dotenv --save

//Instalar os tipo de variaveis para o Typescrip       106
npm i --save-dev @types/dotenv 

//Criar Migração que sera usada para criar a tabela no banco de dados
npx typeorm migration:create src/migration/CreateSituationsTable
npx typeorm migration:create src/migration/CreateUsersTable
npx typeorm migration:create src/migration/AddSlugToProducts
npx typeorm migration:create src/migration/AddPasswordToUsers
npx typeorm migration:create src/migration/AddRecoverPasswordToUsers


Executar as seeds para cadastrar registro de teste nas tabelas no banco de dados.
node dist/run-seeds.js

Executar as migrations para criar as tabelas no BD
npx typeorm migration:run -d dist/data-source.js

Validar formulario.
npm i yup

Permitir requisição externa.
npm i cors
npm install --save-dev @types/cors

pm install --save-dev @types/cors
md

Converter o slug automaticamente antes de salvar no banco de dados.
npm install slugify

Instalar o módulo para criptografar a senha.
npm install --save bcryptjs

Instalar os tipos do bcryptjs.
npm install --save-dev @types/bcryptjs

Instalar a dependencia JWT para manipular token de autenticação.
npm install jsonwebtoken

Instalar os tipos do jsonwebtoken.
npm i --save-dev @types/jsonwebtoken

Instalar o módulo para enviar e-mail.
npm install nodemailer

Instalar os tipos do nodemailer.
npm install --save-dev @types/nodemailer


