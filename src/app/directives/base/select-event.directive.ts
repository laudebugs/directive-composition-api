import { Directive, HostListener, output, signal } from "@angular/core";
import { toObservable } from "@angular/core/rxjs-interop";

@Directive({
  selector: '[selectEvents]'
})
export class SelectEventsDirective {

  constructor() {
    console.log('selectEvents')
  }
  selected = signal<boolean>(false)
  onSelected = output<boolean>()
  selected$ = toObservable(this.selected)

  @HostListener('keydown.enter', ['$event'])
  onEnter(event: KeyboardEvent) {
    this.selected.set(true);
    this.onSelected.emit(true);
  }

  @HostListener('keydown.tab', ['$event'])
  onTab(event: KeyboardEvent) {
    this.selected.set(true);
    this.onSelected.emit(true);
  }

  // all other key events
  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if(!(event.key === 'Enter' || event.key === 'Tab')) {
      this.selected.set(false);
      this.onSelected.emit(false);
    }
  }
}
