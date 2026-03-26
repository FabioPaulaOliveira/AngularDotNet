# AngularDotNet

# 🚀 Roteiro de Execução: ACT-PRODUTOS

Este guia contém as instruções necessárias para rodar o projeto **ACT-PRODUTOS** (CRUD de Produtos Full Stack) localmente.

---

## 🛠️ Pré-requisitos

Antes de começar, certifique-se de ter instalado:
1.  **[.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)**
2.  **[Node.js](https://nodejs.org/)** (v18 ou superior recomendado)
3.  **Angular CLI** (opcional, pode usar `npx`)

---

## 📂 Estrutura do Projeto
-   `/BACKEND`: API REST desenvolvida em .NET 8.
-   `/FRONTEND`: Interface SPA desenvolvida em Angular 20+.

---

## 🏃 Como Rodar a Aplicação

Siga os passos abaixo na ordem indicada:

### 1. Iniciar o Backend
Abra um terminal na raiz do projeto e execute:
```bash
cd BACKEND
dotnet run --urls http://localhost:5118
```
> **Nota:** O banco de dados é **em memória** (In-Memory). Os dados serão resetados se o servidor for reiniciado.

### 2. Iniciar o Frontend
Abra um **segundo terminal** na raiz do projeto e execute:
```bash
cd FRONTEND
npm install  # Apenas na primeira vez
npm start
```
O frontend estará disponível em: **`http://localhost:4200`**

---

## 🕹️ Como Testar
1.  Acesse `http://localhost:4200` no seu navegador.
2.  Clique em **"Novo Produto"** (Ícone `+`) para cadastrar um item.
3.  Preencha os campos (Nome, Categoria, Preço e Descrição) e clique em **"Salvar"**.
4.  Na listagem, você poderá **Editar** (Ícone de lápis) ou **Excluir** (Ícone de lixeira) os produtos criados.

---

## 💡 Informações Técnicas
-   **Backend:** ASP.NET Core Web API, Entity Framework Core (In-Memory).
-   **Frontend:** Angular, Angular Material, Font Awesome 6, Signals.
-   **CORS:** O backend já está configurado para aceitar requisições de `http://localhost:4200`.

---
