import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoriaListaComponent } from '../../components/historia-lista/historia-lista.component';
import { HistoriaFiltrosComponent } from '../../components/historia-filtros/historia-filtros.component';
import { BuscarHistoriasDTO } from '../../../../shared/interfaces/historia.interface';

/**
 * Componente da página de histórias com filtros
 */
@Component({
  selector: 'app-historias',
  standalone: true,
  imports: [
    CommonModule,
    HistoriaListaComponent,
    HistoriaFiltrosComponent
  ],
  template: `
    <div class="grid">
      <!-- Filtros -->
      <div class="col-12 lg:col-3">
        <app-historia-filtros 
          (filtrosAlterados)="onFiltrosAlterados($event)"
        ></app-historia-filtros>
      </div>
      
      <!-- Lista de Histórias -->
      <div class="col-12 lg:col-9">
        <app-historia-lista 
          #historiaLista
        ></app-historia-lista>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HistoriasComponent {
  @ViewChild('historiaLista') historiaLista!: HistoriaListaComponent;
  
  /**
   * Manipula alterações nos filtros
   */
  onFiltrosAlterados(filtros: BuscarHistoriasDTO): void {
    if (this.historiaLista) {
      this.historiaLista.aplicarFiltros(filtros);
    }
  }
}
