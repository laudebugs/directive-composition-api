import { Directive, ElementRef } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { debounceTime, fromEvent, mergeMap, takeUntil } from 'rxjs'

@Directive({
  selector: '[autocompleteInput]',
  standalone: true,
  exportAs: 'autocompleteInput',
  host: {
    '(focus)': 'onFocus()',
    '(keyup)': 'onKeyUp($event)'
  }
})
export class AutoCompleteDirective {
  autoCompleteValue = ''
  onFocus$ = fromEvent(this.inputElementRef.nativeElement, 'focus')
  onBlur$ = fromEvent(this.inputElementRef.nativeElement, 'blur')

  onKeyUp(event: InputEvent & { target: HTMLInputElement }) {
    this.autoCompleteValue = event.target.value
  }

  onFocus() {
    this.autoCompleteValue = ''
  }

  constructor(private inputElementRef: ElementRef<HTMLInputElement>) {
    /**
     * Taking care of the blur event, we don't want to clear the inputs immediately
     */
    this.onFocus$
      .pipe(
        mergeMap(() => this.onBlur$.pipe(debounceTime(1000), takeUntil(this.onFocus$))),
        takeUntilDestroyed()
      )
      .subscribe(() => this.autoCompleteValue = '')
  }
}
