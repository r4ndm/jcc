import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog';
import { CartService } from '../../core/services/cart';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { Footer } from '../../shared/components/footer/footer';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private catalogService = inject(CatalogService);
  private cartService = inject(CartService);

  featuredProducts = this.catalogService.getFeatured();

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
