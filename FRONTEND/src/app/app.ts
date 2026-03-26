import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary" class="mat-elevation-z4" style="background: linear-gradient(90deg, #1e88e5 0%, #1565c0 100%);">
      <div class="container" style="margin: 0 auto; display: flex; align-items: center; width: 100%;">
        <i class="fa-solid fa-boxes-stacked" style="margin-right: 10px; font-size: 1.5rem;"></i>
        <span routerLink="/" style="cursor: pointer; font-weight: 600; font-size: 1.5rem; letter-spacing: -0.5px;">ACT-PRODUTOS</span>
        <span style="flex: 1 1 auto;"></span>
        <button mat-button routerLink="/">LISTAGEM</button>
        <button mat-button routerLink="/new">NOVO</button>
      </div>
    </mat-toolbar>

    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .main-content {
      padding: 0;
      margin: 0;
    }
  `]
})
export class App {}
