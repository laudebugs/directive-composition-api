import {
  AfterViewInit,
  DestroyRef,
  Directive,
  ElementRef,
  EmbeddedViewRef,
  inject,
  input,
  OnDestroy,
  signal,
  TemplateRef,
  ViewContainerRef
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { TPlanet } from '../../types/planets';
import { PinSomewhereDirective } from './pin-somewhere.directive';

@Directive({
  selector: '[previewPlanet]',
  exportAs: 'previewPlanet',
  hostDirectives: [
    {
      directive: PinSomewhereDirective,
      inputs: ['pinSomewhere: previewPinned'],
    },
  ],
})
export class PreviewDirective implements AfterViewInit, OnDestroy {
  constructor() {
    console.log('previewPlanet')
  }
  destroyRef = inject(DestroyRef);
  elementRef = inject<ElementRef>(ElementRef);
  viewContainerRef = inject(ViewContainerRef);

  previewTemplate = input.required<TemplateRef<any>>();
  previewPlanet = input.required<TPlanet>();

  previewPlanet$ = toObservable(this.previewPlanet);
  previewRef = signal<EmbeddedViewRef<any> | null>(null);
  previewRef$ = toObservable(this.previewRef);

  ngAfterViewInit(): void {
    this.previewPlanet$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((planet) => {
        if (planet) {
          this.previewRef()?.detach();

          this.previewRef.set(
            this.viewContainerRef.createEmbeddedView(this.previewTemplate(), {
              planet,
            })
          );
        }
      });
  }

  ngOnDestroy(): void {
    this.viewContainerRef.clear();
  }
}
