import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';
import { PLANETS, TPlanet } from '../../types/planets';

@Directive({
  selector: '[isValidPlanet]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: IsValidPlanetDirective,
      multi: true,
    },
  ],
  hostDirectives: [],
})
export class IsValidPlanetDirective implements Validator {

  validate(control: AbstractControl<TPlanet | string>): ValidationErrors | null {
    if (!control.value) {
      return null;
    }
    let planets: Array<TPlanet> = []
    if (typeof control.value === 'string') {
      planets = PLANETS.filter((p) => p.name.includes(control.value?.toString()));
    }
    else if(typeof control.value === 'object'){
      planets = PLANETS.filter((p) => p.name.includes((control.value as TPlanet)['name']));
    }
    if (!planets.length) {
      return { invalidPlanet: true };
    }

    return null;
  }
}

