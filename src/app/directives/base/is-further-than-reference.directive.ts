import { Directive, input } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";
import { PLANETS, TPlanet } from "../../types/planets";

@Directive({
  selector: '[isFurtherThanReference]',
  standalone: true,
  exportAs: 'isFurtherThanReference',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: IsFurtherThanReferenceDirective,
      multi: true,
    },
  ],
})
export class IsFurtherThanReferenceDirective implements Validator {

  isFurtherThanReference = input.required<TPlanet>()

  validate(control: AbstractControl<TPlanet | string>): ValidationErrors | null {
    if (!control.value || !this.isFurtherThanReference()?.distanceFromSun) {
      return null;
    }

    if(typeof control.value === 'object'){
      const planet = PLANETS.find((p) => p.name.includes((control.value as TPlanet)['name']));
      if ((planet?.distanceFromSun ?? 0) > this.isFurtherThanReference()?.distanceFromSun) {
        return null;
      }
      else {
        return { isNotFurtherThanReference: true }
      }
    }

    return null;
  }
}
