import { Injectable } from '@angular/core';
import { Observable, map, catchError, throwError } from 'rxjs';
import { HistoriaDTO, ListaHistoriasDTO, BuscarHistoriasDTO, CriarHistoriaDTO } from '../../shared/interfaces/historia.interface';
import { HistoriaRepository } from '../repositories/historia.repository';

/**
 * Serviço para gerenciar operações relacionadas às histórias infantis
 * Contém a lógica de negócio e utiliza o repository para acesso aos dados
 */
@Injectable({
  providedIn: 'root'
})
export class HistoriaService {

  constructor(private historiaRepository: HistoriaRepository) {}

  /**
   * Busca todas as histórias ativas
   */
  buscarTodasHistorias(): Observable<ListaHistoriasDTO> {
    return this.historiaRepository.buscarTodasHistorias()
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Busca as histórias em destaque
   * Aplica lógica de negócio se necessário
   */
  buscarHistoriasDestaque(): Observable<HistoriaDTO[]> {
    return this.historiaRepository.buscarHistoriasDestaque()
      .pipe(
        map(historias => this.filtrarHistoriasAtivas(historias)),
        catchError(this.handleError)
      );
  }

  /**
   * Busca histórias aplicando filtros
   * Valida filtros antes de enviar para o repository
   */
  buscarComFiltros(filtros: BuscarHistoriasDTO): Observable<HistoriaDTO[]> {
    const filtrosValidados = this.validarFiltros(filtros);
    
    return this.historiaRepository.buscarComFiltros(filtrosValidados)
      .pipe(
        map(historias => this.filtrarHistoriasAtivas(historias)),
        catchError(this.handleError)
      );
  }

  /**
   * Busca uma história específica pelo slug
   * Valida o slug antes da busca
   */
  buscarPorSlug(slug: string): Observable<HistoriaDTO> {
    if (!this.validarSlug(slug)) {
      return throwError(() => 'Slug inválido');
    }

    return this.historiaRepository.buscarPorSlug(slug)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Verifica se existe uma história com o slug especificado
   */
  verificarExistencia(slug: string): Observable<boolean> {
    if (!this.validarSlug(slug)) {
      return throwError(() => 'Slug inválido');
    }

    return this.historiaRepository.verificarExistencia(slug)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Busca metadados para filtros
   */
  buscarMetadados(): Observable<ListaHistoriasDTO> {
    return this.historiaRepository.buscarMetadados()
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Realiza busca rápida por termo
   * Valida o termo antes da busca
   */
  buscaRapida(termo: string): Observable<HistoriaDTO[]> {
    if (!this.validarTermoBusca(termo)) {
      return throwError(() => 'Termo de busca inválido');
    }

    return this.historiaRepository.buscaRapida(termo)
      .pipe(
        map(historias => this.filtrarHistoriasAtivas(historias)),
        catchError(this.handleError)
      );
  }

  /**
   * Filtra apenas histórias ativas
   */
  private filtrarHistoriasAtivas(historias: HistoriaDTO[]): HistoriaDTO[] {
    return historias.filter(historia => historia.ativa);
  }

  /**
   * Valida filtros de busca
   */
  private validarFiltros(filtros: BuscarHistoriasDTO): BuscarHistoriasDTO {
    return {
      ...filtros,
      termoBusca: filtros.termoBusca?.trim(),
      tags: filtros.tags?.filter(tag => tag.trim().length > 0)
    };
  }

  /**
   * Valida slug
   */
  private validarSlug(slug: string): boolean {
    return !!(slug && slug.trim().length > 0 && slug.length <= 191);
  }

  /**
   * Valida termo de busca
   */
  private validarTermoBusca(termo: string): boolean {
    return !!(termo && termo.trim().length >= 2);
  }

  /**
   * Cria uma nova história com upload de imagem
   * Valida os dados antes de enviar
   */
  criarHistoria(dadosHistoria: CriarHistoriaDTO, arquivo: File): Observable<HistoriaDTO> {
    // Validações básicas
    if (!this.validarDadosHistoria(dadosHistoria)) {
      return throwError(() => 'Dados da história inválidos');
    }

    if (!this.validarArquivo(arquivo)) {
      return throwError(() => 'Arquivo de imagem inválido');
    }

    return this.historiaRepository.criarHistoria(dadosHistoria, arquivo)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Valida os dados da história
   */
  private validarDadosHistoria(dados: CriarHistoriaDTO): boolean {
    return !!(
      dados &&
      dados.slug && dados.slug.trim().length > 0 &&
      dados.titulo && dados.titulo.trim().length > 0 &&
      dados.autor && dados.autor.trim().length > 0 &&
      dados.licao && dados.licao.trim().length > 0 &&
      dados.faixaEtaria && dados.faixaEtaria.trim().length > 0 &&
      dados.descricao && dados.descricao.trim().length > 0 &&
      dados.paginas && Array.isArray(dados.paginas) && dados.paginas.length > 0 &&
      dados.tags && Array.isArray(dados.tags) && dados.tags.length > 0
    );
  }

  /**
   * Valida o arquivo de imagem
   */
  private validarArquivo(arquivo: File): boolean {
    if (!arquivo) return false;

    // Verifica o tipo de arquivo
    const tiposPermitidos = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!tiposPermitidos.includes(arquivo.type)) {
      return false;
    }

    // Verifica o tamanho (máximo 5MB)
    const tamanhoMaximo = 5 * 1024 * 1024; // 5MB em bytes
    if (arquivo.size > tamanhoMaximo) {
      return false;
    }

    return true;
  }

  /**
   * Tratamento centralizado de erros
   */
  private handleError = (error: any): Observable<never> => {
    console.error('Erro no serviço de histórias:', error);
    return throwError(() => error);
  }
}
