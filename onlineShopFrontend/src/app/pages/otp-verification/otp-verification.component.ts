import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Subscription, interval } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-otp-verification',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './otp-verification.component.html',
  styleUrls: ['./otp-verification.component.css']
})
export class OtpVerificationComponent implements OnInit, OnDestroy {
  otpForm: FormGroup;
  email: string = '';
  isVerifying = false;
  isResending = false;

  // Timer removed
  // timeRemaining = 300;
  // private timerSubscription?: Subscription;

  // Resend cooldown (30 seconds)
  resendCooldown = 30;
  canResend = false;
  private resendSubscription?: Subscription;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.otpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
    });

    // Get email from navigation state OR session storage
    const navigation = this.router.getCurrentNavigation();
    const stateEmail = navigation?.extras?.state?.['email'];

    if (stateEmail) {
      this.email = stateEmail;
      // Persist email to session storage for refreshes
      sessionStorage.setItem('otp_email', stateEmail);
    } else {
      // Try to recover from session storage
      this.email = sessionStorage.getItem('otp_email') || '';
    }

    if (!this.email) {
      console.warn('No email found in state or session. Redirecting to signup.');
      // If no email, redirect to signup
      this.router.navigate(['/signup']);
    } else {
      console.log('OTP Component initialized with email:', this.email);
    }
  }

  ngOnInit() {
    this.startResendCooldown();
  }

  ngOnDestroy() {
    this.resendSubscription?.unsubscribe();
  }

  // startTimer removed

  startResendCooldown() {
    this.resendSubscription?.unsubscribe();

    this.canResend = false;
    this.resendCooldown = 30;

    this.resendSubscription = interval(1000).subscribe(() => {
      if (this.resendCooldown > 0) {
        this.resendCooldown--;
        this.cdr.detectChanges();
      } else {
        this.canResend = true;
        this.resendSubscription?.unsubscribe();
        this.cdr.detectChanges();
      }
    });
  }

  // formatTime removed

  onVerify() {
    if (this.otpForm.valid) {
      this.isVerifying = true;

      const verifyData = {
        email: this.email,
        otp: this.otpForm.value.otp
      };

      this.authService.verifyOtp(verifyData).subscribe({
        next: (response) => {
          this.isVerifying = false;
          // Response is plain text string from backend
          alert(response || 'Email verified successfully! Redirecting to home page...');
          // Clear session storage on success
          sessionStorage.removeItem('otp_email');
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.isVerifying = false;
          const errorMessage = error.error || error.message || 'OTP verification failed. Please try again.';
          alert(errorMessage);
          this.otpForm.reset();
        }
      });
    }
  }

  onResendOtp() {
    this.isResending = true;
    console.log('Attempting to resend OTP to:', this.email);

    const resendData = {
      email: this.email
    };

    this.authService.resendOtp(resendData).subscribe({
      next: (response) => {
        this.isResending = false;
        console.log('Resend OTP success:', response);
        // Response is plain text string from backend
        alert(response || 'New OTP sent successfully!');

        // Reset timers
        this.startResendCooldown();
        this.otpForm.reset();
      },
      error: (error) => {
        console.error('Resend OTP failed:', error);
        this.isResending = false;
        const errorMessage = error.error || error.message || 'Failed to resend OTP. Please try again.';
        alert(errorMessage);
      }
    });
  }
}
