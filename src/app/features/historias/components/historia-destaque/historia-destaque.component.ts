import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { CarouselModule } from 'primeng/carousel';
import { SkeletonModule } from 'primeng/skeleton';
import { HistoriaService } from '../../../../core/services/historia.service';
import { HistoriaDTO } from '../../../../shared/interfaces/historia.interface';
import { ImagePlaceholderService } from '../../../../shared/services/image-placeholder.service';

interface ResponsiveOption {
  breakpoint: string;
  numVisible: number;
  numScroll: number;
}

/**
 * Componente para exibir histórias em destaque
 */
@Component({
  selector: 'app-historia-destaque',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CardModule,
    ButtonModule,
    TagModule,
    CarouselModule,
    SkeletonModule
  ],
  templateUrl: './historia-destaque.component.html',
  styleUrls: ['./historia-destaque.component.scss']
})
export class HistoriaDestaqueComponent implements OnInit {
  historiasDestaque: HistoriaDTO[] = [];
  carregando = false;
  
  readonly responsiveOptions: ResponsiveOption[] = [
    {
      breakpoint: '1024px',
      numVisible: 2,
      numScroll: 1
    },
    {
      breakpoint: '768px',
      numVisible: 1,
      numScroll: 1
    }
  ];

  readonly skeletonItems = Array(4).fill(0).map((_, i) => i);

  constructor(
    private historiaService: HistoriaService,
    private imagePlaceholderService: ImagePlaceholderService
  ) {}

  ngOnInit(): void {
    this.carregarHistoriasDestaque();
  }

  /**
   * Carrega as histórias em destaque
   */
  carregarHistoriasDestaque(): void {
    this.carregando = true;
    this.historiaService.buscarHistoriasDestaque()
      .subscribe({
        next: (historias) => {
          this.historiasDestaque = historias;
          this.carregando = false;
        },
        error: (erro) => {
          console.error('Erro ao carregar histórias em destaque:', erro);
          this.carregando = false;
        }
      });
  }

  /**
   * Trata erro de carregamento de imagem
   */
  onImageError(event: Event): void {
    this.imagePlaceholderService.handleImageError(event);
  }

  /**
   * Trunca texto para exibição no card
   */
  truncateText(text: string, maxLength: number): string {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }

  /**
   * Retorna as primeiras 2 tags para exibição
   */
  getTagsSlice(tags: string[]): string[] {
    return tags.slice(0, 2);
  }
}
