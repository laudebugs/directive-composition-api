import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { PlanetaryFormComponent } from '../components/planetary-form/planetary-form.component';

@Component({
  selector: 'planets',
  template: ` <mat-card>
    <mat-card-content class="container">
      <app-planetary-form/>
    </mat-card-content>
  </mat-card>`,
  styles: [
    `
      .container {
        width: 50vw;
        height: 50vh;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `,
  ],
  imports: [MatCardModule, PlanetaryFormComponent],
})
export class Planets {}
