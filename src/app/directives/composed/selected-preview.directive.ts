import { AfterViewInit, Directive, inject, input, output, signal, ViewContainerRef } from "@angular/core"
import { combineLatest } from "rxjs"
import { PreviewDirective } from "../base/preview.directive"
import { SelectEventsDirective } from "../base/select-event.directive"

@Directive({
  selector: '[selectAndPreview]',
  exportAs: 'selectAndPreview',
  hostDirectives: [
    SelectEventsDirective,
    {
      directive: PreviewDirective,
      inputs: ['previewPlanet: selectAndPreview', 'previewTemplate: selectPreviewTemplate'],
    }
  ]
})
export class SelectAndPreviewDirective implements AfterViewInit{
  constructor() {
    console.log('selectAndPreview')
  }
  selectAndPreview = input.required<any>()
  pinnable = signal<boolean>(false)

  selected = output<boolean>()
  viewContainerRef = inject(ViewContainerRef)


  previewDirective = inject(PreviewDirective)
  selectedEventsDirective = inject(SelectEventsDirective)

  ngAfterViewInit(): void {
    combineLatest([this.previewDirective.previewRef$, this.selectedEventsDirective.selected$]).subscribe(([previewRef, selected]) => {
      previewRef?.detach()

      if(selected && previewRef) {
        this.viewContainerRef.insert(previewRef)
      }
    })
  }
}
