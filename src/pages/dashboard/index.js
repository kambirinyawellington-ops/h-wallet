import Card from '../../components/card.js';
import Badge from '../../components/badge.js';
import Spinner from '../../components/spinner.js';
import { getCurrentSession, logOut } from '../../auth.js';
import { getProfile, getBalance, getTransactions } from '../../db.js';
import { formatCurrency, formatDate } from '../../utils/format.js';
import Header from '../../components/header.js';

export default class DashboardPage {
  constructor() {
    this.user = null;
    this.balance = 0;
    this.transactions = [];
  }

  async render() {
    const session = getCurrentSession();
    if (!session) {
      return '<div class="alert alert-danger">Not authenticated</div>';
    }

    // Fetch user data
    const { data: profile } = await getProfile(session.user.id);
    const { data: balance } = await getBalance(session.user.id);
    const { data: transactions } = await getTransactions(session.user.id);

    this.user = profile;
    this.balance = balance || 0;
    this.transactions = transactions || [];

    const badge = new Badge({ text: profile?.kyc_status || 'unverified' });

    return `
      <div class="dashboard-container">
        <div class="container p-lg">
          <h1 class="mb-lg">Welcome, ${profile?.full_name || 'User'}! 👋</h1>
          
          <!-- Balance Card -->
          <div class="card mb-lg">
            <div class="card-body">
              <p class="text-sm text-gray-500 mb-md">Current Balance</p>
              <h2 class="mb-lg">${formatCurrency(this.balance)}</h2>
              <div class="flex gap-md flex-wrap">
                <button class="btn btn-primary" id="deposit-btn">Deposit</button>
                <button class="btn btn-secondary" id="withdraw-btn">Withdraw</button>
                <span class="flex gap-sm">${badge.render()}</span>
              </div>
            </div>
          </div>

          <!-- Recent Transactions -->
          <div class="card">
            <div class="card-header">
              <h3 class="card-title">Recent Transactions</h3>
            </div>
            <div class="card-body">
              ${this.transactions.length === 0 ? (
                '<p class="text-gray-500 text-center p-lg">No transactions yet</p>'
              ) : (`
                <table class="transactions-table" style="width: 100%;">
                  <thead>
                    <tr>
                      <th style="text-align: left; padding: 8px; border-bottom: 1px solid #E5E7EB;">Type</th>
                      <th style="text-align: right; padding: 8px; border-bottom: 1px solid #E5E7EB;">Amount</th>
                      <th style="text-align: center; padding: 8px; border-bottom: 1px solid #E5E7EB;">Status</th>
                      <th style="text-align: right; padding: 8px; border-bottom: 1px solid #E5E7EB;">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${this.transactions.slice(0, 5).map(tx => `
                      <tr>
                        <td style="padding: 12px 8px; border-bottom: 1px solid #E5E7EB;">${tx.type === 'deposit' ? '📥 Deposit' : '📤 Withdrawal'}</td>
                        <td style="text-align: right; padding: 12px 8px; border-bottom: 1px solid #E5E7EB;">${formatCurrency(tx.amount)}</td>
                        <td style="text-align: center; padding: 12px 8px; border-bottom: 1px solid #E5E7EB;">
                          <span class="badge badge-${tx.status === 'completed' ? 'success' : tx.status === 'failed' ? 'danger' : 'info'}">${tx.status}</span>
                        </td>
                        <td style="text-align: right; padding: 12px 8px; border-bottom: 1px solid #E5E7EB;">${formatDate(tx.created_at)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              `)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  async mount() {
    const depositBtn = document.getElementById('deposit-btn');
    const withdrawBtn = document.getElementById('withdraw-btn');
    const session = getCurrentSession();

    if (depositBtn) {
      depositBtn.addEventListener('click', () => {
        if (this.user?.kyc_status !== 'verified') {
          alert(`Your KYC status is ${this.user?.kyc_status}. You need to be verified to deposit.`);
        } else {
          // TODO: Open deposit modal
          alert('Deposit flow coming soon');
        }
      });
    }

    if (withdrawBtn) {
      withdrawBtn.addEventListener('click', () => {
        if (this.user?.kyc_status !== 'verified') {
          alert(`Your KYC status is ${this.user?.kyc_status}. You need to be verified to withdraw.`);
        } else {
          // TODO: Open withdraw modal
          alert('Withdraw flow coming soon');
        }
      });
    }
  }
}
