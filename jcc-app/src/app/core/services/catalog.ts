import { computed, Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { CatalogData, CategoryMeta, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  private catalogResource = httpResource<CatalogData>(() => '/assets/data/catalog.json');

  readonly products = computed<Product[]>(() => this.catalogResource.value()?.products ?? []);
  readonly categories = computed<CategoryMeta[]>(() => this.catalogResource.value()?._meta.categories ?? []);
  readonly isLoading = this.catalogResource.isLoading;

  getFeatured() {
    return computed(() => this.products().filter(p => p.featured));
  }
}
