import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  readonly cartService = inject(CartService);
  readonly isDropdownOpen = signal(false);

  openDropdown() { this.isDropdownOpen.set(true); }
  closeDropdown() { this.isDropdownOpen.set(false); }
}
