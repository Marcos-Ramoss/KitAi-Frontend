import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule],
    template: `
        <div class="app-layout">
          <!-- Sidebar Simples -->
          <nav class="sidebar">
            <div class="sidebar-header">
              <div class="logo">
                <i class="pi pi-book"></i>
                <span>KidAI História</span>
              </div>
            </div>
                    <ul class="nav-menu">
                      <li><a routerLink="/home" routerLinkActive="active"><i class="pi pi-home"></i> Início</a></li>
                      <li><a routerLink="/historias" routerLinkActive="active"><i class="pi pi-book"></i> Histórias</a></li>
                      <li><a routerLink="/historias/criar" routerLinkActive="active"><i class="pi pi-plus-circle"></i> Criar História</a></li>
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
export class AppComponent {}
