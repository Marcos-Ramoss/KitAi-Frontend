import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';

/**
 * Componente de navegação principal
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MenubarModule
  ],
  template: `
    <p-menubar [model]="items">
      <ng-template pTemplate="start">
        <div class="flex align-items-center">
          <i class="pi pi-book text-2xl text-primary mr-2"></i>
          <span class="font-bold text-xl">KidAI História</span>
        </div>
      </ng-template>
    </p-menubar>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class NavbarComponent {
  items: MenuItem[] = [
    {
      label: 'Início',
      icon: 'pi pi-home',
      routerLink: '/home'
    },
    {
      label: 'Histórias',
      icon: 'pi pi-book',
      routerLink: '/historias'
    }
  ];
}
