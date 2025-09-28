import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { DividerModule } from 'primeng/divider';
import { HistoriaService } from '../../../../core/services/historia.service';
import { HistoriaDTO } from '../../../../shared/interfaces/historia.interface';
import { ImagePlaceholderService } from '../../../../shared/services/image-placeholder.service';

/**
 * Componente para exibir detalhes de uma história específica
 */
@Component({
  selector: 'app-historia-detalhes',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CardModule,
    ButtonModule,
    TagModule,
    SkeletonModule,
    MessageModule,
    DividerModule
  ],
  templateUrl: './historia-detalhes.component.html',
  styleUrls: ['./historia-detalhes.component.scss']
})
export class HistoriaDetalhesComponent implements OnInit {
  historia: HistoriaDTO | null = null;
  carregando = false;
  paginaAtual = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private historiaService: HistoriaService,
    private imagePlaceholderService: ImagePlaceholderService
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.carregarHistoria(slug);
    } else {
      this.router.navigate(['/historias']);
    }
  }

  /**
   * Carrega os detalhes da história pelo slug
   */
  carregarHistoria(slug: string): void {
    this.carregando = true;
    this.historiaService.buscarPorSlug(slug)
      .subscribe({
        next: (historia) => {
          this.historia = historia;
          this.carregando = false;
        },
        error: (erro) => {
          console.error('Erro ao carregar história:', erro);
          this.carregando = false;
        }
      });
  }

  /**
   * Navega para a próxima página da história
   */
  proximaPagina(): void {
    if (this.historia && this.paginaAtual < this.historia.paginas.length - 1) {
      this.paginaAtual++;
    }
  }

  /**
   * Navega para a página anterior da história
   */
  paginaAnterior(): void {
    if (this.paginaAtual > 0) {
      this.paginaAtual--;
    }
  }

  /**
   * Verifica se pode navegar para próxima página
   */
  get podeProximaPagina(): boolean {
    return this.historia ? this.paginaAtual < this.historia.paginas.length - 1 : false;
  }

  /**
   * Verifica se pode navegar para página anterior
   */
  get podePaginaAnterior(): boolean {
    return this.paginaAtual > 0;
  }

  /**
   * Trata erro de carregamento de imagem
   */
  onImageError(event: Event): void {
    this.imagePlaceholderService.handleImageError(event);
  }

  /**
   * Retorna todas as tags para exibição
   */
  getAllTags(tags: string[]): string[] {
    return tags;
  }
}
