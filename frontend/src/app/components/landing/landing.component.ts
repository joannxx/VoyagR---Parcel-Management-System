import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="landing-page">
      <!-- Top Navigation Bar -->
      <header class="top-nav">
        <div class="nav-container">
          <div class="brand">
            <div class="brand-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(20, 184, 166, 0.25)"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <div class="brand-text">
              <div class="brand-title-wrap">
                <span class="brand-name">VOYAGR</span>
                <span class="brand-dot"></span>
              </div>
              <span class="brand-desc">Logistics OS [v3.2]</span>
            </div>
          </div>

          <div class="nav-links">
            <a href="#simulator" class="nav-link">Rate Simulator</a>
            <a href="#pipeline" class="nav-link">4-Stage Pipeline</a>
            <a href="#capabilities" class="nav-link">Capabilities</a>
            <a href="#network" class="nav-link">Live Network</a>
          </div>

          <div class="nav-actions">
            <button class="theme-toggle-btn theme-icon-btn" (click)="themeService.toggleTheme()" [title]="themeService.isDark() ? 'Switch to Light Mode' : 'Switch to Dark Mode'">
              <svg *ngIf="themeService.isDark()" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
              <svg *ngIf="!themeService.isDark()" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </button>
            <a routerLink="/login" class="btn btn-secondary">Sign In</a>
            <a routerLink="/register" class="btn btn-primary">Create Free Account →</a>
          </div>
        </div>
      </header>

      <!-- Hero Section with Dual-Pane Composition -->
      <section class="hero-section">
        <div class="hero-container">
          <!-- Left Column: Vision & Action -->
          <div class="hero-left">
            <div class="hero-badge">
              <span class="pulse-dot"></span>
              <span>Autonomous Parcel & Freight Infrastructure</span>
            </div>

            <h1 class="hero-title">
              The Intelligent <br>
              <span class="highlight-text">Logistics OS</span> for <br>
              Modern Freight.
            </h1>

            <p class="hero-subtitle">
              Engineered for high-volume domestic consignments, algorithmic weight tariffs, live 7-stage GPS waypoint telemetry, and instant GSTIN tax invoicing.
            </p>

            <div class="hero-actions-row">
              <a routerLink="/login" class="btn btn-primary btn-lg">
                <span>Launch Customer Portal</span>
                <span class="btn-arrow">→</span>
              </a>
              <a routerLink="/login" class="btn btn-secondary btn-lg">
                <span>Officer Terminal 🛡️</span>
              </a>
            </div>

            <!-- Quick Telemetry Search Bar -->
            <div class="quick-telemetry-box">
              <div class="telemetry-input-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                </svg>
                <input 
                  type="text" 
                  [(ngModel)]="quickTrackingId" 
                  placeholder="Enter Booking ID (e.g. BKG00001)..." 
                  class="font-mono"
                  (keyup.enter)="quickTrack()"
                />
                <button type="button" class="telemetry-btn" (click)="quickTrack()">
                  Track
                </button>
              </div>

              <div class="telemetry-chips">
                <span class="chip-lbl">Try Sample ID:</span>
                <button type="button" class="id-chip font-mono" (click)="setSampleId('BKG00001')">BKG00001</button>
                <button type="button" class="id-chip font-mono" (click)="setSampleId('BKG00002')">BKG00002</button>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive Live Route & Rate Simulator Widget -->
          <div class="hero-right" id="simulator">
            <div class="simulator-card card">
              <div class="simulator-header">
                <div class="simulator-tag">
                  <span class="pulse-dot"></span>
                  LIVE LOGISTICS & TARIFF SIMULATOR
                </div>
                <span class="sim-pill">Instant Math Engine</span>
              </div>

              <!-- Interactive Simulator Controls -->
              <div class="simulator-body">
                <!-- Weight Slider -->
                <div class="sim-control-group">
                  <div class="sim-label-row">
                    <label>Consignment Weight (in Grams)</label>
                    <strong class="font-mono text-primary">{{ simWeight }}g ({{ (simWeight / 1000).toFixed(1) }} kg)</strong>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="10000" 
                    step="100" 
                    [(ngModel)]="simWeight" 
                    class="sim-slider"
                    (input)="calculateSim()"
                  />
                  <div class="slider-ticks">
                    <span>100g</span>
                    <span>2.5 kg</span>
                    <span>5 kg</span>
                    <span>10 kg</span>
                  </div>
                </div>

                <!-- Speed Selection -->
                <div class="sim-control-group">
                  <label class="sim-label">Delivery Speed Tier</label>
                  <div class="sim-toggle-grid">
                    <button 
                      type="button" 
                      class="sim-toggle-btn" 
                      [class.active]="simSpeed === 'Standard'"
                      (click)="setSimSpeed('Standard')"
                    >
                      <span>🚚 Standard (₹30)</span>
                      <small>3–5 Days</small>
                    </button>

                    <button 
                      type="button" 
                      class="sim-toggle-btn" 
                      [class.active]="simSpeed === 'Express'"
                      (click)="setSimSpeed('Express')"
                    >
                      <span>✈️ Express (₹80)</span>
                      <small>1–2 Days</small>
                    </button>

                    <button 
                      type="button" 
                      class="sim-toggle-btn" 
                      [class.active]="simSpeed === 'Same-Day'"
                      (click)="setSimSpeed('Same-Day')"
                    >
                      <span>⚡ Rush (₹150)</span>
                      <small>&lt; 12 Hours</small>
                    </button>
                  </div>
                </div>

                <!-- Packaging Selection -->
                <div class="sim-control-group">
                  <label class="sim-label">Packaging Tier</label>
                  <div class="sim-toggle-grid packing-2col">
                    <button 
                      type="button" 
                      class="sim-toggle-btn" 
                      [class.active]="simPack === 'Basic'"
                      (click)="setSimPack('Basic')"
                    >
                      <span>📦 Standard Box</span>
                      <small>₹10.00</small>
                    </button>

                    <button 
                      type="button" 
                      class="sim-toggle-btn" 
                      [class.active]="simPack === 'Premium'"
                      (click)="setSimPack('Premium')"
                    >
                      <span>🛡️ Bubble Shield</span>
                      <small>₹30.00</small>
                    </button>
                  </div>
                </div>

                <!-- Live Calculated Cost Telemetry Box -->
                <div class="sim-result-box">
                  <div class="sim-row">
                    <span>Base Tariff + Weight (₹0.02/g)</span>
                    <span class="font-mono">₹50 + ₹{{ (0.02 * simWeight).toFixed(2) }}</span>
                  </div>
                  <div class="sim-row">
                    <span>Speed ({{ simSpeed }}) + Pack</span>
                    <span class="font-mono">₹{{ getSimSpeedFee() }} + ₹{{ getSimPackFee() }}</span>
                  </div>
                  <div class="sim-row">
                    <span>5% GST Tax</span>
                    <span class="font-mono">₹{{ getSimGst() }}</span>
                  </div>
                  <div class="sim-row total-row">
                    <span>Estimated Total</span>
                    <strong class="font-mono text-success sim-total-val">₹{{ getSimTotal() }}</strong>
                  </div>
                </div>

                <a routerLink="/login" class="btn btn-primary btn-block sim-cta-btn">
                  Book This Shipment Now →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4-Stage Delivery Pipeline Matrix -->
      <section class="lifecycle-section" id="pipeline">
        <div class="section-container">
          <div class="section-header text-center">
            <span class="section-tag">End-to-End Orchestration</span>
            <h2>Seamless 4-Stage Delivery Pipeline</h2>
            <p>From initial tariff calculation to verified recipient handover, every milestone is synchronized with absolute precision.</p>
          </div>

          <div class="pipeline-grid">
            <div class="pipeline-card card">
              <div class="step-badge">Stage 01</div>
              <div class="step-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M16 16h6"/><path d="M19 13v6"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
                </svg>
              </div>
              <h3>Instant Booking</h3>
              <p>Configure weight, select speed (Standard, Express, Same-Day), and choose eco packaging with instant GST tax calculation.</p>
              <div class="step-metric">SLA: Instant Quote</div>
            </div>

            <div class="pipeline-card card">
              <div class="step-badge">Stage 02</div>
              <div class="step-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h3>Scheduled Pickup</h3>
              <p>Automated officer dispatch and verified doorstep collection window synchronization aligned with customer availability.</p>
              <div class="step-metric">Window: &lt; 2 Hours</div>
            </div>

            <div class="pipeline-card card">
              <div class="step-badge">Stage 03</div>
              <div class="step-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>
                </svg>
              </div>
              <h3>Hub Transit</h3>
              <p>Multi-checkpoint telemetry, sortation terminal scanning, and continuous route optimization in real-time.</p>
              <div class="step-metric">Telemetry: Live GPS</div>
            </div>

            <div class="pipeline-card card">
              <div class="step-badge">Stage 04</div>
              <div class="step-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3>Verified Delivery</h3>
              <p>Secure recipient handover, automated tax invoice generation, and verified customer satisfaction rating.</p>
              <div class="step-metric">Handover: 100% Insured</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Enterprise Capabilities Bento Grid -->
      <section class="features-section" id="capabilities">
        <div class="section-container">
          <div class="section-header">
            <span class="section-tag">Enterprise Capabilities</span>
            <h2>Designed for Senders, Built for Officers</h2>
            <p>Everything you need for mission-critical parcel logistics in a single unified interface.</p>
          </div>

          <div class="bento-grid">
            <div class="card bento-card bento-wide">
              <div class="bento-icon-box primary">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
              <h3>Algorithmic Pricing Engine</h3>
              <p>Transparent pricing with automatic weight tariffs (₹0.02/g), delivery speed surcharges (Standard ₹30 / Express ₹80 / Same-Day ₹150), packing tiers, and 5% GST itemization.</p>
              <div class="formula-pill font-mono">
                Subtotal = ₹50 + (0.02 × grams) + Speed + Pack
              </div>
            </div>

            <div class="card bento-card">
              <div class="bento-icon-box info">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
                </svg>
              </div>
              <h3>256-Bit Payment Gateway</h3>
              <p>Instant virtual card processing with tokenized transaction receipts and encrypted checkout authorization.</p>
            </div>

            <div class="card bento-card">
              <div class="bento-icon-box success">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                </svg>
              </div>
              <h3>GSTIN Compliant Invoices</h3>
              <p>One-click PDF and text export of official Tax Invoices & Bills of Lading with itemized fees and audit trails.</p>
            </div>

            <div class="card bento-card bento-wide">
              <div class="bento-icon-box purple">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>
                </svg>
              </div>
              <h3>Officer Command Hub & Telemetry Desk</h3>
              <p>Dedicated officer operations terminal for system-wide consignment lookups, carrier milestone state transitions, customer desk bookings, and dispatch window synchronization.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Real-Time Metrics Ribbon -->
      <section class="metrics-section" id="network">
        <div class="section-container">
          <div class="metrics-grid">
            <div class="metric-card">
              <span class="metric-number">99.98%</span>
              <span class="metric-label">On-Time Carrier SLA</span>
            </div>
            <div class="metric-card">
              <span class="metric-number">2.4M+</span>
              <span class="metric-label">Parcels Handled</span>
            </div>
            <div class="metric-card">
              <span class="metric-number">120+</span>
              <span class="metric-label">Active Hub Nodes</span>
            </div>
            <div class="metric-card">
              <span class="metric-number">4.9 ★</span>
              <span class="metric-label">Customer Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Bottom Conversion Card -->
      <section class="cta-section">
        <div class="section-container">
          <div class="cta-card card text-center">
            <h2>Ready to Transform Your Logistics Workflow?</h2>
            <p>Join thousands of customers and enterprise officers managing reliable, on-time parcel logistics on Voyagr.</p>
            <div class="cta-buttons">
              <a routerLink="/register" class="btn btn-primary btn-lg">Create Free Account →</a>
              <a routerLink="/login" class="btn btn-secondary btn-lg">Sign In to Dashboard</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="landing-footer">
        <div class="section-container footer-content">
          <div class="footer-brand">
            <div class="brand">
              <div class="brand-badge" style="width: 32px; height: 32px;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(20, 184, 166, 0.25)"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                </svg>
              </div>
              <span class="brand-name" style="font-size: 16px;">VOYAGR</span>
            </div>
            <p class="footer-desc">Next-Generation Autonomous Parcel & Freight Management System.</p>
          </div>

          <div class="footer-meta">
            <span>© 2026 Voyagr Logistics Inc. All rights reserved.</span>
            <span class="ssl-badge">🔒 256-Bit SSL Encrypted Enterprise Infrastructure</span>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .landing-page {
      min-height: 100vh;
      background-color: var(--bg-app);
      color: var(--text-primary);
    }

    /* Top Nav */
    .top-nav {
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
    }

    .nav-container {
      max-width: 1360px;
      margin: 0 auto;
      height: 100%;
      padding: 0 28px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }

    .brand {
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
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(20, 184, 166, 0.35);
    }

    .brand-text {
      display: flex;
      flex-direction: column;
    }

    .brand-title-wrap {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .brand-name {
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

    .brand-desc {
      font-size: 9.5px;
      color: var(--text-muted);
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-top: 1px;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .nav-link {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--text-secondary);
      transition: color var(--transition-fast);
    }

    .nav-link:hover {
      color: var(--primary);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    /* Hero Section */
    .hero-section {
      padding: 60px 24px 80px;
      max-width: 1360px;
      margin: 0 auto;
    }

    .hero-container {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 48px;
      align-items: center;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      background: var(--primary-subtle);
      border: 1px solid var(--primary-border);
      border-radius: var(--radius-full);
      font-size: 11.5px;
      font-weight: 700;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 20px;
    }

    .pulse-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--primary);
      box-shadow: 0 0 6px var(--primary);
      animation: pulse-dot 1.5s infinite ease-in-out;
    }

    .hero-title {
      font-size: 48px;
      font-weight: 800;
      line-height: 1.12;
      letter-spacing: -0.035em;
      color: var(--text-primary);
      margin-bottom: 18px;
    }

    .highlight-text {
      background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-subtitle {
      font-size: 16px;
      color: var(--text-secondary);
      line-height: 1.6;
      max-width: 540px;
      margin-bottom: 28px;
    }

    .hero-actions-row {
      display: flex;
      gap: 14px;
      margin-bottom: 32px;
      flex-wrap: wrap;
    }

    .btn-arrow {
      margin-left: 6px;
      transition: transform var(--transition-fast);
    }

    .btn:hover .btn-arrow {
      transform: translateX(4px);
    }

    /* Quick Telemetry Box */
    .quick-telemetry-box {
      max-width: 480px;
      padding: 16px;
      background: var(--bg-surface);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
    }

    .telemetry-input-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-md);
      padding: 6px 8px 6px 12px;
    }

    .telemetry-input-wrap input {
      flex: 1;
      background: transparent;
      border: none;
      color: var(--text-primary);
      font-size: 13px;
      outline: none;
    }

    .telemetry-btn {
      padding: 7px 16px;
      background: var(--primary);
      color: #fff;
      border: none;
      border-radius: var(--radius-sm);
      font-weight: 700;
      font-size: 12.5px;
      cursor: pointer;
      transition: background var(--transition-fast);
    }

    .telemetry-btn:hover {
      background: var(--primary-hover);
    }

    .telemetry-chips {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 10px;
    }

    .chip-lbl {
      font-size: 11px;
      color: var(--text-muted);
      font-weight: 600;
    }

    .id-chip {
      padding: 3px 8px;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-xs);
      font-size: 11px;
      color: var(--primary);
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .id-chip:hover {
      border-color: var(--primary-border);
      background: var(--primary-subtle);
    }

    /* Simulator Card */
    .simulator-card {
      padding: 28px;
      background: radial-gradient(circle at 85% 15%, var(--primary-subtle) 0%, transparent 60%), var(--bg-surface);
      border: 1px solid var(--primary-border);
      box-shadow: var(--shadow-lg);
    }

    .simulator-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border-subtle);
    }

    .simulator-tag {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: var(--primary);
    }

    .sim-pill {
      font-size: 10.5px;
      font-weight: 700;
      padding: 2px 8px;
      background: var(--bg-surface-raised);
      border-radius: var(--radius-full);
      color: var(--text-muted);
    }

    .sim-control-group {
      margin-bottom: 18px;
    }

    .sim-label-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
      font-size: 12.5px;
      font-weight: 600;
    }

    .sim-label {
      display: block;
      font-size: 12.5px;
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--text-secondary);
    }

    .sim-slider {
      width: 100%;
      height: 6px;
      border-radius: 3px;
      background: var(--border-default);
      accent-color: var(--primary);
      cursor: pointer;
    }

    .slider-ticks {
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .sim-toggle-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }

    .sim-toggle-grid.packing-2col {
      grid-template-columns: repeat(2, 1fr);
    }

    .sim-toggle-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 8px 10px;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-md);
      cursor: pointer;
      transition: all var(--transition-fast);
      text-align: center;
    }

    .sim-toggle-btn span {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .sim-toggle-btn small {
      font-size: 10px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .sim-toggle-btn.active {
      background: var(--primary-subtle);
      border-color: var(--primary);
      box-shadow: 0 0 10px var(--primary-glow);
    }

    .sim-toggle-btn.active span {
      color: var(--primary);
    }

    .sim-result-box {
      margin-top: 20px;
      padding: 14px 16px;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-md);
    }

    .sim-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-secondary);
      margin-bottom: 6px;
    }

    .sim-row.total-row {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid var(--border-subtle);
      font-size: 14px;
      font-weight: 800;
      color: var(--text-primary);
      margin-bottom: 0;
    }

    .sim-total-val {
      font-size: 18px;
    }

    .sim-cta-btn {
      margin-top: 16px;
      padding: 12px;
      font-weight: 700;
    }

    /* Section Shared */
    .section-container {
      max-width: 1360px;
      margin: 0 auto;
      padding: 0 28px;
    }

    .section-header {
      margin-bottom: 48px;
    }

    .section-header.text-center {
      text-align: center;
    }

    .section-tag {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--primary);
      margin-bottom: 8px;
    }

    .section-header h2 {
      font-size: 32px;
      font-weight: 800;
      letter-spacing: -0.03em;
      color: var(--text-primary);
      margin-bottom: 8px;
    }

    .section-header p {
      font-size: 15px;
      color: var(--text-secondary);
      max-width: 620px;
      margin: 0 auto;
    }

    /* Lifecycle Pipeline */
    .lifecycle-section {
      padding: 80px 0;
      border-top: 1px solid var(--border-subtle);
    }

    .pipeline-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .pipeline-card {
      padding: 28px 24px;
      display: flex;
      flex-direction: column;
    }

    .step-badge {
      font-size: 10.5px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--primary);
      margin-bottom: 16px;
    }

    .step-icon {
      width: 46px;
      height: 46px;
      border-radius: var(--radius-md);
      background: var(--primary-subtle);
      border: 1px solid var(--primary-border);
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 18px;
    }

    .pipeline-card h3 {
      font-size: 18px;
      font-weight: 800;
      margin-bottom: 8px;
      color: var(--text-primary);
    }

    .pipeline-card p {
      font-size: 13.5px;
      color: var(--text-secondary);
      line-height: 1.5;
      flex: 1;
      margin-bottom: 18px;
    }

    .step-metric {
      font-size: 12px;
      font-weight: 700;
      color: var(--primary);
      padding-top: 12px;
      border-top: 1px solid var(--border-subtle);
    }

    /* Bento Grid */
    .features-section {
      padding: 80px 0;
      border-top: 1px solid var(--border-subtle);
    }

    .bento-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .bento-card {
      padding: 32px 28px;
    }

    .bento-wide {
      grid-column: span 2;
    }

    .bento-icon-box {
      width: 48px;
      height: 48px;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 20px;
    }

    .bento-icon-box.primary { background: var(--primary-subtle); color: var(--primary); border: 1px solid var(--primary-border); }
    .bento-icon-box.info { background: var(--info-bg); color: var(--info); border: 1px solid var(--info-border); }
    .bento-icon-box.success { background: var(--success-bg); color: var(--success); border: 1px solid var(--success-border); }
    .bento-icon-box.purple { background: var(--purple-bg); color: var(--purple); border: 1px solid var(--purple-border); }

    .bento-card h3 {
      font-size: 20px;
      font-weight: 800;
      margin-bottom: 10px;
      color: var(--text-primary);
    }

    .bento-card p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.55;
    }

    .formula-pill {
      display: inline-block;
      margin-top: 16px;
      padding: 6px 12px;
      background: var(--bg-surface-raised);
      border: 1px solid var(--border-default);
      border-radius: var(--radius-sm);
      font-size: 12px;
      color: var(--primary);
    }

    /* Metrics Section */
    .metrics-section {
      padding: 60px 0;
      background: var(--bg-surface-raised);
      border-top: 1px solid var(--border-default);
      border-bottom: 1px solid var(--border-default);
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      text-align: center;
    }

    .metric-number {
      display: block;
      font-family: var(--font-heading);
      font-size: 40px;
      font-weight: 800;
      color: var(--text-primary);
      letter-spacing: -0.03em;
    }

    .metric-label {
      font-size: 13px;
      color: var(--text-muted);
      font-weight: 600;
      margin-top: 4px;
    }

    /* CTA Section */
    .cta-section {
      padding: 80px 0;
    }

    .cta-card {
      padding: 56px 32px;
      background: radial-gradient(circle at 50% 10%, var(--primary-subtle) 0%, transparent 80%), var(--bg-surface);
      border: 1px solid var(--primary-border);
      box-shadow: var(--shadow-xl);
    }

    .cta-card h2 {
      font-size: 32px;
      font-weight: 800;
      margin-bottom: 12px;
    }

    .cta-card p {
      font-size: 15px;
      color: var(--text-secondary);
      max-width: 540px;
      margin: 0 auto 28px;
    }

    .cta-buttons {
      display: flex;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
    }

    /* Footer */
    .landing-footer {
      padding: 40px 0 48px;
      border-top: 1px solid var(--border-default);
    }

    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
    }

    .footer-desc {
      font-size: 12.5px;
      color: var(--text-muted);
      margin-top: 8px;
    }

    .footer-meta {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
      font-size: 12px;
      color: var(--text-muted);
    }

    .ssl-badge {
      font-size: 11px;
      color: var(--primary);
    }

    @media (max-width: 1024px) {
      .hero-container { grid-template-columns: 1fr; }
      .pipeline-grid { grid-template-columns: repeat(2, 1fr); }
      .bento-grid { grid-template-columns: 1fr; }
      .bento-wide { grid-column: span 1; }
      .metrics-grid { grid-template-columns: repeat(2, 1fr); }
      .nav-links { display: none; }
      .footer-meta { align-items: flex-start; }
    }

    @media (max-width: 640px) {
      .hero-title { font-size: 36px; }
      .pipeline-grid, .metrics-grid { grid-template-columns: 1fr; }
      .sim-toggle-grid { grid-template-columns: 1fr; }
      .sim-toggle-grid.packing-2col { grid-template-columns: 1fr; }
    }
  `]
})
export class LandingComponent {
  quickTrackingId = '';

  // Simulator State
  simWeight = 1500;
  simSpeed = 'Standard';
  simPack = 'Basic';

  constructor(
    public themeService: ThemeService,
    private router: Router
  ) {}

  setSampleId(id: string): void {
    this.quickTrackingId = id;
  }

  quickTrack(): void {
    if (this.quickTrackingId.trim()) {
      this.router.navigate(['/customer/tracking'], { queryParams: { id: this.quickTrackingId.trim() } });
    } else {
      this.router.navigate(['/login']);
    }
  }

  calculateSim(): void {}

  setSimSpeed(speed: string): void {
    this.simSpeed = speed;
  }

  setSimPack(pack: string): void {
    this.simPack = pack;
  }

  getSimSpeedFee(): number {
    if (this.simSpeed === 'Express') return 80;
    if (this.simSpeed === 'Same-Day') return 150;
    return 30;
  }

  getSimPackFee(): number {
    return this.simPack === 'Premium' ? 30 : 10;
  }

  getSimGst(): string {
    const subtotal = 50 + (0.02 * this.simWeight) + this.getSimSpeedFee() + this.getSimPackFee();
    return (subtotal * 0.05).toFixed(2);
  }

  getSimTotal(): string {
    const subtotal = 50 + (0.02 * this.simWeight) + this.getSimSpeedFee() + this.getSimPackFee();
    const gst = subtotal * 0.05;
    return Math.round(subtotal + gst).toString();
  }
}
