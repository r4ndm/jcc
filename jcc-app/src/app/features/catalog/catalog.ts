import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { CatalogService } from '../../core/services/catalog';
import { CartService } from '../../core/services/cart';
import { CatalogSidebar, SidebarFilters } from './catalog-sidebar/catalog-sidebar';
import { CatalogGrid } from './catalog-grid/catalog-grid';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-catalog',
  imports: [CatalogSidebar, CatalogGrid],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Catalog {
  private catalogService = inject(CatalogService);
  private cartService = inject(CartService);

  // bound from ?category= query param via withComponentInputBinding()
  category = input<string>('all');

  readonly categories = this.catalogService.categories;
  readonly isLoading = this.catalogService.isLoading;

  selectedCategory = signal<string>('all');
  sortBy = signal<string>('discount');

  constructor() {
    effect(() => { this.selectedCategory.set(this.category() ?? 'all'); });
  }
  activeFilters = signal<SidebarFilters>({ prices: [], conditions: [], origins: [] });

  readonly filteredProducts = computed(() => {
    let products = this.catalogService.products();
    const cat = this.selectedCategory();
    const { prices, conditions, origins } = this.activeFilters();

    if (cat !== 'all') {
      products = products.filter(p => p.category === cat);
    }
    if (prices.length) {
      products = products.filter(p => prices.some(r => this.matchPrice(p.price, r)));
    }
    if (conditions.length) {
      products = products.filter(p => conditions.includes(p.condition));
    }
    if (origins.length) {
      products = products.filter(p => origins.includes(p.origin));
    }

    return this.sortProducts(products, this.sortBy());
  });

  readonly totalCount = computed(() => this.catalogService.products().length);

  private matchPrice(price: number, range: string): boolean {
    switch (range) {
      case 'under-500':  return price < 500;
      case '500-1500':   return price >= 500 && price <= 1500;
      case '1500-3000':  return price > 1500 && price <= 3000;
      case '3000plus':   return price > 3000;
      default:           return true;
    }
  }

  private sortProducts(products: Product[], sort: string): Product[] {
    const sorted = [...products];
    switch (sort) {
      case 'price-asc':  return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc': return sorted.sort((a, b) => b.price - a.price);
      case 'rating':     return sorted.sort((a, b) => b.rating - a.rating);
      case 'discount':   return sorted.sort((a, b) => b.discount - a.discount);
      default:           return sorted;
    }
  }

  onCategoryChange(cat: string): void {
    this.selectedCategory.set(cat);
  }

  onSortChange(sort: string): void {
    this.sortBy.set(sort);
  }

  onFiltersChange(filters: SidebarFilters): void {
    this.activeFilters.set(filters);
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}
