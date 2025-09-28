import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoriaDestaqueComponent } from '../../components/historia-destaque/historia-destaque.component';

/**
 * Componente da página inicial
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HistoriaDestaqueComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}
