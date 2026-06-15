import { ScrollingModule } from '@angular/cdk/scrolling';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  inject,
  input,
  model,
  signal,
} from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'duc-multiselect',
  imports: [ScrollingModule],
  standalone: true,
  templateUrl: './duc-multiselect.component.html',
  styleUrls: [],
  styles: [
    `
      cdk-virtual-scroll-viewport ::ng-deep .cdk-virtual-scroll-content-wrapper {
        width: 100% !important;
        max-width: 100% !important;
      }

      .option-item {
        width: calc(100% - 16px) !important;
        max-width: calc(100% - 16px) !important;
      }

      .option-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        flex: 1;
        min-width: 0;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DucMultiselectComponent {
  public items = input([] as string[]);
  public placeholder = input('');
  public selectText = input('selected');
  public itemHeight = input(32); // Height of each item in pixels
  public maxHeight = input(240); // Maximum height of dropdown in pixels
  public className = input('');
  public disabled = input(false);
  public selectedItems = model<string[]>([]);

  protected readonly Math = Math;
  protected searchTerm = signal<string>('');
  protected dropDownOpen = signal(false);
  protected filteredOptions = computed((): string[] => {
    const term = this.searchTerm();
    if (!term) {
      return this.items();
    }
    return this.items().filter((item): boolean => item.toLowerCase().includes(term.toLowerCase()));
  });

  private readonly elementRef = inject(ElementRef);
  public constructor() {
    effect((): void => {
      if (!this.dropDownOpen()) {
        this.searchTerm.set('');
      }
    });
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: Event): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.dropDownOpen.set(false);
    }
  }

  protected toggleDropdown(): void {
    this.dropDownOpen.set(!this.dropDownOpen());
  }

  protected selectItem(item: string): void {
    const currentSelection = [...this.selectedItems()];
    const index = currentSelection.indexOf(item);
    if (index === -1) {
      currentSelection.push(item);
    } else {
      currentSelection.splice(index, 1);
    }
    this.selectedItems.set(currentSelection);
    // Clear search term after selection
    this.searchTerm.set('');
  }

  protected isSelected(item: string): boolean {
    return this.selectedItems().includes(item);
  }

  protected trackByFn(index: number, item: string): string {
    return item;
  }

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
    if (!this.dropDownOpen()) {
      this.dropDownOpen.set(true);
    }
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!this.dropDownOpen()) {
        this.dropDownOpen.set(true);
        return;
      }

      // For virtual scrolling, we'll handle this differently
      // The virtual scroll viewport will handle the focus management
      const virtualScrollViewport = this.elementRef.nativeElement.querySelector(
        'cdk-virtual-scroll-viewport',
      );
      if (virtualScrollViewport) {
        const dropdownItems = virtualScrollViewport.querySelectorAll('[role="option"]');
        const currentFocused = document.activeElement;
        const currentIndex = Array.from(dropdownItems).indexOf(currentFocused);

        if (event.key === 'ArrowDown') {
          const nextIndex = currentIndex < dropdownItems.length - 1 ? currentIndex + 1 : -1;
          if (nextIndex < 0) return;

          (dropdownItems[nextIndex] as HTMLElement).focus();
        } else if (event.key === 'ArrowUp') {
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : -1;
          if (prevIndex < 0) return;

          (dropdownItems[prevIndex] as HTMLElement).focus();
        }
      }
    }
  }

  protected getDisplayText(): string {
    const searchTermValue = this.searchTerm();
    if (this.dropDownOpen()) {
      return searchTermValue;
    }

    const selection = this.selectedItems();
    if (selection.length === 0) {
      return this.placeholder();
    } else if (selection.length === 1) {
      return selection[0];
    } else {
      return `${selection.length} ${this.selectText()}`;
    }
  }
}
