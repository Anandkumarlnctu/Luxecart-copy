import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <!-- Main Footer Content -->
      <div class="footer-main">
        <div class="container">
          <div class="footer-grid">
            <!-- Brand Column -->
            <div class="footer-brand">
              <h2 class="brand-logo">LUXE<span>CART</span></h2>
              <p class="brand-desc">Your premium destination for fashion, electronics, beauty, and lifestyle products. Quality meets affordability.</p>
              
              <!-- Newsletter -->
              <div class="newsletter">
                <h4>Subscribe to our newsletter</h4>
                <div class="newsletter-form">
                  <input type="email" placeholder="Enter your email">
                  <button class="subscribe-btn">
                    <i class="fas fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            </div>

            <!-- Quick Links -->
            <div class="footer-links-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Products</a></li>
                <li><a href="#">Categories</a></li>
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Best Sellers</a></li>
              </ul>
            </div>

            <!-- Customer Service -->
            <div class="footer-links-col">
              <h4>Customer Service</h4>
              <ul>
                <li><a href="#">Track Order</a></li>
                <li><a href="#">Shipping Info</a></li>
                <li><a href="#">Returns & Exchange</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Contact Us</a></li>
              </ul>
            </div>

            <!-- Contact Info -->
            <div class="footer-contact">
              <h4>Get in Touch</h4>
              <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>123 Commerce Street, Mumbai, India</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-phone-alt"></i>
                <span>+91 98765 43210</span>
              </div>
              <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <span>support&#64;luxecart.com</span>
              </div>
              
              <!-- Social Media -->
              <div class="social-links">
                <a href="#" class="social-icon"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="social-icon"><i class="fab fa-instagram"></i></a>
                <a href="#" class="social-icon"><i class="fab fa-twitter"></i></a>
                <a href="#" class="social-icon"><i class="fab fa-youtube"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div class="container">
          <div class="bottom-content">
            <p>&copy; 2025 LUXECART. All rights reserved.</p>
            <div class="bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
            <div class="payment-methods">
              <span>💳</span>
              <span>💰</span>
              <span>🏦</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
      color: white;
    }

    .footer-main {
      padding: 5rem 0 3rem;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
      gap: 3rem;
    }

    /* Brand Column */
    .brand-logo {
      font-size: 1.75rem;
      font-weight: 700;
      letter-spacing: 0.15em;
      margin-bottom: 1rem;
    }

    .brand-logo span {
      background: linear-gradient(135deg, #8B5CF6, #EC4899);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .brand-desc {
      color: #94a3b8;
      font-size: 0.95rem;
      line-height: 1.7;
      margin-bottom: 2rem;
      max-width: 320px;
    }

    /* Newsletter */
    .newsletter h4 {
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: white;
    }

    .newsletter-form {
      display: flex;
      gap: 0;
      max-width: 320px;
    }

    .newsletter-form input {
      flex: 1;
      padding: 0.85rem 1.25rem;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px 0 0 12px;
      color: white;
      font-size: 0.9rem;
      outline: none;
      transition: all 0.3s ease;
    }

    .newsletter-form input::placeholder {
      color: #64748b;
    }

    .newsletter-form input:focus {
      background: rgba(255, 255, 255, 0.12);
      border-color: #8B5CF6;
    }

    .subscribe-btn {
      padding: 0.85rem 1.25rem;
      background: linear-gradient(135deg, #8B5CF6, #EC4899);
      border: none;
      border-radius: 0 12px 12px 0;
      color: white;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .subscribe-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 5px 20px rgba(139, 92, 246, 0.4);
    }

    /* Links Columns */
    .footer-links-col h4,
    .footer-contact h4 {
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      color: white;
      position: relative;
      padding-bottom: 0.75rem;
    }

    .footer-links-col h4::after,
    .footer-contact h4::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 30px;
      height: 2px;
      background: linear-gradient(135deg, #8B5CF6, #EC4899);
      border-radius: 1px;
    }

    .footer-links-col ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-links-col li {
      margin-bottom: 0.85rem;
    }

    .footer-links-col a {
      color: #94a3b8;
      text-decoration: none;
      font-size: 0.95rem;
      transition: all 0.3s ease;
      display: inline-block;
    }

    .footer-links-col a:hover {
      color: white;
      transform: translateX(5px);
    }

    /* Contact Info */
    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      margin-bottom: 1rem;
      color: #94a3b8;
      font-size: 0.9rem;
    }

    .contact-item i {
      color: #8B5CF6;
      margin-top: 0.2rem;
    }

    /* Social Links */
    .social-links {
      display: flex;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }

    .social-icon {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #94a3b8;
      text-decoration: none;
      transition: all 0.3s ease;
    }

    .social-icon:hover {
      background: linear-gradient(135deg, #8B5CF6, #EC4899);
      border-color: transparent;
      color: white;
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(139, 92, 246, 0.3);
    }

    /* Footer Bottom */
    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding: 1.5rem 0;
    }

    .bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .bottom-content p {
      color: #64748b;
      font-size: 0.9rem;
      margin: 0;
    }

    .bottom-links {
      display: flex;
      gap: 2rem;
    }

    .bottom-links a {
      color: #64748b;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.3s ease;
    }

    .bottom-links a:hover {
      color: white;
    }

    .payment-methods {
      display: flex;
      gap: 0.75rem;
      font-size: 1.5rem;
    }

    /* Responsive */
    @media (max-width: 1024px) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 2.5rem;
      }
    }

    @media (max-width: 640px) {
      .footer-main {
        padding: 3rem 0 2rem;
      }

      .footer-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
        text-align: center;
      }

      .brand-desc {
        max-width: 100%;
      }

      .newsletter-form {
        max-width: 100%;
      }

      .footer-links-col h4::after,
      .footer-contact h4::after {
        left: 50%;
        transform: translateX(-50%);
      }

      .contact-item {
        justify-content: center;
      }

      .social-links {
        justify-content: center;
      }

      .bottom-content {
        flex-direction: column;
        text-align: center;
      }

      .bottom-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 1rem;
      }

      .payment-methods {
        justify-content: center;
      }
    }
  `]
})
export class FooterComponent { }
