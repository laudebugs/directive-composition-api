import { AfterViewInit, DestroyRef, Directive, ElementRef, inject, Input, ViewContainerRef } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { BehaviorSubject } from "rxjs";

@Directive({
  selector: '[pinSomewhere]',
  exportAs: 'pinSomewhere',
})
export class PinSomewhereDirective implements AfterViewInit {
  pinned$ = new BehaviorSubject<boolean>(false)
  @Input({alias: 'pinSomewhere'}) set pinned (value: boolean) {
    this.pinned$.next(value)
  }

  destroyRef = inject(DestroyRef)
  elementRef = inject(ElementRef<any>)
  viewContainerRef = inject(ViewContainerRef)

  ngAfterViewInit(): void {
    this.pinned$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((pinned) => {
      if (pinned) {
        this.elementRef.nativeElement.style.position = 'fixed'
        // Randomly set the top and right position
        this.elementRef.nativeElement.style.top = `${Math.floor(Math.random() * window.innerHeight)}px`
        this.elementRef.nativeElement.style.right = `${Math.floor(Math.random() * window.innerWidth)}px`
        // Set the z-index to a high value

        this.elementRef.nativeElement.style.zIndex = '1000'
      }
      else {
        this.elementRef.nativeElement.style.position = 'relative'
        this.elementRef.nativeElement.style.top = 'auto'
        this.elementRef.nativeElement.style.right = 'auto'
        this.elementRef.nativeElement.style.zIndex = 'auto'
      }
    })

  }
}

