import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { finalize, timeout } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

interface UserProfile {
    name: string;
    email: string;
    mobileNumber: string;
}

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
    user: UserProfile | null = null;
    isLoading = true;
    error: string | null = null;

    constructor(
        private authService: AuthService,
        private cdr: ChangeDetectorRef,
        private router: Router
    ) { }

    ngOnInit() {
        this.loadProfile();
    }

    loadProfile() {
        this.isLoading = true;
        this.error = null;

        this.authService.getProfile()
            .pipe(
                timeout(10000), // Timeout after 10 seconds
                finalize(() => {
                    this.isLoading = false;
                    this.cdr.detectChanges(); // Ensure UI updates
                })
            )
            .subscribe({
                next: (data) => {
                    this.user = data as UserProfile;
                },
                error: (err) => {
                    console.error('Failed to load profile', err);
                    this.error = 'Failed to load profile. Please check your connection.';
                }
            });
    }

    getInitials(name: string): string {
        if (!name) return '';
        return name
            .split(' ')
            .map(n => n[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
    }

    onLogout() {
        this.authService.logout().subscribe({
            next: () => {
                this.router.navigate(['/']);
            },
            error: (err) => {
                console.error('Logout failed', err);
                this.router.navigate(['/']);
            }
        });
    }
}
