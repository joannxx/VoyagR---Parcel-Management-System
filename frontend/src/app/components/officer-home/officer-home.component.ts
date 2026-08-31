import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Booking } from '../../models/models';

@Component({
  selector: 'app-officer-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <div class="page-container">
      <app-navbar></app-navbar>

      <main class="main-content">
        <!-- Officer Terminal Header -->
        <div class="page-header">
          <div>
            <div class="terminal-badge">
              <span class="pulse-dot"></span>
              Officer Terminal & Operations Control
            </div>
            <h1>Logistics Operations Hub</h1>
            <p>System-wide consignment monitoring, carrier milestone updates, dispatch window scheduling, and customer support.</p>
          </div>

          <div class="officer-id-tag">
            <span class="tag-label">Active Terminal:</span>
            <strong class="font-mono text-primary">{{ authService.getCustomerId() }} ({{ authService.getName() }})</strong>
          </div>
        </div>

        <!-- 4 KPI Metrics Cards -->
        <div class="stats-row">
          <div class="stat-card card">
            <div class="stat-top">
              <span class="stat-title">Total Parcel Volume</span>
              <div class="stat-icon-box primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="m7.5 4.27 9 5.15"/>
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
                  <path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
                </svg>
              </div>
            </div>
            <div class="stat-value font-mono">{{ totalBookings }}</div>
            <div class="stat-footer">
              <div class="stat-progress-bar">
                <div class="stat-progress-fill primary" style="width: 100%;"></div>
              </div>
              <span class="stat-meta">100% network registry</span>
            </div>
          </div>

          <div class="stat-card card">
            <div class="stat-top">
              <span class="stat-title">Active In Transit</span>
              <div class="stat-icon-box info">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>
                </svg>
              </div>
            </div>
            <div class="stat-value font-mono text-info">{{ inTransit }}</div>
            <div class="stat-footer">
              <div class="stat-progress-bar">
                <div class="stat-progress-fill info" [style.width.%]="getPercentage(inTransit)"></div>
              </div>
              <span class="stat-meta">{{ getPercentage(inTransit) }}% active cargo load</span>
            </div>
          </div>

          <div class="stat-card card">
            <div class="stat-top">
              <span class="stat-title">Delivered Successfully</span>
              <div class="stat-icon-box success">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
            </div>
            <div class="stat-value font-mono text-success">{{ delivered }}</div>
            <div class="stat-footer">
              <div class="stat-progress-bar">
                <div class="stat-progress-fill success" [style.width.%]="getPercentage(delivered)"></div>
              </div>
              <span class="stat-meta">{{ getPercentage(delivered) }}% fulfillment rate</span>
            </div>
          </div>

          <div class="stat-card card">
            <div class="stat-top">
              <span class="stat-title">New Intake / Pending</span>
              <div class="stat-icon-box warning">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
            </div>
            <div class="stat-value font-mono text-warning">{{ newBookings }}</div>
            <div class="stat-footer">
              <div class="stat-progress-bar">
                <div class="stat-progress-fill warning" [style.width.%]="getPercentage(newBookings)"></div>
              </div>
              <span class="stat-meta">{{ getPercentage(newBookings) }}% pending dispatch</span>
            </div>
          </div>
        </div>

        <!-- Operational Action Grid -->
        <div class="section-title-bar">
          <h2>Operational Workflows</h2>
          <p>Execute core parcel logistics, carrier updates, and customer assistance tasks</p>
        </div>

        <div class="quick-actions-grid">
          <a routerLink="/officer/booking" class="action-card card">
            <div class="action-icon-box primary">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>
              </svg>
            </div>
            <div class="action-info">
              <h3>Book for Customer</h3>
              <p>Book parcel on customer behalf with verified preview and admin charge</p>
            </div>
            <span class="action-arrow">→</span>
          </a>

          <a routerLink="/officer/tracking" class="action-card card">
            <div class="action-icon-box info">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </div>
            <div class="action-info">
              <h3>Global Parcel Tracking</h3>
              <p>Search any consignment across all customer accounts in the network</p>
            </div>
            <span class="action-arrow">→</span>
          </a>

          <a routerLink="/officer/delivery-status" class="action-card card">
            <div class="action-icon-box teal">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>
              </svg>
            </div>
            <div class="action-info">
              <h3>Update Delivery Status</h3>
              <p>Advance milestone status: Picked Up, Assigned, In Transit, or Delivered</p>
            </div>
            <span class="action-arrow">→</span>
          </a>

          <a routerLink="/officer/pickup-schedule" class="action-card card">
            <div class="action-icon-box warning">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div class="action-info">
              <h3>Pickup & Drop Schedule</h3>
              <p>Reschedule courier collection time and estimated delivery windows</p>
            </div>
            <span class="action-arrow">→</span>
          </a>

          <a routerLink="/officer/bookings" class="action-card card">
            <div class="action-icon-box purple">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/>
              </svg>
            </div>
            <div class="action-info">
              <h3>All System Bookings</h3>
              <p>Multi-filter registry, review customer feedback, and export Excel ledger</p>
            </div>
            <span class="action-arrow">→</span>
          </a>

          <a routerLink="/officer/feedback" class="action-card card">
            <div class="action-icon-box amber">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>
            <div class="action-info">
              <h3>Quality Assurance QA</h3>
              <p>Inspect customer satisfaction ratings, comments, and delivery reviews</p>
            </div>
            <span class="action-arrow">→</span>
          </a>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .terminal-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 11px;
      background: var(--purple-bg);
      border: 1px solid var(--purple-border);
      border-radius: var(--radius-full);
      font-size: 11px;
      font-weight: 700;
      color: var(--purple-text);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 8px;
    }

    .pulse-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--purple);
      animation: pulse-dot 1.5s infinite ease-in-out;
    }

    .officer-id-tag {
      padding: 8px 16px;
      background: var(--bg-surface);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-md);
      font-size: 13px;
      box-shadow: var(--shadow-xs);
    }

    .tag-label {
      color: var(--text-muted);
      margin-right: 6px;
      font-weight: 500;
    }

    /* Stats Cards */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-bottom: 34px;
    }

    .stat-card {
      padding: 22px 20px;
      transition: transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast);
    }

    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
      border-color: var(--border-hover);
    }

    .stat-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
    }

    .stat-title {
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-secondary);
    }

    .stat-icon-box {
      width: 38px;
      height: 38px;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-icon-box.primary { background: var(--primary-subtle); color: var(--primary); border: 1px solid var(--primary-border); }
    .stat-icon-box.info { background: var(--info-bg); color: var(--info); border: 1px solid var(--info-border); }
    .stat-icon-box.success { background: var(--success-bg); color: var(--success); border: 1px solid var(--success-border); }
    .stat-icon-box.warning { background: var(--warning-bg); color: var(--warning); border: 1px solid var(--warning-border); }

    .stat-value {
      font-family: var(--font-heading);
      font-size: 34px;
      font-weight: 800;
      color: var(--text-primary);
      line-height: 1;
      margin-bottom: 12px;
      letter-spacing: -0.02em;
    }

    .text-info { color: var(--info) !important; }
    .text-success { color: var(--success) !important; }
    .text-warning { color: var(--warning) !important; }

    .stat-footer {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .stat-progress-bar {
      width: 100%;
      height: 4px;
      background: var(--bg-surface-raised);
      border-radius: var(--radius-full);
      overflow: hidden;
    }

    .stat-progress-fill {
      height: 100%;
      border-radius: var(--radius-full);
      transition: width 0.4s ease;
    }

    .stat-progress-fill.primary { background: var(--primary); }
    .stat-progress-fill.info { background: var(--info); }
    .stat-progress-fill.success { background: var(--success); }
    .stat-progress-fill.warning { background: var(--warning); }

    .stat-meta {
      font-size: 11.5px;
      color: var(--text-muted);
      font-weight: 500;
    }

    .section-title-bar {
      margin-bottom: 18px;
    }

    .section-title-bar h2 {
      font-size: 19px;
      font-weight: 800;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .section-title-bar p {
      font-size: 13px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    /* Actions Grid */
    .quick-actions-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }

    .action-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 22px 20px;
      text-decoration: none;
      transition: all var(--transition-fast);
    }

    .action-card:hover {
      border-color: var(--border-hover);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .action-icon-box {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .action-icon-box.primary { background: var(--primary-subtle); color: var(--primary); border: 1px solid var(--primary-border); }
    .action-icon-box.info { background: var(--info-bg); color: var(--info); border: 1px solid var(--info-border); }
    .action-icon-box.teal { background: var(--cyan-bg); color: var(--cyan); border: 1px solid var(--cyan-border); }
    .action-icon-box.warning { background: var(--warning-bg); color: var(--warning); border: 1px solid var(--warning-border); }
    .action-icon-box.purple { background: var(--purple-bg); color: var(--purple); border: 1px solid var(--purple-border); }
    .action-icon-box.amber { background: var(--warning-bg); color: var(--warning); border: 1px solid var(--warning-border); }

    .action-info {
      flex: 1;
      min-width: 0;
    }

    .action-info h3 {
      font-size: 14.5px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 3px;
    }

    .action-info p {
      font-size: 12px;
      color: var(--text-muted);
      line-height: 1.45;
    }

    .action-arrow {
      color: var(--text-muted);
      font-size: 16px;
      transition: transform var(--transition-fast), color var(--transition-fast);
    }

    .action-card:hover .action-arrow {
      color: var(--primary);
      transform: translateX(3px);
    }

    @media (max-width: 1200px) {
      .stats-row { grid-template-columns: repeat(2, 1fr); }
      .quick-actions-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      .stats-row, .quick-actions-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class OfficerHomeComponent implements OnInit {
  totalBookings = 0;
  inTransit = 0;
  delivered = 0;
  newBookings = 0;

  constructor(public authService: AuthService, private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getAllBookings().subscribe({
      next: (bookings) => {
        this.totalBookings = bookings.length;
        this.inTransit = bookings.filter(b => b.status === 'InTransit').length;
        this.delivered = bookings.filter(b => b.status === 'Delivered').length;
        this.newBookings = bookings.filter(b => b.status === 'New').length;
      },
      error: () => {}
    });
  }

  getPercentage(count: number): string {
    if (!this.totalBookings) return '0';
    return Math.round((count / this.totalBookings) * 100).toString();
  }
}
