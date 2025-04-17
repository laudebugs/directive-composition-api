import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NgParticlesService, NgxParticlesModule } from '@tsparticles/angular';
import { ParticlesOptions, RecursivePartial } from '@tsparticles/engine';
import { loadStarsPreset } from '@tsparticles/preset-stars';
import { PlanetaryFormComponent } from './components/planetary-form/planetary-form.component';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    MatInputModule,
    PlanetaryFormComponent,
    MatSidenavModule,
    MatCardModule,
    DragDropModule,
    NgxParticlesModule,
    CommonModule,
  ],
  template: `<mat-drawer-container
    class="example-container"
    [hasBackdrop]="true"
  >
    <mat-drawer #drawer [mode]="'over'">I'm a drawer</mat-drawer>
    <mat-drawer-content>
      <ngx-particles id="tsparticles" [options]="particlesOptions" />

      <app-planetary-form />

      <!-- <button mat-raised-button (click)="drawer.toggle()">Toggle drawer</button> -->
    </mat-drawer-content>
  </mat-drawer-container> `,
  styles: [
    `
      mat-drawer-container {
        width: 100%;
        height: 100%;
        mat-drawer-content {
          height: 100%;
          display: flex;

          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
      }
      mat-form-field {
        min-width: 200px;
      }
    `,
  ],
  hostDirectives: [],
})
export class AppComponent {
  title = 'directive-composition';
  constructor(private readonly ngParticlesService: NgParticlesService) {}

  ngOnInit(): void {
    this.ngParticlesService.init(async (engine) => {
      await loadStarsPreset(engine);
    });
  }

  particlesOptions: RecursivePartial<ParticlesOptions> = {
    particles: {
      zIndex: {
        value: -10,
      },
      color: {
        value: [
          '#785589',
          '#3066BE',
          '#AC7B7D',
          '#FA824C',
          '#FF0022',
          '#06D6A0',
        ],
      },
      stars: {
        enable: true,
        color: [
          '#785589',
          '#3066BE',
          '#AC7B7D',
          '#FA824C',
          '#FF0022',
          '#06D6A0',
        ],
      },
      move: {
        enable: true,
        speed: 0.5,
      },
      number: {
        density: {
          enable: true,
          // area: 800
        },
        value: 65,
      },
    },
  };
}
