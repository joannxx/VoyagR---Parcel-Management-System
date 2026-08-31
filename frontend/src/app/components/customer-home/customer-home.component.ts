import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Booking } from '../../models/models';

@Component({
  selector: 'app-customer-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  template: `
    <div class="page-container">
      <app-navbar></app-navbar>
      
      <main class="main-content">
        <!-- Dashboard Welcome Banner -->
        <div class="welcome-banner card">
          <div class="welcome-left">
            <div class="greeting-pill">
              <span class="pulse-dot"></span>
              Customer Portal
            </div>
            <h1>Welcome back, {{ authService.getName() }}</h1>
            <p>Monitor your active consignments, book new parcel deliveries, track real-time milestones, and access tax invoices.</p>
          </div>

          <div class="welcome-stats">
            <div class="welcome-stat-box">
              <span class="stat-num">{{ recentBookings.length }}</span>
              <span class="stat-lbl">Total Orders</span>
            </div>
            <div class="welcome-stat-box">
              <span class="stat-num text-info">{{ getActiveCount() }}</span>
              <span class="stat-lbl">Active & In Transit</span>
            </div>
            <div class="welcome-stat-box">
              <span class="stat-num text-success">{{ getDeliveredCount() }}</span>
              <span class="stat-lbl">Delivered</span>
            </div>
          </div>
        </div>

        <!-- Active Consignment Radar (Highlights current live shipment) -->
        <div *ngIf="getActiveShipment()" class="radar-card card">
          <div class="radar-header">
            <div class="radar-tag">
              <span class="pulse-dot"></span>
              LIVE ACTIVE CONSIGNMENT RADAR
            </div>
            <div class="radar-ref font-mono">
              <strong>{{ getActiveShipment()?.bookingId }}</strong>
            </div>
          </div>

          <div class="radar-body">
            <div class="radar-route-grid">
              <div class="route-node">
                <span class="node-label">SENDER ORIGIN</span>
                <strong>{{ getActiveShipment()?.senderName }}</strong>
                <span class="node-sub">{{ getActiveShipment()?.senderAddress }}</span>
              </div>

              <div class="route-transit-bar">
                <div class="transit-line">
                  <div class="transit-glow-pulse"></div>
                </div>
                <span class="transit-badge">{{ getActiveShipment()?.parcelDeliveryType }} • {{ getActiveShipment()?.status }}</span>
              </div>

              <div class="route-node">
                <span class="node-label">DESTINATION</span>
                <strong>{{ getActiveShipment()?.receiverName }}</strong>
                <span class="node-sub">{{ getActiveShipment()?.receiverAddress }} (PIN: {{ getActiveShipment()?.receiverPin }})</span>
              </div>
            </div>

            <div class="radar-cta">
              <a [routerLink]="'/customer/tracking'" class="btn btn-primary btn-sm">
                Open Live Waypoint Telemetry →
              </a>
            </div>
          </div>
        </div>

        <!-- Quick Action Cards -->
        <div class="actions-grid">
          <a routerLink="/customer/booking" class="action-tile card">
            <div class="tile-icon-box primary">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
              </svg>
            </div>
            <div class="tile-content">
              <h3>Book New Parcel</h3>
              <p>Calculate live quote and request doorstep courier pickup</p>
            </div>
            <div class="tile-arrow">→</div>
          </a>

          <a routerLink="/customer/tracking" class="action-tile card">
            <div class="tile-icon-box info">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </div>
            <div class="tile-content">
              <h3>Live Tracking</h3>
              <p>7-stage milestone timeline and status telemetry</p>
            </div>
            <div class="tile-arrow">→</div>
          </a>

          <a routerLink="/customer/bookings" class="action-tile card">
            <div class="tile-icon-box success">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M14 8H8"/><path d="M16 12H8"/><path d="M13 16H8"/>
              </svg>
            </div>
            <div class="tile-content">
              <h3>My Shipments</h3>
              <p>View complete ledger, export reports, and rate delivery</p>
            </div>
            <div class="tile-arrow">→</div>
          </a>

          <a routerLink="/customer/support" class="action-tile card">
            <div class="tile-icon-box purple">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>
              </svg>
            </div>
            <div class="tile-content">
              <h3>Customer Support</h3>
              <p>24/7 priority desk, ticket queries, and logistics FAQs</p>
            </div>
            <div class="tile-arrow">→</div>
          </a>
        </div>

        <!-- Recent Shipments Table Section -->
        <div class="recent-section card">
          <div class="section-card-header">
            <div>
              <h2>Recent Shipments</h2>
              <p>Latest consignments booked under Customer ID: <strong class="font-mono">{{ authService.getCustomerId() }}</strong></p>
            </div>
            <a routerLink="/customer/bookings" class="btn btn-secondary btn-sm">
              View All Shipments →
            </a>
          </div>

          <div *ngIf="loading" class="loading-spinner">
            <div class="spinner"></div>
          </div>

          <div *ngIf="!loading && recentBookings.length === 0" class="empty-state">
            <div class="empty-icon-box">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="m7.5 4.27 9 5.15"/>
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
                <path d="m3.3 7 8.7 5 8.7-5"/>
                <path d="M12 22V12"/>
              </svg>
            </div>
            <h3>No shipments booked yet</h3>
            <p>Ready to ship your first package? Book your parcel delivery in just 2 minutes with instant rate calculation.</p>
            <a routerLink="/customer/booking" class="btn btn-primary" style="margin-top: 16px;">
              Book First Parcel →
            </a>
          </div>

          <div class="table-container" *ngIf="!loading && recentBookings.length > 0">
            <table>
              <thead>
                <tr>
                  <th>Booking Reference</th>
                  <th>Consignee / Destination</th>
                  <th>Booking Date</th>
                  <th>Delivery Mode</th>
                  <th>Service Cost</th>
                  <th>Shipment Status</th>
                  <th style="text-align: right;">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let b of recentBookings">
                  <td>
                    <strong class="font-mono text-primary">{{ b.bookingId }}</strong>
                  </td>
                  <td>
                    <div><strong>{{ b.receiverName }}</strong></div>
                    <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">{{ b.receiverAddress }}</div>
                  </td>
                  <td>{{ b.bookingDate }}</td>
                  <td>
                    <span style="font-size: 12.5px; font-weight: 500;">{{ b.parcelDeliveryType }}</span>
                  </td>
                  <td><strong class="font-mono">₹{{ b.parcelServiceCost }}</strong></td>
                  <td>
                    <span class="badge" [ngClass]="'badge-' + b.status.toLowerCase().replace(' ', '')">
                      {{ b.status }}
                    </span>
                  </td>
                  <td style="text-align: right;">
                    <div style="display: inline-flex; gap: 8px; justify-content: flex-end;">
                      <a [routerLink]="'/customer/invoice/' + b.bookingId" class="btn btn-secondary btn-sm" title="View Tax Invoice">
                        Invoice
                      </a>
                      <a *ngIf="b.status === 'New'" [routerLink]="'/customer/payment/' + b.bookingId" class="btn btn-primary btn-sm">
                        Pay ₹{{ b.parcelServiceCost }}
                      </a>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .welcome-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 32px;
      margin-bottom: 24px;
      flex-wrap: wrap;
      gap: 24px;
      background: radial-gradient(circle at 10% 50%, var(--primary-subtle) 0%, transparent 70%), var(--bg-surface);
      border: 1px solid var(--border-default);
      box-shadow: var(--shadow-sm);
    }

    .welcome-left {
      max-width: 580px;
    }

    .greeting-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 11px;
      background: var(--primary-subtle);
      border: 1px solid var(--primary-border);
      border-radius: var(--radius-full);
      font-size: 11px;
      font-weight: 700;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 12px;
    }

    .pulse-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--primary);
      animation: pulse-dot 1.5s infinite ease-in-out;
    }

    .welcome-left h1 {
      font-size: 27px;
      font-weight: 800;
      color: var(--text-primary);
      letter-spacing: -0.03em;
      margin-bottom: 6px;
    }

    .welcome-left p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.55;
    }

    .welcome-stats {
      display: flex;
      gap: 14px;
    }

    .welcome-stat-box {
      padding: 16px 22px;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-md);
      min-width: 120px;
      text-align: center;
      transition: transform var(--transition-fast), border-color var(--transition-fast);
    }

    .welcome-stat-box:hover {
      border-color: var(--border-hover);
      transform: translateY(-2px);
    }

    .stat-num {
      display: block;
      font-family: var(--font-heading);
      font-size: 28px;
      font-weight: 800;
      color: var(--text-primary);
      line-height: 1.1;
      letter-spacing: -0.02em;
    }

    .stat-lbl {
      display: block;
      font-size: 11px;
      color: var(--text-muted);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-top: 4px;
    }

    .text-info { color: var(--info) !important; }
    .text-success { color: var(--success) !important; }

    .actions-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }

    .action-tile {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 20px 18px;
      text-decoration: none;
      transition: all var(--transition-fast);
    }

    .action-tile:hover {
      border-color: var(--border-hover);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .tile-icon-box {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .tile-icon-box.primary { background: var(--primary-subtle); border: 1px solid var(--primary-border); color: var(--primary); }
    .tile-icon-box.info { background: var(--info-bg); border: 1px solid var(--info-border); color: var(--info); }
    .tile-icon-box.success { background: var(--success-bg); border: 1px solid var(--success-border); color: var(--success); }
    .tile-icon-box.purple { background: var(--purple-bg); border: 1px solid var(--purple-border); color: var(--purple); }

    .tile-content {
      flex: 1;
      min-width: 0;
    }

    .tile-content h3 {
      font-size: 14.5px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 3px;
    }

    .tile-content p {
      font-size: 12px;
      color: var(--text-muted);
      line-height: 1.4;
    }

    .tile-arrow {
      color: var(--text-muted);
      font-size: 16px;
      transition: transform var(--transition-fast), color var(--transition-fast);
    }

    .action-tile:hover .tile-arrow {
      color: var(--primary);
      transform: translateX(3px);
    }

    .recent-section {
      padding: 26px;
    }

    .section-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .section-card-header h2 {
      font-size: 19px;
      font-weight: 800;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .section-card-header p {
      font-size: 13px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .empty-state {
      text-align: center;
      padding: 54px 20px;
    }

    .empty-icon-box {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      color: var(--text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      font-size: 17px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 6px;
    }

    .empty-state p {
      font-size: 13.5px;
      color: var(--text-secondary);
      max-width: 420px;
      margin: 0 auto;
    }

    /* Radar Card Styles */
    .radar-card {
      margin-bottom: 24px;
      padding: 24px 28px;
      background: radial-gradient(circle at 90% 50%, var(--primary-subtle) 0%, transparent 60%), var(--bg-surface);
      border: 1px solid var(--primary-border);
      box-shadow: 0 4px 20px var(--primary-glow);
    }

    .radar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border-subtle);
    }

    .radar-tag {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: var(--primary);
    }

    .radar-ref {
      font-size: 14px;
      color: var(--text-primary);
    }

    .radar-body {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
    }

    .radar-route-grid {
      display: flex;
      align-items: center;
      gap: 24px;
      flex: 1;
      min-width: 300px;
    }

    .route-node {
      display: flex;
      flex-direction: column;
      max-width: 200px;
    }

    .node-label {
      font-size: 10px;
      font-weight: 800;
      color: var(--text-muted);
      letter-spacing: 0.06em;
    }

    .node-sub {
      font-size: 11.5px;
      color: var(--text-muted);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .route-transit-bar {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }

    .transit-line {
      width: 100%;
      height: 3px;
      background: var(--border-default);
      border-radius: var(--radius-full);
      position: relative;
      overflow: hidden;
    }

    .transit-glow-pulse {
      width: 40%;
      height: 100%;
      background: linear-gradient(90deg, transparent, var(--primary), transparent);
      animation: pulse-slide 2s infinite linear;
    }

    @keyframes pulse-slide {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(250%); }
    }

    .transit-badge {
      font-size: 10.5px;
      font-weight: 700;
      color: var(--primary);
      background: var(--primary-subtle);
      padding: 2px 8px;
      border-radius: var(--radius-full);
    }

    @media (max-width: 1200px) {
      .actions-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      .actions-grid { grid-template-columns: 1fr; }
      .welcome-stats { width: 100%; justify-content: space-between; }
      .welcome-stat-box { flex: 1; }
      .radar-route-grid { flex-direction: column; align-items: flex-start; gap: 12px; }
      .route-transit-bar { width: 100%; }
    }
  `]
})
export class CustomerHomeComponent implements OnInit {
  recentBookings: Booking[] = [];
  allBookings: Booking[] = [];
  loading = true;

  constructor(public authService: AuthService, private apiService: ApiService) {}

  ngOnInit(): void {
    const custId = this.authService.getCustomerId();
    this.apiService.getCustomerBookings(custId).subscribe({
      next: (bookings) => {
        this.allBookings = bookings;
        this.recentBookings = bookings.slice(0, 6);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  getActiveShipment(): Booking | undefined {
    return this.allBookings.find(b => b.status === 'InTransit' || b.status === 'PickedUp' || b.status === 'Scheduled');
  }

  getActiveCount(): number {
    return this.allBookings.filter(b => b.status === 'InTransit' || b.status === 'PickedUp' || b.status === 'Scheduled').length;
  }

  getDeliveredCount(): number {
    return this.allBookings.filter(b => b.status === 'Delivered').length;
  }
}
