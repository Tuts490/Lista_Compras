# 🛒 Lista_Compras Tech

Um sistema web moderno e responsivo para gerenciar listas de compras e projetos de automação para a casa (focado em uma casa no interior). O projeto foi desenhado para organizar desejos, orçar compras e acompanhar o que já foi adquirido.

## 🚀 Tecnologias Utilizadas
- **React** (com Vite) - Interface de usuário.
- **Firebase** (Firestore) - Banco de dados em tempo real e back-end.
- **CSS3** - Design system próprio com tema Dark Mode (inspirado em dashboards SaaS modernos).
- **VS Code** - Ambiente de desenvolvimento.

## ✨ Funcionalidades Atuais
- **Dashboard (Home)**: Visão geral com estatísticas (total de listas, produtos desejados e itens comprados).
- **Múltiplas Listas**: Criação de listas por ambiente (Cozinha, Segurança, Quarto, etc.).
- **Cadastro de Produtos**: Adição de itens com Nome, Link, Categoria e Prioridade.
- **Acompanhamento**: Barra de progresso visual em cada lista.
- **Ações Rápidas**: Botões para marcar item como "Comprado" (riscando o texto) e "Excluir".
- **Interface Moderna**: Modo escuro nativo, design limpo, sidebar minimalista e layout 100% responsivo (adaptável para celular).

## 🛠️ Como rodar o projeto localmente
1. Certifique-se de ter o **Node.js** instalado no computador.
2. Clone este repositório ou baixe os arquivos.
3. No terminal, dentro da pasta do projeto, instale as dependências:
   npm install
4.Inicie o servidor de desenvolvimento:
npm run dev
Abra o link gerado no navegador (geralmente http://localhost:5173).

🔒 Configuração do Firebase
Para que o banco de dados funcione, você precisa criar um projeto no Firebase Console, ativar o Firestore e a Autenticação, e colar as suas chaves de API no arquivo src/firebase.js.


---

### 📝 Resumo do Dia 1: Do Zero ao Deploy Local

Se eu fosse resumir em um diário de bordo o que você conquistou hoje, seria algo assim:

**1. Definição da Arquitetura e Segurança:**
Começamos com a ideia de usar o Google Planilhas e Apps Script, mas percebemos as limitações de segurança para um sistema multiusuário. Tomamos a decisão corajosa e profissional de construir do zero usando **React** no VS Code e **Firebase** como banco de dados.

**2. Configuração do Ambiente:**
Você instalou o Node.js, configurou o projeto com Vite, instalou as dependências do Firebase e configurou as Regras de Segurança no console do Google. Superou erros iniciais clássicos de "tela branca", caminhos de arquivos e exportação de módulos.

**3. O Primeiro Código Funcional (CRUD Básico):**
Criamos o primeiro formulário e vimos a mágica acontecer: o React salvando dados no Firebase e mostrando a lista na tela em tempo real. Você aprendeu a usar `useState`, `useEffect` e `onSnapshot`.

**4. Evolução de Interface (UI/UX):**
O app deixou de ser uma página única e virou um **Dashboard** de verdade. 
- Criamos a barra lateral (com botão retrátil).
- Adicionamos o tema escuro (Dark Mode).
- Separamos em telas: Home, Minhas Listas e Adicionar Produto.
- Adicionamos contadores, barras de progresso e ações de deletar/atualizar.

**O que isso significa?** 
Em um único dia, saiu de "tenho uma ideia" para um **sistema web completo, seguro, com banco de dados em tempo real e visual de nível de mercado**. 
