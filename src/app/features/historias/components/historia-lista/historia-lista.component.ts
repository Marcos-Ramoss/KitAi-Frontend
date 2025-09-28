import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { HistoriaService } from '../../../../core/services/historia.service';
import { HistoriaDTO, BuscarHistoriasDTO } from '../../../../shared/interfaces/historia.interface';
import { ImagePlaceholderService } from '../../../../shared/services/image-placeholder.service';

/**
 * Componente para exibir lista de histórias
 */
@Component({
  selector: 'app-historia-lista',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CardModule,
    ButtonModule,
    TagModule,
    SkeletonModule,
    MessageModule
  ],
  templateUrl: './historia-lista.component.html',
  styleUrls: ['./historia-lista.component.scss']
})
export class HistoriaListaComponent implements OnInit {
  historias: HistoriaDTO[] = [];
  carregando = false;
  filtros: BuscarHistoriasDTO = {};

  constructor(
    private historiaService: HistoriaService,
    private imagePlaceholderService: ImagePlaceholderService
  ) {}

  ngOnInit(): void {
    this.carregarHistorias();
  }

  /**
   * Carrega as histórias aplicando os filtros atuais
   */
  carregarHistorias(): void {
    this.carregando = true;
    this.historiaService.buscarComFiltros(this.filtros)
      .subscribe({
        next: (historias) => {
          this.historias = historias;
          this.carregando = false;
        },
        error: (erro) => {
          console.error('Erro ao carregar histórias:', erro);
          this.carregando = false;
        }
      });
  }

  /**
   * Aplica novos filtros e recarrega as histórias
   */
  aplicarFiltros(novosFiltros: BuscarHistoriasDTO): void {
    this.filtros = { ...this.filtros, ...novosFiltros };
    this.carregarHistorias();
  }

  /**
   * Trata erro de carregamento de imagem
   */
  onImageError(event: Event): void {
    this.imagePlaceholderService.handleImageError(event);
  }

  /**
   * Retorna as primeiras 3 tags para exibição
   */
  getTagsSlice(tags: string[]): string[] {
    return tags.slice(0, 3);
  }
}
