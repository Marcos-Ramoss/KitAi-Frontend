# 🅰️ KidAI História Infantil - Frontend Angular

> Frontend Angular para o sistema de histórias infantis educativas

## 📋 Pré-requisitos

- Node.js 18+ 
- npm 9+
- Angular CLI 20+

## 🚀 Instalação e Execução

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar em modo de desenvolvimento
```bash
npm start
# ou
ng serve
```

O aplicativo estará disponível em `http://localhost:4200`

### 3. Build para produção
```bash
npm run build
# ou
ng build --configuration production
```

## 🏗️ Arquitetura do Projeto

### Estrutura de Pastas
```
src/
├── app/
│   ├── core/                    # Serviços e funcionalidades centrais
│   │   ├── services/           # Serviços de negócio
│   │   ├── repositories/       # Repositories para acesso a dados
│   │   └── interceptors/       # Interceptors HTTP
│   ├── shared/                 # Componentes e interfaces compartilhadas
│   │   ├── interfaces/         # Interfaces TypeScript
│   │   └── components/         # Componentes reutilizáveis
│   ├── features/               # Módulos de funcionalidades
│   │   └── historias/          # Módulo de histórias
│   │       ├── components/     # Componentes específicos
│   │       └── pages/          # Páginas/containers
│   └── assets/                 # Recursos estáticos
```

### Padrões Implementados

#### 🔄 Repository Pattern
- **Repository**: Acesso direto aos dados via HTTP
- **Service**: Lógica de negócio e validações
- **Component**: Apresentação e interação com usuário

#### 📁 Separação de Responsabilidades
- **`.ts`**: Lógica do componente
- **`.html`**: Template/estrutura
- **`.scss`**: Estilos específicos

#### 🎯 Princípios SOLID
- **Single Responsibility**: Cada classe tem uma única responsabilidade
- **Open/Closed**: Extensível sem modificação
- **Liskov Substitution**: Substituição de implementações
- **Interface Segregation**: Interfaces específicas
- **Dependency Inversion**: Dependência de abstrações

## 🔗 Integração com Backend

### Base URL
```typescript
const BASE_URL = 'http://localhost:8090/api';
```

### Endpoints Consumidos
- `GET /historias` - Lista todas as histórias
- `GET /historias/destaque` - Histórias em destaque
- `GET /historias/buscar` - Busca com filtros
- `GET /historias/{slug}` - História específica
- `GET /historias/{slug}/existe` - Verificar existência
- `GET /historias/metadados` - Tags e faixas etárias
- `GET /historias/busca-rapida` - Busca rápida

## 🎨 Componentes Principais

### 🏠 HomePage
- Exibe histórias em destaque
- Hero section com apresentação
- Seção de benefícios

### 📚 HistoriasPage
- Lista de histórias com filtros
- Paginação e ordenação
- Busca por termo, faixa etária e tags

### 📖 HistoriaDetalhesPage
- Visualização completa da história
- Navegação entre páginas
- Informações detalhadas

### 🔍 Componentes de Filtro
- Busca por texto
- Filtro por faixa etária
- Seleção múltipla de tags
- Ordenação customizável

## 🎨 Design System

### Biblioteca UI
- **PrimeNG**: Componentes ricos e acessíveis
- **PrimeIcons**: Ícones consistentes
- **Tailwind CSS**: Utilitários de estilo

### Tema
- **Aura Theme**: Tema moderno do PrimeNG
- **Dark Mode**: Suporte automático
- **Responsive**: Mobile-first design

## 🔧 Configurações

### Interceptors HTTP
- **CORS**: Headers automáticos
- **Error**: Tratamento centralizado de erros

### Roteamento
- **Lazy Loading**: Carregamento sob demanda
- **Guards**: Proteção de rotas (futuro)

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

### Componentes Adaptativos
- Grid responsivo
- Navegação adaptável
- Cards flexíveis
- Carrossel responsivo

## 🧪 Testes (Futuro)

### Estrutura de Testes
```bash
# Testes unitários
ng test

# Testes e2e
ng e2e

# Coverage
ng test --code-coverage
```

## 🚀 Deploy

### Vercel (Configurado)
```bash
# Build automático via vercel.json
npm run build
```

### Outras Plataformas
```bash
# Build para produção
ng build --configuration production

# Servir arquivos da pasta dist/
```

## 📊 Performance

### Otimizações Implementadas
- **Lazy Loading**: Módulos carregados sob demanda
- **OnPush**: Change detection otimizada
- **TrackBy**: Listas otimizadas
- **Standalone Components**: Bundle menor

### Métricas Alvo
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔒 Segurança

### Implementações
- **Sanitização**: XSS protection automática
- **HTTPS**: Forçado em produção
- **CSP**: Content Security Policy (futuro)

## 🐛 Debugging

### Ferramentas
```bash
# Modo debug
ng serve --configuration development

# Análise de bundle
ng build --stats-json
npx webpack-bundle-analyzer dist/stats.json
```

### Logs
- Console logs em desenvolvimento
- Error tracking em produção (futuro)

## 📚 Documentação Adicional

- [Documentação do PrimeNG](https://primeng.org/)
- [Angular Style Guide](https://angular.io/guide/styleguide)
- [Documentação da API Backend](./docs/documentacao-swagger.json)

## 🤝 Contribuição

### Padrões de Código
- **ESLint**: Linting automático
- **Prettier**: Formatação consistente
- **Conventional Commits**: Padrão de commits

### Workflow
1. Fork do repositório
2. Branch feature/bugfix
3. Desenvolvimento com testes
4. Pull Request com descrição detalhada

---

<div align="center">
  <p>🅰️ <strong>Frontend Angular</strong> - KidAI História Infantil</p>
  <p>Desenvolvido seguindo as melhores práticas e padrões modernos</p>
</div>
