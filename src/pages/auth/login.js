import Header from '../../components/header.js';
import { signUp } from '../../auth.js';
import { validatePhone } from '../../utils/validate.js';

export default class LoginPage {
  async render() {
    return `
      <div class="auth-container">
        <div class="card" style="max-width: 400px;">
          <div class="card-header">
            <h2 class="card-title">Login to H-Wallet</h2>
            <p class="card-subtitle">Enter your phone to receive an OTP</p>
          </div>
          <div class="card-body">
            <form id="login-form" class="flex flex-col gap-lg">
              <div class="form-group">
                <label class="form-label required">Phone Number</label>
                <input 
                  type="tel" 
                  class="form-input" 
                  id="phone-input"
                  placeholder="+265700000000"
                  required
                />
                <span class="form-help">Include country code +265</span>
              </div>
              <button type="submit" class="btn btn-primary btn-full" id="login-btn">
                Send OTP
              </button>
              <p class="text-center text-sm">
                Don't have an account? <a href="/auth/signup">Sign up</a>
              </p>
            </form>
            <div id="error-message" class="hidden alert alert-danger"></div>
            <div id="success-message" class="hidden alert alert-success"></div>
          </div>
        </div>
      </div>
    `;
  }

  async mount() {
    const form = document.getElementById('login-form');
    const phoneInput = document.getElementById('phone-input');
    const errorMsg = document.getElementById('error-message');
    const successMsg = document.getElementById('success-message');
    const loginBtn = document.getElementById('login-btn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorMsg.classList.add('hidden');
      successMsg.classList.add('hidden');
      loginBtn.disabled = true;
      loginBtn.classList.add('btn-loading');

      const phone = phoneInput.value.trim();

      if (!validatePhone(phone)) {
        errorMsg.textContent = 'Please enter a valid Malawi phone number';
        errorMsg.classList.remove('hidden');
        loginBtn.disabled = false;
        loginBtn.classList.remove('btn-loading');
        return;
      }

      const { error } = await signUp(phone);

      if (error) {
        errorMsg.textContent = error.message || 'Failed to send OTP';
        errorMsg.classList.remove('hidden');
        loginBtn.disabled = false;
        loginBtn.classList.remove('btn-loading');
      } else {
        successMsg.textContent = 'OTP sent! Check your SMS';
        successMsg.classList.remove('hidden');
        // Redirect to OTP verification after 2 seconds
        setTimeout(() => {
          window.location.href = `/auth/otp-verify?phone=${encodeURIComponent(phone)}`;
        }, 2000);
      }
    });
  }
}
