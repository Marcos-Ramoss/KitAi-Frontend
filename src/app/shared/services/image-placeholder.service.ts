import { Injectable } from '@angular/core';

/**
 * Serviço para gerenciar imagens placeholder
 * Centraliza a lógica de fallback de imagens
 */
@Injectable({
  providedIn: 'root'
})
export class ImagePlaceholderService {
  
  private readonly placeholderSvg = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxnIG9wYWNpdHk9IjAuNSI+CjxwYXRoIGQ9Ik0xMjAgMTgwSDEwMFYyMDBIMTIwVjE4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTE0MCAxODBIMTIwVjIwMEgxNDBWMTgwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMTYwIDE4MEgxNDBWMjAwSDE2MFYxODBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0xODAgMTgwSDE2MFYyMDBIMTgwVjE4MFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTIwMCAxODBIMTgwVjIwMEgyMDBWMTgwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMTIwIDIwMEgxMDBWMjIwSDEyMFYyMDBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMDAgMjAwSDE4MFYyMjBIMjAwVjIwMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+dGggZD0iTTE0MCAyMjBIMTIwVjI0MEgxNDBWMjIwWiIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMTYwIDIyMEgxNDBWMjQwSDE2MFYyMjBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0xODAgMjIwSDE2MFYyNDBIMTgwVjIyMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9nPgo8Y2lyY2xlIGN4PSIxMzAiIGN5PSIxNjAiIHI9IjgiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+b2x5Z29uIHBvaW50cz0iMTAwLDI2MCAyMDAsMjYwIDE4MCwyMjAgMTYwLDI0MCAxNDAsMjIwIDEyMCwyNDAiIGZpbGw9IiM5Q0EzQUYiLz4KPHA+ZXh0IHg9IjE1MCIgeT0iMzAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOUNBM0FGIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiPkltYWdlbSBuw6NvIGVuY29udHJhZGE8L3RleHQ+Cjwvc3ZnPgo=';
  
  private readonly processedImages = new Set<string>();

  /**
   * Aplica placeholder em caso de erro de carregamento
   * Evita loops infinitos
   */
  handleImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    
    if (!target || this.isPlaceholderImage(target.src)) {
      return;
    }

    // Marca como processada para evitar reprocessamento
    this.processedImages.add(target.src);
    
    // Aplica placeholder
    target.src = this.placeholderSvg;
    target.alt = 'Imagem não encontrada';
    
    // Remove da lista após um tempo para permitir retry futuro
    setTimeout(() => {
      this.processedImages.delete(target.src);
    }, 30000); // 30 segundos
  }

  /**
   * Verifica se a imagem já é um placeholder
   */
  private isPlaceholderImage(src: string): boolean {
    return src.includes('data:image') || 
           src.includes('placeholder') || 
           this.processedImages.has(src);
  }

  /**
   * Retorna a URL do placeholder
   */
  getPlaceholderUrl(): string {
    return this.placeholderSvg;
  }

  /**
   * Pré-carrega uma imagem e retorna placeholder em caso de erro
   */
  preloadImage(src: string): Promise<string> {
    return new Promise((resolve) => {
      const img = new Image();
      
      img.onload = () => resolve(src);
      img.onerror = () => resolve(this.placeholderSvg);
      
      img.src = src;
    });
  }
}
