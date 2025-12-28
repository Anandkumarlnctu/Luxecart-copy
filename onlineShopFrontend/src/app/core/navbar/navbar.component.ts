import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isScrolled = false;
  isAuthenticated$: Observable<boolean>;
  cartCount$: Observable<number>;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.cartCount$ = this.cartService.cartCount$;

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled = window.scrollY > 50;
      });
    }
  }

  ngOnInit() {
    // Initial fetch of cart count if already logged in or when logging in
    this.isAuthenticated$.subscribe(isAuth => {
      if (isAuth) {
        this.authService.getProfile().subscribe(profile => {
          if (profile && profile.id) {
            this.cartService.getActiveCart(profile.id).subscribe();
          }
        });
      }
    });
  }

  onLogout(): void {
    this.authService.logout().subscribe({
      next: (response: string) => {
        this.cartService.updateCount(0);
        alert(response || 'Logged out successfully!');
        this.router.navigate(['/']);
      },
      error: (error: any) => {
        console.error('Logout error:', error);
        alert('Logout failed. Please try again.');
      }
    });
  }
}
