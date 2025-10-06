import { Component, HostListener, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule, CommonModule],
    template: `
        <div class="app-layout" [class.sidebar-open]="isSidebarOpen" [class.mobile-view]="isMobile">
          <!-- Mobile Menu Button -->
          <button 
            class="mobile-menu-btn" 
            (click)="toggleSidebar()"
            [attr.aria-label]="isSidebarOpen ? 'Fechar menu' : 'Abrir menu'"
            [attr.aria-expanded]="isSidebarOpen">
            <i class="pi" [class.pi-bars]="!isSidebarOpen" [class.pi-times]="isSidebarOpen"></i>
          </button>

          <!-- Mobile Overlay -->
          <div 
            class="mobile-overlay" 
            [class.active]="isSidebarOpen && isMobile"
            (click)="closeSidebar()">
          </div>

          <!-- Sidebar Responsivo -->
          <nav class="sidebar" [class.mobile-open]="isSidebarOpen && isMobile">
            <div class="sidebar-header">
              <div class="logo">
                <i class="pi pi-book"></i>
                <span>KidAI História</span>
              </div>
              <!-- Mobile Close Button -->
              <button 
                class="mobile-close-btn" 
                (click)="closeSidebar()"
                *ngIf="isMobile"
                aria-label="Fechar menu">
                <i class="pi pi-times"></i>
              </button>
            </div>
            
            <ul class="nav-menu">
              <li>
                <a routerLink="/home" routerLinkActive="active" (click)="onNavClick()">
                  <i class="pi pi-home"></i> 
                  <span>Início</span>
                </a>
              </li>
              <li>
                <a routerLink="/historias" routerLinkActive="active" (click)="onNavClick()">
                  <i class="pi pi-book"></i> 
                  <span>Histórias</span>
                </a>
              </li>
              <li>
                <a routerLink="/historias/criar" routerLinkActive="active" (click)="onNavClick()">
                  <i class="pi pi-plus-circle"></i> 
                  <span>Criar História</span>
                </a>
              </li>
            </ul>
          </nav>
          
          <!-- Main Content -->
          <main class="main-content">
            <div class="content-wrapper">
              <router-outlet></router-outlet>
            </div>
          </main>
        </div>
    `,
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  isSidebarOpen = false;
  isMobile = false;
  private touchStartX = 0;
  private touchStartY = 0;
  private touchEndX = 0;
  private touchEndY = 0;

  ngOnInit() {
    this.checkScreenSize();
    this.setupTouchGestures();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize();
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    // Fechar sidebar com ESC
    if (event.key === 'Escape' && this.isSidebarOpen) {
      this.closeSidebar();
    }
  }

  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
  }

  @HostListener('touchend', ['$event'])
  onTouchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].clientX;
    this.touchEndY = event.changedTouches[0].clientY;
    this.handleSwipe();
  }

  private setupTouchGestures() {
    // Adicionar suporte para gestos de swipe
    if (this.isMobile) {
      document.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: true });
      document.addEventListener('touchend', this.onTouchEnd.bind(this), { passive: true });
    }
  }

  private handleSwipe() {
    if (!this.isMobile) return;

    const deltaX = this.touchEndX - this.touchStartX;
    const deltaY = this.touchEndY - this.touchStartY;
    const minSwipeDistance = 50;

    // Swipe da esquerda para direita (abrir menu)
    if (deltaX > minSwipeDistance && Math.abs(deltaY) < 100 && !this.isSidebarOpen) {
      this.openSidebar();
    }
    
    // Swipe da direita para esquerda (fechar menu)
    if (deltaX < -minSwipeDistance && Math.abs(deltaY) < 100 && this.isSidebarOpen) {
      this.closeSidebar();
    }
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth <= 768;
    
    // Fechar sidebar automaticamente ao mudar para desktop
    if (!this.isMobile && this.isSidebarOpen) {
      this.isSidebarOpen = false;
      document.body.style.overflow = '';
    }
  }

  toggleSidebar() {
    if (this.isSidebarOpen) {
      this.closeSidebar();
    } else {
      this.openSidebar();
    }
  }

  openSidebar() {
    this.isSidebarOpen = true;
    
    // Prevenir scroll do body quando sidebar estiver aberto no mobile
    if (this.isMobile) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeSidebar() {
    this.isSidebarOpen = false;
    document.body.style.overflow = '';
  }

  onNavClick() {
    // Fechar sidebar no mobile após clicar em um link
    if (this.isMobile) {
      this.closeSidebar();
    }
  }
}
