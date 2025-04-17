import { Directive } from "@angular/core";
import { IsFurtherThanReferenceDirective } from "../base/is-further-than-reference.directive";
import { IsValidPlanetDirective } from "../base/is-valid-planet.validator";

@Directive({
  selector: '[isFurtherAndCorrect]',
  standalone: true,
  exportAs: 'isFurtherAndCorrect',
  hostDirectives:[
    {
      directive: IsFurtherThanReferenceDirective,
      inputs: ['isFurtherThanReference: isFurtherAndCorrect']
    },
    {
      directive: IsValidPlanetDirective
    }
  ],
})
export class IsFurtherAndCorrectDirective {}
