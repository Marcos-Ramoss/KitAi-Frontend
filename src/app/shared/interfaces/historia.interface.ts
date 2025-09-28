/**
 * Interface para representar uma história infantil
 * Baseada no HistoriaDTO do Swagger
 */
export interface HistoriaDTO {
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
  criadaEm: string; // ISO 8601 format
  atualizadaEm: string; // ISO 8601 format
}

/**
 * Interface para lista de histórias com metadados
 * Baseada no ListaHistoriasDTO do Swagger
 */
export interface ListaHistoriasDTO {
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

/**
 * Interface para filtros de busca de histórias
 */
export interface BuscarHistoriasDTO {
  termoBusca?: string;
  faixaEtaria?: string;
  tags?: string[];
  ordenacao?: 'titulo' | 'autor' | 'data_criacao';
  direcao?: 'asc' | 'desc';
  pagina?: number;
  tamanhoPagina?: number;
}

/**
 * Interface para resposta de busca rápida
 */
export interface BuscaRapidaDTO {
  termo: string;
}

/**
 * Interface para opções de select
 */
export interface SelectOption {
  label: string;
  value: string;
}

/**
 * Interface para criação de nova história
 * Baseada nos parâmetros do endpoint POST /api/historias
 */
export interface CriarHistoriaDTO {
  slug: string;
  titulo: string;
  autor: string;
  licao: string;
  faixaEtaria: string;
  descricao: string;
  paginas: string[];
  tags: string[];
  ativa?: boolean;
}
