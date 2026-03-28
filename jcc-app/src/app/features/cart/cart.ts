import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe, TitleCasePipe } from '@angular/common';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, DecimalPipe, TitleCasePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cart {
  readonly cartService = inject(CartService);

  readonly shipping = computed(() => this.cartService.cartItems().length > 0 ? 85 : 0);
  readonly processingFee = computed(() => this.cartService.cartItems().length > 0 ? 50 : 0);
  readonly huttTax = computed(() => Math.round(this.cartService.subtotal() * 0.06));
  readonly total = computed(() =>
    this.cartService.subtotal() + this.shipping() + this.processingFee() + this.huttTax()
  );
}
