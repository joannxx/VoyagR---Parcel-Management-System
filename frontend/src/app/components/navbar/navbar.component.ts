import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <!-- Top Command Navigation Bar -->
    <header class="command-bar">
      <div class="command-container">
        <!-- Left: Brand & Role Capsule -->
        <div class="brand-section">
          <a routerLink="/" class="brand-link">
            <div class="brand-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(20, 184, 166, 0.25)"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <div class="brand-meta">
              <div class="brand-title-wrap">
                <span class="brand-title">VOYAGR</span>
                <span class="brand-dot"></span>
              </div>
              <span class="brand-sub">Logistics OS</span>
            </div>
          </a>

          <div class="role-capsule" [ngClass]="authService.getRole() === 'OFFICER' ? 'role-officer' : 'role-customer'">
            <span class="pulse-dot"></span>
            <span>{{ authService.getRole() === 'OFFICER' ? 'OFFICER TERMINAL' : 'CUSTOMER PORTAL' }}</span>
          </div>
        </div>

        <!-- Center: Horizontal Navigation Links (Desktop) -->
        <nav class="nav-links-center">
          <!-- Customer Links -->
          <ng-container *ngIf="authService.getRole() === 'CUSTOMER'">
            <a routerLink="/customer/home" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>Dashboard</span>
            </a>

            <a routerLink="/customer/booking" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
              <span>Book Parcel</span>
            </a>

            <a routerLink="/customer/tracking" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <span>Live Tracking</span>
            </a>

            <a routerLink="/customer/bookings" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/></svg>
              <span>Shipment Ledger</span>
            </a>

            <a routerLink="/customer/support" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
              <span>Support</span>
            </a>
          </ng-container>

          <!-- Officer Links -->
          <ng-container *ngIf="authService.getRole() === 'OFFICER'">
            <a routerLink="/officer/home" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
              <span>Ops Hub</span>
            </a>

            <a routerLink="/officer/booking" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
              <span>Book for Customer</span>
            </a>

            <a routerLink="/officer/tracking" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <span>Global Search</span>
            </a>

            <a routerLink="/officer/delivery-status" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
              <span>Milestones</span>
            </a>

            <a routerLink="/officer/pickup-schedule" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <span>Schedule</span>
            </a>

            <a routerLink="/officer/all-bookings" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/></svg>
              <span>Master Registry</span>
            </a>

            <a routerLink="/officer/feedback" routerLinkActive="active" class="nav-pill">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>QA Reviews</span>
            </a>
          </ng-container>
        </nav>

        <!-- Right: Utility Dock & Profile -->
        <div class="utility-dock">
          <!-- Theme Switcher -->
          <button class="theme-toggle-btn theme-icon-btn" (click)="themeService.toggleTheme()" [title]="themeService.isDark() ? 'Switch to Light Mode' : 'Switch to Dark Mode'">
            <svg *ngIf="themeService.isDark()" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
            <svg *ngIf="!themeService.isDark()" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </button>

          <!-- User Identity Pill -->
          <div class="user-identity-pill">
            <div class="user-avatar-mini">{{ getUserInitial() }}</div>
            <div class="user-meta-mini">
              <span class="user-name-mini" [title]="authService.getName()">{{ authService.getName() || 'User' }}</span>
              <span class="user-id-mini font-mono">{{ authService.getCustomerId() }}</span>
            </div>
          </div>

          <!-- Sign Out Button -->
          <button class="logout-icon-btn" (click)="logout()" title="Sign Out">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>

          <!-- Mobile Hamburger Toggle -->
          <button class="mobile-menu-toggle" (click)="toggleMobileMenu()" aria-label="Toggle navigation drawer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Full-Screen / Slide Drawer for Mobile -->
    <div class="drawer-backdrop" *ngIf="mobileMenuOpen" (click)="closeMobileMenu()"></div>

    <div class="mobile-drawer" [class.open]="mobileMenuOpen">
      <div class="drawer-header">
        <div class="brand-link">
          <div class="brand-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(20, 184, 166, 0.25)"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
          </div>
          <div class="brand-meta">
            <span class="brand-title">VOYAGR</span>
            <span class="brand-sub">Navigation Drawer</span>
          </div>
        </div>
        <button class="drawer-close-btn" (click)="closeMobileMenu()">✕</button>
      </div>

      <!-- Mobile User Summary -->
      <div class="drawer-user-card">
        <div class="user-avatar-mini" style="width: 36px; height: 36px;">{{ getUserInitial() }}</div>
        <div>
          <div style="font-weight: 700; color: var(--text-primary);">{{ authService.getName() }}</div>
          <div class="font-mono" style="font-size: 11.5px; color: var(--text-muted);">{{ authService.getCustomerId() }} • {{ authService.getRole() }}</div>
        </div>
      </div>

      <div class="drawer-links-scroll">
        <!-- Customer Mobile Links -->
        <ng-container *ngIf="authService.getRole() === 'CUSTOMER'">
          <a routerLink="/customer/home" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>🏠 Dashboard</span>
          </a>
          <a routerLink="/customer/booking" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>📦 Book New Parcel</span>
          </a>
          <a routerLink="/customer/tracking" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>🛰️ Live Tracking</span>
          </a>
          <a routerLink="/customer/bookings" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>📋 Shipment Ledger</span>
          </a>
          <a routerLink="/customer/feedback" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>★ Rate Delivered Parcel</span>
          </a>
          <a routerLink="/customer/cancel" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>✕ Cancel Shipment</span>
          </a>
          <a routerLink="/customer/support" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>🎧 Customer Support</span>
          </a>
        </ng-container>

        <!-- Officer Mobile Links -->
        <ng-container *ngIf="authService.getRole() === 'OFFICER'">
          <a routerLink="/officer/home" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>⚡ Operations Hub</span>
          </a>
          <a routerLink="/officer/booking" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>📝 Book for Customer</span>
          </a>
          <a routerLink="/officer/tracking" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>🔍 Global Tracking Search</span>
          </a>
          <a routerLink="/officer/delivery-status" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>🚚 Update Milestones</span>
          </a>
          <a routerLink="/officer/pickup-schedule" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>📅 Pickup & Drop Schedule</span>
          </a>
          <a routerLink="/officer/all-bookings" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>📊 Master Bookings Database</span>
          </a>
          <a routerLink="/officer/feedback" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>★ QA & Feedback Reviews</span>
          </a>
          <a routerLink="/officer/cancel" routerLinkActive="active" (click)="closeMobileMenu()" class="drawer-link">
            <span>✕ Officer Cancellation Desk</span>
          </a>
        </ng-container>
      </div>

      <div class="drawer-footer">
        <button class="btn btn-secondary btn-block" (click)="themeService.toggleTheme()">
          {{ themeService.isDark() ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode' }}
        </button>
        <button class="btn btn-outline-danger btn-block" (click)="logout()" style="margin-top: 8px;">
          Sign Out of Account
        </button>
      </div>
    </div>
  `,
  styles: [`
    .command-bar {
      position: sticky;
      top: 0;
      left: 0;
      right: 0;
      height: 72px;
      background: var(--glass-bg);
      backdrop-filter: blur(var(--glass-blur));
      -webkit-backdrop-filter: blur(var(--glass-blur));
      border-bottom: 1px solid var(--border-default);
      z-index: 1000;
      transition: background-color var(--transition-normal), border-color var(--transition-normal);
    }

    .command-container {
      max-width: 1360px;
      margin: 0 auto;
      height: 100%;
      padding: 0 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    /* Brand Section */
    .brand-section {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-shrink: 0;
    }

    .brand-link {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
    }

    .brand-badge {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, #0d9488 0%, #14b8a6 50%, #06b6d4 100%);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(20, 184, 166, 0.35);
    }

    .brand-meta {
      display: flex;
      flex-direction: column;
    }

    .brand-title-wrap {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .brand-title {
      font-family: var(--font-heading);
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: var(--text-primary);
      line-height: 1.1;
    }

    .brand-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--primary);
      box-shadow: 0 0 8px var(--primary);
    }

    .brand-sub {
      font-size: 9.5px;
      color: var(--text-muted);
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-top: 1px;
    }

    .role-capsule {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .role-capsule.role-customer {
      background: var(--primary-subtle);
      border: 1px solid var(--primary-border);
      color: var(--primary);
    }

    .role-capsule.role-officer {
      background: var(--cyan-bg);
      border: 1px solid var(--cyan-border);
      color: var(--cyan);
    }

    .pulse-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
      box-shadow: 0 0 6px currentColor;
    }

    /* Center Nav Links */
    .nav-links-center {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      padding: 4px 0;
    }

    .nav-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 13px;
      border-radius: var(--radius-full);
      color: var(--text-secondary);
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      transition: all var(--transition-fast);
      white-space: nowrap;
      border: 1px solid transparent;
    }

    .nav-pill:hover {
      background: var(--bg-surface-raised);
      color: var(--text-primary);
    }

    .nav-pill.active {
      background: var(--primary-subtle);
      border-color: var(--primary-border);
      color: var(--primary);
      font-weight: 700;
      box-shadow: 0 2px 8px var(--primary-glow);
    }

    /* Right Utility Dock */
    .utility-dock {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .user-identity-pill {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 12px 4px 5px;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-full);
    }

    .user-avatar-mini {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary) 0%, #06b6d4 100%);
      color: #fff;
      font-weight: 800;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .user-meta-mini {
      display: flex;
      flex-direction: column;
      line-height: 1.15;
    }

    .user-name-mini {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-primary);
      max-width: 100px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-id-mini {
      font-size: 10px;
      color: var(--text-muted);
      font-weight: 600;
    }

    .logout-icon-btn {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-full);
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      color: var(--text-muted);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .logout-icon-btn:hover {
      background: var(--danger-bg);
      border-color: var(--danger-border);
      color: var(--danger);
      transform: translateY(-1px);
    }

    .mobile-menu-toggle {
      display: none;
      width: 38px;
      height: 38px;
      border-radius: var(--radius-md);
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      color: var(--text-primary);
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    /* Mobile Drawer */
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(4px);
      z-index: 1100;
    }

    .mobile-drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 320px;
      max-width: 85vw;
      background: var(--bg-surface);
      border-left: 1px solid var(--border-default);
      z-index: 1200;
      display: flex;
      flex-direction: column;
      transform: translateX(100%);
      transition: transform var(--transition-normal);
      box-shadow: var(--shadow-xl);
    }

    .mobile-drawer.open {
      transform: translateX(0);
    }

    .drawer-header {
      padding: 20px;
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .drawer-close-btn {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .drawer-user-card {
      padding: 16px 20px;
      background: var(--bg-surface-raised);
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .drawer-links-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 16px 14px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .drawer-link {
      padding: 11px 14px;
      border-radius: var(--radius-md);
      color: var(--text-secondary);
      font-size: 13.5px;
      font-weight: 600;
      text-decoration: none;
      transition: all var(--transition-fast);
    }

    .drawer-link:hover, .drawer-link.active {
      background: var(--primary-subtle);
      color: var(--primary);
    }

    .drawer-footer {
      padding: 16px 20px;
      border-top: 1px solid var(--border-subtle);
      background: var(--bg-surface-raised);
    }

    @media (max-width: 1024px) {
      .nav-links-center, .user-identity-pill, .logout-icon-btn {
        display: none;
      }
      .mobile-menu-toggle {
        display: flex;
      }
    }
  `]
})
export class NavbarComponent {
  mobileMenuOpen = false;

  constructor(
    public authService: AuthService,
    public themeService: ThemeService,
    private router: Router
  ) {}

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  getUserInitial(): string {
    const name = this.authService.getName();
    return name ? name.charAt(0).toUpperCase() : 'U';
  }

  logout(): void {
    this.closeMobileMenu();
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
