import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';

/**
 * Componente de menu lateral responsivo
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  sidebarVisible = false;
  isMobile = false;

  menuItems = [
    {
      label: 'Início',
      icon: 'pi pi-home',
      routerLink: '/home',
      styleClass: 'menu-item-home'
    },
    {
      label: 'Histórias',
      icon: 'pi pi-book',
      routerLink: '/historias',
      styleClass: 'menu-item-stories'
    }
  ];

  ngOnInit(): void {
    this.checkScreenSize();
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  /**
   * Verifica o tamanho da tela para determinar se é mobile
   */
  private checkScreenSize(): void {
    this.isMobile = window.innerWidth < 768;
  }

  /**
   * Toggle do menu lateral
   */
  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }

  /**
   * Fecha o sidebar ao clicar em um item (mobile)
   */
  onMenuItemClick(): void {
    if (this.isMobile) {
      this.sidebarVisible = false;
    }
  }
}
