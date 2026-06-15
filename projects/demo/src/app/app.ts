import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

import { DucMultiselectComponent } from '../../../../dist/daisyui-controls';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DucMultiselectComponent, FormsModule],
  templateUrl: './app.html',
  styleUrls: [],
})
export class App {
  protected readonly themes = signal([
    'dark',
    'light',
    'cupcake',
    'bumblebee',
    'emerald',
    'corporate',
    'synthwave',
    'retro',
    'cyberpunk',
    'valentine',
    'halloween',
    'garden',
    'forest',
    'aqua',
    'lofi',
    'pastel',
    'fantasy',
    'wireframe',
    'black',
    'luxury',
    'dracula',
    'cmyk',
    'autumn',
    'business',
    'acid',
    'lemonade',
    'night',
    'coffee',
    'winter',
    'dim',
    'nord',
    'sunset',
    'caramellatte',
    'abyss',
    'silk',
  ]);
  protected readonly items = signal(['item 1', 'item 2', 'item 3', 'item 4', 'item 5', 'item 6']);
  protected selectedItems = signal([]);
  protected disabled = signal(false);

  protected selectionChange(): void {
    console.log('selectionChange');
  }

  protected selectedItemsChange(): void {
    console.log('selectedItemsChange');
  }

  protected setTheme(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const theme = selectElement.value;
    document.documentElement.setAttribute('data-theme', theme || 'dark');
  }
}
