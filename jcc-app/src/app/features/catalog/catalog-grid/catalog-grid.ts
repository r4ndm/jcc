import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { ProductCard } from '../../../shared/components/product-card/product-card';

@Component({
  selector: 'app-catalog-grid',
  imports: [ProductCard],
  templateUrl: './catalog-grid.html',
  styleUrl: './catalog-grid.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogGrid {
  products = input.required<Product[]>();
  totalCount = input<number>(0);
  sortBy = input<string>('discount');

  sortChange = output<string>();
  addToCart = output<Product>();

  onSortChange(event: Event): void {
    this.sortChange.emit((event.target as HTMLSelectElement).value);
  }
}
