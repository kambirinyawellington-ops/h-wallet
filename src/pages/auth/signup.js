export default class SignupPage {
  async render() {
    return `
      <div class="auth-container">
        <div class="card" style="max-width: 400px;">
          <div class="card-header">
            <h2 class="card-title">Create Account</h2>
            <p class="card-subtitle">Join H-Wallet and start saving</p>
          </div>
          <div class="card-body">
            <p class="mb-lg">Signup uses the same flow as login. Simply enter your phone number on the <a href="/auth/login">login page</a> and we'll send you an OTP code.</p>
            <a href="/auth/login" class="btn btn-primary btn-full">Go to Login</a>
          </div>
        </div>
      </div>
    `;
  }
}
