import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { CategoryMeta } from '../../../core/models/product.model';

export interface SidebarFilters {
  prices: string[];
  conditions: string[];
  origins: string[];
}

interface FilterOption {
  id: string;
  label: string;
}

@Component({
  selector: 'app-catalog-sidebar',
  imports: [],
  templateUrl: './catalog-sidebar.html',
  styleUrl: './catalog-sidebar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogSidebar {
  categories = input.required<CategoryMeta[]>();
  selectedCategory = input<string>('all');

  readonly totalCount = computed(() => this.categories().reduce((sum, c) => sum + c.count, 0));

  categoryChange = output<string>();
  filtersChange = output<SidebarFilters>();

  readonly priceOptions: FilterOption[] = [
    { id: 'under-500',  label: 'Under 500cr' },
    { id: '500-1500',   label: '500–1,500cr' },
    { id: '1500-3000',  label: '1,500–3,000cr' },
    { id: '3000plus',   label: '3,000cr+' },
  ];

  readonly conditionOptions: FilterOption[] = [
    { id: 'Like New (ish)',        label: 'Like New (ish)' },
    { id: 'Good (for a desert)',   label: 'Good (for a desert)' },
    { id: 'Acceptable (mostly)',   label: 'Acceptable (mostly)' },
    { id: 'Unknown Origin',        label: 'Unknown Origin' },
  ];

  readonly originOptions: FilterOption[] = [
    { id: 'Tatooine-native',  label: 'Tatooine-native' },
    { id: 'Outer Rim Import', label: 'Outer Rim Import' },
    { id: 'Found in Desert',  label: '"Found" in Desert' },
    { id: "Don't Ask",        label: "Don't Ask" },
  ];

  selectedPrices = signal<string[]>([]);
  selectedConditions = signal<string[]>([]);
  selectedOrigins = signal<string[]>([]);

  selectCategory(id: string): void {
    this.categoryChange.emit(id);
  }

  togglePrice(id: string): void {
    this.selectedPrices.update(v => this.toggle(v, id));
    this.emitFilters();
  }

  toggleCondition(id: string): void {
    this.selectedConditions.update(v => this.toggle(v, id));
    this.emitFilters();
  }

  toggleOrigin(id: string): void {
    this.selectedOrigins.update(v => this.toggle(v, id));
    this.emitFilters();
  }

  private toggle(arr: string[], id: string): string[] {
    return arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
  }

  private emitFilters(): void {
    this.filtersChange.emit({
      prices: this.selectedPrices(),
      conditions: this.selectedConditions(),
      origins: this.selectedOrigins(),
    });
  }
}
