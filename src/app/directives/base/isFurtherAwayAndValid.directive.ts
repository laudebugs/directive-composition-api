import { Directive } from "@angular/core";
import { IsValidPlanetDirective } from "./is-valid-planet.validator";
import { IsFurtherThanReferenceDirective } from "./is-further-than-reference.directive";

@Directive({
  selector: '[isFurtherAwayAndValid]',
  hostDirectives: [
    IsValidPlanetDirective,
    {
      directive: IsFurtherThanReferenceDirective,
      inputs: ['isFurtherThanReference: isFurtherAwayAndValid']
    }
  ]
})
export class IsFurtherAwayAndValidDirective {

}
