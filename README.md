# 📚 KidAI História Infantil - Frontend

> Sistema de histórias infantis educativas desenvolvido em Angular com design moderno e responsivo

[![Angular](https://img.shields.io/badge/Angular-18-red?style=flat-square&logo=angular)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![PrimeNG](https://img.shields.io/badge/PrimeNG-18-orange?style=flat-square&logo=primeng)](https://primeng.org/)
[![SCSS](https://img.shields.io/badge/SCSS-1.77-pink?style=flat-square&logo=sass)](https://sass-lang.com/)

## 🎯 Visão Geral

O **KidAI História Infantil Frontend** é uma aplicação Angular moderna que oferece uma interface intuitiva e educativa para crianças explorarem histórias infantis. O sistema permite visualizar, criar e gerenciar histórias com foco na experiência do usuário e acessibilidade.

### ✨ Características Principais

- 🎨 **Design Moderno**: Interface limpa com paleta de cores teal/verde-água
- 📱 **Responsivo**: Adaptável para desktop, tablet e mobile
- 🔍 **Busca Avançada**: Sistema de filtros por faixa etária, tags e termos
- 📖 **Leitor Interativo**: Navegação por páginas com controles intuitivos
- 🖼️ **Upload de Imagens**: Sistema completo de upload com preview
- ♿ **Acessível**: Seguindo padrões WCAG para inclusão
- 🚀 **Performance**: Lazy loading e otimizações de performance

## 🏗️ Arquitetura

### 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── core/                    # Serviços principais e configurações
│   │   ├── repositories/        # Camada de acesso a dados
│   │   ├── services/            # Lógica de negócio
│   │   └── interceptors/        # Interceptadores HTTP
│   ├── features/                # Módulos funcionais
│   │   └── historias/
│   │       ├── components/      # Componentes específicos
│   │       └── pages/           # Páginas principais
│   ├── shared/                  # Componentes e serviços compartilhados
│   │   ├── components/          # Componentes reutilizáveis
│   │   ├── interfaces/          # Interfaces TypeScript
│   │   └── services/            # Serviços utilitários
│   └── assets/                  # Recursos estáticos
├── styles.scss                 # Estilos globais
└── index.html                  # Arquivo principal
```

### 🔧 Padrões Arquiteturais

- **Repository Pattern**: Separação entre lógica de negócio e acesso a dados
- **Standalone Components**: Componentes independentes sem módulos
- **Reactive Forms**: Formulários reativos com validações
- **Service Layer**: Camada de serviços para lógica de negócio
- **Clean Architecture**: Separação clara de responsabilidades

## 🚀 Instalação e Configuração

### 📋 Pré-requisitos

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **Angular CLI**: >= 18.0.0

### 🔧 Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/seu-usuario/kidai-historia-frontend.git
cd kidai-historia-frontend
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure o ambiente:**
```bash
# Copie o arquivo de configuração
cp src/environments/environment.example.ts src/environments/environment.ts

# Edite as configurações conforme necessário
```

4. **Execute o projeto:**
```bash
npm start
# ou
ng serve
```

5. **Acesse a aplicação:**
```
http://localhost:4200
```

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm start              # Inicia servidor de desenvolvimento
npm run dev            # Alias para npm start

# Build
npm run build          # Build para produção
npm run build:dev      # Build para desenvolvimento

# Testes
npm test               # Executa testes unitários
npm run test:watch     # Testes em modo watch
npm run e2e            # Testes end-to-end

# Linting e Formatação
npm run lint           # Executa ESLint
npm run lint:fix       # Corrige problemas de lint automaticamente
npm run format         # Formata código com Prettier

# Análise
npm run analyze        # Analisa bundle size
npm run audit          # Auditoria de segurança
```

## 🎨 Design System

### 🎨 Paleta de Cores

```scss
:root {
  --primary-teal: #20b2aa;        // Verde-água principal
  --primary-teal-light: #48d1cc;  // Verde-água claro
  --primary-teal-dark: #008b8b;   // Verde-água escuro
  --accent-coral: #ff6b6b;        // Coral para ações
  --accent-yellow: #ffd93d;       // Amarelo para destaques
  --accent-pink: #ff8cc8;         // Rosa para elementos especiais
  --neutral-white: #ffffff;       // Branco
  --neutral-light: #f8f9fa;       // Cinza claro
  --neutral-gray: #495057;        // Cinza médio
  --neutral-dark: #212529;        // Cinza escuro
}
```

### 📱 Breakpoints Responsivos

```scss
// Mobile
@media (max-width: 768px) { }

// Tablet
@media (min-width: 769px) and (max-width: 1024px) { }

// Desktop
@media (min-width: 1025px) { }
```

### 🎯 Princípios de UX

- **Simplicidade**: Interface limpa sem distrações
- **Feedback Visual**: Resposta imediata às ações do usuário
- **Navegação Intuitiva**: Ícones grandes e navegação clara
- **Acessibilidade**: Alto contraste e navegação por teclado
- **Consistência**: Padrões visuais uniformes

## 📚 Componentes Principais

### 🏠 Páginas

#### **Home Component**
- Página inicial com histórias em destaque
- Seção de benefícios educativos
- Call-to-action para explorar histórias

#### **Histórias Component**
- Listagem completa de histórias
- Sistema de filtros avançado
- Paginação e busca

#### **História Detalhes Component**
- Visualização completa da história
- Navegação por páginas
- Informações detalhadas (autor, faixa etária, lição moral)

#### **História Criar Component**
- Formulário completo para criação
- Upload de imagem com preview
- Validações em tempo real

### 🧩 Componentes Reutilizáveis

#### **História Lista Component**
```typescript
// Exibe lista de histórias em cards
<app-historia-lista 
  [historias]="historias"
  (filtrosAlterados)="aplicarFiltros($event)">
</app-historia-lista>
```

#### **História Filtros Component**
```typescript
// Sistema de filtros
<app-historia-filtros 
  [tagsDisponiveis]="tags"
  [faixasEtarias]="faixas"
  (filtrosAplicados)="onFiltros($event)">
</app-historia-filtros>
```

#### **História Destaque Component**
```typescript
// Carrossel de histórias em destaque
<app-historia-destaque 
  [historias]="historiasDestaque">
</app-historia-destaque>
```

## 🔌 Integração com Backend

### 🌐 Endpoints Consumidos

```typescript
// Base URL
const API_BASE = 'http://localhost:8090/api';

// Endpoints disponíveis
GET    /api/historias              // Lista todas as histórias
GET    /api/historias/destaque     // Histórias em destaque
GET    /api/historias/buscar       // Busca com filtros
GET    /api/historias/{slug}       // História específica
GET    /api/historias/{slug}/existe // Verifica existência
GET    /api/historias/metadados    // Tags e faixas etárias
GET    /api/historias/busca-rapida // Busca rápida
POST   /api/historias              // Criar nova história
```

### 📄 Interfaces TypeScript

```typescript
interface HistoriaDTO {
  id: string;
  slug: string;
  titulo: string;
  autor: string;
  imagemCapa: string;
  licao: string;
  faixaEtaria: string;
  descricao: string;
  paginas: string[];
  tags: string[];
  ativa: boolean;
  criadaEm: string;
  atualizadaEm: string;
}

interface ListaHistoriasDTO {
  historias: HistoriaDTO[];
  totalHistorias: number;
  tagsDisponiveis: string[];
  faixasEtariasDisponiveis: string[];
  paginaAtual: number;
  tamanhoPagina: number;
  totalPaginas: number;
  temProximaPagina: boolean;
  temPaginaAnterior: boolean;
}
```

## 🔧 Serviços

### 📡 Historia Service
```typescript
@Injectable({ providedIn: 'root' })
export class HistoriaService {
  // Busca histórias com filtros
  buscarComFiltros(filtros: BuscarHistoriasDTO): Observable<HistoriaDTO[]>
  
  // Busca história por slug
  buscarPorSlug(slug: string): Observable<HistoriaDTO>
  
  // Cria nova história
  criarHistoria(dados: CriarHistoriaDTO, arquivo: File): Observable<HistoriaDTO>
}
```

### 🗄️ Historia Repository
```typescript
@Injectable({ providedIn: 'root' })
export class HistoriaRepository {
  // Camada de acesso aos dados
  // Responsável apenas pelas chamadas HTTP
}
```

### 🖼️ Image Placeholder Service
```typescript
@Injectable({ providedIn: 'root' })
export class ImagePlaceholderService {
  // Gerencia fallbacks de imagens
  handleImageError(event: Event): void
  preloadImage(src: string): Promise<string>
}
```

## 🎯 Funcionalidades

### 📖 Visualização de Histórias

- **Lista Responsiva**: Grid adaptável com cards informativos
- **Filtros Avançados**: Por faixa etária, tags e termo de busca
- **Busca Rápida**: Busca instantânea por título, autor ou descrição
- **Paginação**: Navegação eficiente entre resultados

### 📝 Criação de Histórias

- **Formulário Completo**: Todos os campos necessários
- **Upload de Imagem**: Drag & drop com preview
- **Validações**: Validação em tempo real
- **Auto-geração**: Slug automático baseado no título
- **Tags Dinâmicas**: Sistema de tags com chips visuais

### 🎨 Leitor de Histórias

- **Navegação por Páginas**: Controles intuitivos
- **Informações Completas**: Metadados da história
- **Design Imersivo**: Foco na leitura
- **Responsivo**: Adaptado para todos os dispositivos

## 🔒 Segurança

### 🛡️ Validações

- **Frontend**: Validações reativas com Angular Forms
- **Sanitização**: Sanitização de inputs do usuário
- **Tipos Seguros**: TypeScript para type safety
- **CORS**: Configuração adequada para comunicação com backend

### 🔐 Boas Práticas

- **Lazy Loading**: Carregamento sob demanda
- **Error Boundaries**: Tratamento centralizado de erros
- **Memory Leaks**: Prevenção com unsubscribe automático
- **XSS Protection**: Sanitização de conteúdo dinâmico

## 📊 Performance

### ⚡ Otimizações

- **OnPush Strategy**: Change detection otimizada
- **Lazy Loading**: Módulos carregados sob demanda
- **Image Optimization**: Placeholder e lazy loading de imagens
- **Bundle Splitting**: Divisão inteligente do código
- **Tree Shaking**: Remoção de código não utilizado

### 📈 Métricas

```bash
# Análise do bundle
npm run analyze

# Lighthouse audit
npm run lighthouse

# Performance testing
npm run test:performance
```

## 🧪 Testes

### 🔬 Estratégia de Testes

- **Unit Tests**: Testes unitários com Jest
- **Integration Tests**: Testes de integração
- **E2E Tests**: Testes end-to-end com Cypress
- **Visual Regression**: Testes de regressão visual

### 🏃‍♂️ Executando Testes

```bash
# Testes unitários
npm test

# Testes com coverage
npm run test:coverage

# Testes E2E
npm run e2e

# Testes em modo watch
npm run test:watch
```

## 🚀 Deploy

### 📦 Build para Produção

```bash
# Build otimizado
npm run build

# Build com análise
npm run build:analyze

# Verificar build
npm run serve:prod
```

### 🌐 Ambientes

```typescript
// environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://api.kidai.com',
  version: '1.0.0'
};
```

### ☁️ Deploy Automático

```yaml
# .github/workflows/deploy.yml
name: Deploy Frontend
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Deploy
        run: npm run deploy
```

## 🤝 Contribuição

### 📋 Guidelines

1. **Fork** o repositório
2. **Crie** uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. **Commit** suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. **Push** para a branch (`git push origin feature/nova-funcionalidade`)
5. **Abra** um Pull Request

### 📝 Padrões de Código

- **ESLint**: Seguir configuração do projeto
- **Prettier**: Formatação automática
- **Conventional Commits**: Padrão de commits
- **TypeScript**: Tipagem forte obrigatória

### 🔍 Code Review

- **Testes**: Todos os PRs devem incluir testes
- **Documentação**: Atualizar documentação quando necessário
- **Performance**: Considerar impacto na performance
- **Acessibilidade**: Manter padrões de acessibilidade

## 📞 Suporte

### 🐛 Reportar Bugs

1. Verifique se o bug já foi reportado
2. Use o template de issue
3. Inclua steps para reproduzir
4. Adicione screenshots se aplicável

### 💡 Solicitar Features

1. Descreva a funcionalidade desejada
2. Explique o caso de uso
3. Considere alternativas
4. Adicione mockups se possível

### 📧 Contato

- **Email**: contato@kidai.com
- **Issues**: [GitHub Issues](https://github.com/seu-usuario/kidai-historia-frontend/issues)
- **Discussions**: [GitHub Discussions](https://github.com/seu-usuario/kidai-historia-frontend/discussions)

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE.md](LICENSE.md) para detalhes.

## 🙏 Agradecimentos

- **Angular Team** - Framework incrível
- **PrimeNG Team** - Componentes UI de qualidade
- **Comunidade Open Source** - Inspiração e suporte

## 📚 Recursos Adicionais

### 📖 Documentação

- [Angular Documentation](https://angular.io/docs)
- [PrimeNG Documentation](https://primeng.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

### 🎓 Tutoriais

- [Angular Best Practices](https://angular.io/guide/styleguide)
- [RxJS Operators](https://rxjs.dev/guide/operators)
- [SCSS Guidelines](https://sass-guidelin.es/)

### 🛠️ Ferramentas

- [Angular CLI](https://cli.angular.io/)
- [Angular DevTools](https://angular.io/guide/devtools)
- [Augury](https://augury.rangle.io/)

---

<div align="center">
  <p>🎨 <strong>Desenvolvido com ❤️ para educação infantil</strong></p>
  <p>📚 <strong>KidAI História Infantil</strong> - Transformando aprendizado em diversão</p>
</div>

---

## 📊 Status do Projeto

![Build Status](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)
![Coverage](https://img.shields.io/badge/coverage-85%25-green?style=flat-square)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-yellow?style=flat-square)

**Última atualização**: Setembro 2024
