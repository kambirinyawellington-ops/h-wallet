import Card from '../../components/card.js';
import { getCurrentSession } from '../../auth.js';
import { uploadKYCDocument, updateProfile } from '../../db.js';
import { validateRequired, validateNationalID, validateFileSize, validateFileType } from '../../utils/validate.js';

export default class KYCPage {
  async render() {
    return `
      <div class="container p-lg">
        <div class="card" style="max-width: 600px;">
          <div class="card-header">
            <h2 class="card-title">Verify Your Account</h2>
            <p class="card-subtitle">Complete KYC to unlock deposits and withdrawals</p>
          </div>
          <div class="card-body">
            <form id="kyc-form" class="flex flex-col gap-lg">
              <div class="form-group">
                <label class="form-label required">Full Name</label>
                <input type="text" class="form-input" id="full-name" required />
              </div>

              <div class="form-group">
                <label class="form-label required">National ID Number (14 digits)</label>
                <input type="text" class="form-input" id="national-id" placeholder="12345678901234" required />
              </div>

              <div class="form-group">
                <label class="form-label required">ID Document (JPEG/PNG, max 5MB)</label>
                <input type="file" class="form-input" id="id-document" accept="image/jpeg,image/png" required />
              </div>

              <div class="form-group">
                <label class="form-label required">Selfie (JPEG/PNG, max 5MB)</label>
                <input type="file" class="form-input" id="selfie" accept="image/jpeg,image/png" required />
              </div>

              <label class="flex gap-sm">
                <input type="checkbox" id="confirm-accuracy" required />
                <span>I confirm the above information is accurate</span>
              </label>

              <button type="submit" class="btn btn-primary btn-full">Submit for Verification</button>
            </form>
            <div id="error-message" class="hidden alert alert-danger mt-lg"></div>
            <div id="success-message" class="hidden alert alert-success mt-lg"></div>
          </div>
        </div>
      </div>
    `;
  }

  async mount() {
    const form = document.getElementById('kyc-form');
    const errorMsg = document.getElementById('error-message');
    const successMsg = document.getElementById('success-message');
    const session = getCurrentSession();

    if (!session) {
      errorMsg.textContent = 'Not authenticated';
      errorMsg.classList.remove('hidden');
      return;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorMsg.classList.add('hidden');
      successMsg.classList.add('hidden');

      const fullName = document.getElementById('full-name').value.trim();
      const nationalId = document.getElementById('national-id').value.trim();
      const idDocument = document.getElementById('id-document').files[0];
      const selfie = document.getElementById('selfie').files[0];

      // Validate
      if (!validateRequired(fullName)) {
        errorMsg.textContent = 'Full name is required';
        errorMsg.classList.remove('hidden');
        return;
      }

      if (!validateNationalID(nationalId)) {
        errorMsg.textContent = 'National ID must be 14 digits';
        errorMsg.classList.remove('hidden');
        return;
      }

      if (!idDocument) {
        errorMsg.textContent = 'ID document is required';
        errorMsg.classList.remove('hidden');
        return;
      }

      if (!validateFileType(idDocument)) {
        errorMsg.textContent = 'ID document must be JPEG or PNG';
        errorMsg.classList.remove('hidden');
        return;
      }

      if (!validateFileSize(idDocument)) {
        errorMsg.textContent = 'ID document must be less than 5MB';
        errorMsg.classList.remove('hidden');
        return;
      }

      if (!selfie) {
        errorMsg.textContent = 'Selfie is required';
        errorMsg.classList.remove('hidden');
        return;
      }

      if (!validateFileType(selfie)) {
        errorMsg.textContent = 'Selfie must be JPEG or PNG';
        errorMsg.classList.remove('hidden');
        return;
      }

      if (!validateFileSize(selfie)) {
        errorMsg.textContent = 'Selfie must be less than 5MB';
        errorMsg.classList.remove('hidden');
        return;
      }

      // Upload files
      const { error: idError } = await uploadKYCDocument(session.user.id, idDocument, 'id');
      const { error: selfieError } = await uploadKYCDocument(session.user.id, selfie, 'selfie');

      if (idError || selfieError) {
        errorMsg.textContent = 'Failed to upload documents';
        errorMsg.classList.remove('hidden');
        return;
      }

      // Update profile
      const { error: updateError } = await updateProfile(session.user.id, {
        full_name: fullName,
        kyc_status: 'pending',
      });

      if (updateError) {
        errorMsg.textContent = 'Failed to submit KYC';
        errorMsg.classList.remove('hidden');
        return;
      }

      successMsg.textContent = 'Your verification is being reviewed. We will notify you within 24 hours.';
      successMsg.classList.remove('hidden');
      form.reset();
    });
  }
}
