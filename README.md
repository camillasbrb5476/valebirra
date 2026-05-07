# ValeVirra - Sistema de Adiantamento de Salário para Funcionários

Sistema completo para gerenciamento de solicitações de vales/adiantamentos de salário com aprovação automática e manual baseada em regras.

## 🎯 Características

### Para Funcionários
- ✅ Visualizar saldo disponível para solicitar vale
- ✅ Solicitar adiantamento até 70% do salário
- ✅ Histórico completo de solicitações com status
- ✅ Relatório individual de vales

### Para Administrador
- ✅ Painel administrativo protegido por autenticação
- ✅ Listagem de todas as solicitações com status
- ✅ Aprovação/recusa de solicitações pendentes
- ✅ Gestão de cadastro de funcionários

## 📋 Regras de Aprovação

| Período | Limite | Ação |
|---------|--------|------|
| Até dia 10 | 35% | ✅ Aprovado automaticamente |
| Até dia 10 | 35% - 70% | ⏳ Vai para análise |
| Dia 10 - 20 | 35% restantes | ✅ Liberado automaticamente |
| Mês completo | Máx. 70% | 💰 Limite mensal |

## 🎨 Design

- **Cores**: Amarelo (#FFD700), Preto (#000000), Branco (#FFFFFF)
- **Responsivo**: Mobile-first
- **Interface**: Intuitiva e clara

## 🛠 Stack Tecnológico

### Backend
- Node.js + Express
- MongoDB
- JWT para autenticação
- Bcrypt para senhas

### Frontend
- React 18+
- Vite
- Tailwind CSS
- Axios para requisições

## 📦 Instalação

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🔐 Autenticação

Sistema de autenticação próprio com email e senha (sem OAuth).

- Administrador acessa com credenciais de admin
- Funcionários acessam com ID/número de matrícula

## 📄 Licença

MIT
