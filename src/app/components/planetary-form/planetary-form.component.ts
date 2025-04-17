import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, viewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AutoCompleteDirective } from '../../directives/base/autocomplete.directive';
import { PinSomewhereDirective } from '../../directives/base/pin-somewhere.directive';
import { PLANETS, TPlanet } from '../../types/planets';
import { PreviewDirective } from '../../directives/base/preview.directive';
import { IsFurtherThanReferenceDirective } from '../../directives/base/is-further-than-reference.directive';
import { IsValidPlanetDirective } from '../../directives/base/is-valid-planet.validator';
import { IsFurtherAwayAndValidDirective } from '../../directives/base/isFurtherAwayAndValid.directive';
import { SelectAndPreviewDirective } from '../../directives/composed/selected-preview.directive';

@Component({
  selector: 'app-planetary-form',
  templateUrl: './planetary-form.component.html',
  styleUrls: ['./planetary-form.component.scss'],
  imports: [
    AutoCompleteDirective,
    MatFormFieldModule,
    MatInputModule,
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatAutocompleteModule,
    MatSelectModule,
    PinSomewhereDirective,
    IsFurtherAwayAndValidDirective,
    PreviewDirective,
    SelectAndPreviewDirective
  ],
})
export class PlanetaryFormComponent implements AfterViewInit {
  planet?: TPlanet;
  referencePlanet: TPlanet = PLANETS.at(0)!;

  get planets(): TPlanet[] {
    return PLANETS;
  }
  displayWith(planet: TPlanet): string {
    return planet?.name;
  }
  filterPlanets(value: string): TPlanet[] {
    return this.planets.filter((p) =>
      p.name?.toLocaleLowerCase().includes(value?.toString().toLowerCase())
    );
  }
  setPlanet(name: string) {
    let planet = this.planets.find((p) => p.name === name);
    if (planet) this.planet = planet;
    else if(name?.length === 0) this.planet = undefined;
  }

  planetform = viewChild.required('planetform', {read: NgForm})
  ngAfterViewInit(): void {
    this.planetform().valueChanges?.subscribe(() => {
      const errors = Object.entries(this.planetform().controls).map(([controlName, control]) => control.errors)
      console.log(errors)
    })
  }
}
