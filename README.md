# Next.js CRUD

**Projeto CRUD com Next.js (Server e Client Components)**

Aplicação simples para realizar operações de **Create, Read, Update e Delete** (CRUD), desenvolvida com **Next.js 16** utilizando a arquitetura **App Router**.  
  - O projeto demonstra o uso de **Server Components** (para renderização no servidor) e **Client Components** (para interatividade), com TypeScript.
  - Os dados são persistidos no **Google Cloud Firestore** (Firebase), permitindo armazenamento real em nuvem, sincronização em tempo real e escalabilidade.

## Tecnologias Utilizadas

- **Framework**: Next.js
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Banco de Dados**: Google Cloud Firestore (Firebase)
- **SDK Firebase**: @firebase/firestore e firebase/app

## Pré-requisitos

- Node.js (versão 18 ou superior recomendada)

## Instalação e Execução

```bash
# Clone o repositório (se necessário)
git clone https://github.com/luizgcardoso/next-crud.git
cd next-crud

# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev
```

- A aplicação roda em http://localhost:3000.
- Edite o arquivo src/app/page.tsx para modificar a página inicial.

  
## Funcionalidades

- Listar itens cadastrados
- Adicionar novo cadastro via formulário
- Editar cadastro existente
- Excluir cadastro
- Dados persistidos em tempo real no Cloud Firestore (Uso de Server Actions para interagir com o Firestore)
- Uso combinado de Server Components (renderização eficiente) e Client Components (interatividade com useState, useEffect, etc.)

## Capturas de Tela

### Exemplo (Tela) - Tabela sem itens cadastrados
<img width="1267" height="375" alt="home" src="https://github.com/user-attachments/assets/b6087ab4-4092-4bad-b2d5-64d5daebc456" />

### Exemplo (Tela) - Formulário para inclusão de novo cadastro
<img width="1291" height="496" alt="novo-cadastro" src="https://github.com/user-attachments/assets/2e1b22f9-e27d-43f7-99f8-ad809b7b29aa" />

### Exemplo (Tela) - Tabela exibindo itens cadastrados
<img width="1278" height="503" alt="lista-cadastrados" src="https://github.com/user-attachments/assets/645245b4-c285-4fa3-8806-bfcc3eb344fb" />

### Exemplo (Tela) - Formulário para alteração de cadastro selecionado
<img width="1281" height="611" alt="alterar-cadastrado" src="https://github.com/user-attachments/assets/5e90f9d2-41a1-4e2b-a4a3-60b137a7c414" />


## 
### Contribuições
Contribuições são bem-vindas!
  - Abra uma issue para reportar bugs ou sugerir melhorias.
  - Envie um pull request com suas alterações.

### Autor: luizgcardoso
Projeto criado para fins educacionais de CRUD fullstack com NEXT.JS com persistencia em banco de dados.
