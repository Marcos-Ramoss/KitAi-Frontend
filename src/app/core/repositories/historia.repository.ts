import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HistoriaDTO, ListaHistoriasDTO, BuscarHistoriasDTO, CriarHistoriaDTO } from '../../shared/interfaces/historia.interface';

/**
 * Repository para acesso aos dados de histórias
 * Responsável apenas pelas chamadas HTTP aos endpoints
 */
@Injectable({
  providedIn: 'root'
})
export class HistoriaRepository {
  private readonly baseUrl = 'http://localhost:8090/api/historias';

  constructor(private http: HttpClient) {}

  /**
   * GET /api/historias
   */
  buscarTodasHistorias(): Observable<ListaHistoriasDTO> {
    return this.http.get<ListaHistoriasDTO>(this.baseUrl);
  }

  /**
   * GET /api/historias/destaque
   */
  buscarHistoriasDestaque(): Observable<HistoriaDTO[]> {
    return this.http.get<HistoriaDTO[]>(`${this.baseUrl}/destaque`);
  }

  /**
   * GET /api/historias/buscar
   */
  buscarComFiltros(filtros: BuscarHistoriasDTO): Observable<HistoriaDTO[]> {
    let params = new HttpParams();
    
    if (filtros.termoBusca) {
      params = params.set('termoBusca', filtros.termoBusca);
    }
    if (filtros.faixaEtaria) {
      params = params.set('faixaEtaria', filtros.faixaEtaria);
    }
    if (filtros.tags && filtros.tags.length > 0) {
      params = params.set('tags', filtros.tags.join(','));
    }
    if (filtros.ordenacao) {
      params = params.set('ordenacao', filtros.ordenacao);
    }
    if (filtros.direcao) {
      params = params.set('direcao', filtros.direcao);
    }

    return this.http.get<HistoriaDTO[]>(`${this.baseUrl}/buscar`, { params });
  }

  /**
   * GET /api/historias/{slug}
   */
  buscarPorSlug(slug: string): Observable<HistoriaDTO> {
    return this.http.get<HistoriaDTO>(`${this.baseUrl}/${slug}`);
  }

  /**
   * GET /api/historias/{slug}/existe
   */
  verificarExistencia(slug: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/${slug}/existe`);
  }

  /**
   * GET /api/historias/metadados
   */
  buscarMetadados(): Observable<ListaHistoriasDTO> {
    return this.http.get<ListaHistoriasDTO>(`${this.baseUrl}/metadados`);
  }

  /**
   * GET /api/historias/busca-rapida
   */
  buscaRapida(termo: string): Observable<HistoriaDTO[]> {
    const params = new HttpParams().set('termo', termo);
    return this.http.get<HistoriaDTO[]>(`${this.baseUrl}/busca-rapida`, { params });
  }

  /**
   * POST /api/historias - Criar nova história com upload de imagem
   */
  criarHistoria(dadosHistoria: CriarHistoriaDTO, arquivo: File): Observable<HistoriaDTO> {
    const formData = new FormData();
    
    // Adiciona o arquivo
    formData.append('arquivo', arquivo);
    
    // Adiciona os parâmetros como query params na URL
    let params = new HttpParams()
      .set('slug', dadosHistoria.slug)
      .set('titulo', dadosHistoria.titulo)
      .set('autor', dadosHistoria.autor)
      .set('licao', dadosHistoria.licao)
      .set('faixaEtaria', dadosHistoria.faixaEtaria)
      .set('descricao', dadosHistoria.descricao)
      .set('paginas', dadosHistoria.paginas.join('|')) // Páginas separadas por pipe
      .set('tags', dadosHistoria.tags.join(',')) // Tags separadas por vírgula
      .set('ativa', dadosHistoria.ativa || true);

    return this.http.post<HistoriaDTO>(this.baseUrl, formData, { params });
  }
}
