/**
 * ============================================================================
 * Tanvox Technologies Pvt. Ltd. - Google Sheets Integration Service
 * File: src/services/googleSheetsService.js
 * ============================================================================
 *
 * CONFIGURATION: GOOGLE APPS SCRIPT WEB APP URL
 * ----------------------------------------------------------------------------
 * Set the deployed Google Apps Script Web App URL in ONE of two ways:
 *
 * 1. (Recommended) In your .env file:
 *    VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec
 *
 * 2. OR directly in the GOOGLE_APPS_SCRIPT_URL constant below.
 * ============================================================================
 */

export const GOOGLE_APPS_SCRIPT_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_APPS_SCRIPT_URL) ||
  'https://script.google.com/macros/s/AKfycbw-lRC3EyNqZV3zcFf3B6qbwGHlT9ZySxu_yXPJzIOrwLPespmltinU6zIwMgGA68kM/exec';

// Human-readable labels for Primary Area of Interest (mapped to Subject)
export const SERVICE_INTEREST_LABELS = {
  'rennto': 'Rennto (Mobility & Fleet SaaS)',
  'txpathwing': 'TxPathWing (Route Engine)',
  'uniflue': 'Uniflue (iPaaS & Event Mesh)',
  'custom-software': 'Custom Enterprise Software',
  'cloud-devops': 'Cloud & DevOps Engineering',
  'ai-ml': 'AI & Machine Learning',
  'consulting': 'Architecture Consulting'
};

// In-flight submission guard to prevent duplicate concurrent submissions
let isSubmitting = false;

/**
 * Validate email address format
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validate phone number format (optional, but if provided must be valid)
 * Accepts numbers with optional +, spaces, dashes, parentheses (7 to 15 digits)
 * @param {string} phone
 * @returns {boolean}
 */
export const isValidPhone = (phone) => {
  if (!phone || typeof phone !== 'string') return true; // empty is allowed if optional
  const trimmed = phone.trim();
  if (trimmed === '') return true;
  const validCharsRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9()]{5,20}$/;
  const digitsOnly = trimmed.replace(/[^0-9]/g, '');
  return validCharsRegex.test(trimmed) && digitsOnly.length >= 7 && digitsOnly.length <= 15;
};

/**
 * Submit contact form enquiry to Google Sheets via Apps Script Web App
 *
 * @param {Object} formData
 * @param {string} formData.fullName - Visitor's name
 * @param {string} formData.email - Visitor's email address
 * @param {string} [formData.phone] - Visitor's phone number
 * @param {string} [formData.company] - Visitor's organization
 * @param {string} [formData.serviceInterest] - Selected area of interest
 * @param {string} [formData.budget] - Selected budget range
 * @param {string} formData.message - Project description/message
 * @param {string} [formData.website_hp] - Honeypot spam field (should be empty)
 * @returns {Promise<{ success: boolean, message?: string, error?: string }>}
 */
export const submitContactForm = async (formData) => {
  // Prevent duplicate concurrent submissions
  if (isSubmitting) {
    return {
      success: false,
      error: 'A submission is already in progress. Please wait a moment.'
    };
  }

  // 1. Verify configured Apps Script Web App URL
  const endpoint = GOOGLE_APPS_SCRIPT_URL;

  if (
    !endpoint ||
    endpoint.trim() === '' ||
    endpoint.includes('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL')
  ) {
    console.warn(
      '[GoogleSheetsService] Google Apps Script URL is not configured. ' +
      'Please set VITE_GOOGLE_APPS_SCRIPT_URL in .env.'
    );
    return {
      success: false,
      error: 'Google Sheets integration endpoint is not configured. Please add your Web App URL.'
    };
  }

  // 2. Client-side field validations
  const fullName = (formData.fullName || '').trim();
  const email = (formData.email || '').trim();
  const phone = (formData.phone || '').trim();
  const message = (formData.message || '').trim();

  if (!fullName || !email || !message) {
    return {
      success: false,
      error: 'Please fill in all required fields (Name, Email, Message).'
    };
  }

  if (!isValidEmail(email)) {
    return {
      success: false,
      error: 'Please enter a valid email address.'
    };
  }

  if (phone && !isValidPhone(phone)) {
    return {
      success: false,
      error: 'Please enter a valid phone number (e.g., +1 555-0199 or 9876543210).'
    };
  }

  // Check honeypot field
  if (formData.website_hp && formData.website_hp.trim() !== '') {
    // Treat as bot, return mock success without network dispatch
    return {
      success: true,
      message: 'Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.'
    };
  }

  // 3. Prepare payload matching spreadsheet columns:
  const subjectLabel =
    SERVICE_INTEREST_LABELS[formData.serviceInterest] ||
    formData.serviceInterest ||
    'General Enquiry';

  const fullMessage = formData.budget
    ? `[Estimated Scope: ${formData.budget}]\n\n${message}`
    : message;

  const payload = {
    fullName: fullName,
    email: email,
    phone: phone,
    companyName: (formData.company || '').trim(),
    subject: subjectLabel,
    message: fullMessage,
    website_hp: formData.website_hp || ''
  };

  isSubmitting = true;

  try {
    /**
     * CORS Handling for Google Apps Script Web Apps:
     * Using 'Content-Type: text/plain;charset=utf-8' prevents the browser from
     * sending an OPTIONS preflight request (which Apps Script does not support).
     * Apps Script returns a 302 redirect to script.googleusercontent.com which
     * includes 'Access-Control-Allow-Origin: *', allowing full JSON response reading.
     */
    const response = await fetch(endpoint, {
      method: 'POST',
      mode: 'cors',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      if (response.status === 403) {
        console.error(
          '[GoogleSheetsService] HTTP 403 Forbidden from Google Apps Script.\n' +
          'Cause: The Web App deployment permission is not set to "Anyone".\n' +
          'Fix: Open Apps Script > Deploy > Manage deployments > Edit > set "Who has access" to "Anyone" > Deploy new version.'
        );
        return {
          success: false,
          error: 'Google Apps Script returned 403 Forbidden. Please verify that "Who has access" is set to "Anyone" in the deployment settings.'
        };
      }
      throw new Error(`Server responded with HTTP status ${response.status}`);
    }

    const data = await response.json();

    if (data && (data.status === 'success' || data.result === 'success')) {
      return {
        success: true,
        message:
          data.message ||
          'Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.'
      };
    } else {
      return {
        success: false,
        error: data.message || 'Unable to submit your enquiry. Please try again.'
      };
    }
  } catch (err) {
    console.error('[GoogleSheetsService] Submission failed:', err);

    // Differentiate between network/CORS error vs server validation error
    const isNetworkOrCorsError =
      err.name === 'TypeError' ||
      err.message?.includes('Failed to fetch') ||
      err.message?.includes('NetworkError');

    if (isNetworkOrCorsError) {
      console.warn(
        '[GoogleSheetsService] Connection/CORS block detected.\n' +
        'If the Google Web App was deployed with "Who has access: Only myself", Google blocks external browsers with a 403 error without CORS headers.\n' +
        'Fix: In Apps Script editor, click Deploy > Manage deployments > Edit > set "Who has access" to "Anyone" > Deploy new version.'
      );
      return {
        success: false,
        error: 'Unable to connect to Google Apps Script. Please verify the Web App deployment permission is set to "Anyone" and the URL is active.'
      };
    }

    return {
      success: false,
      error: err.message || 'Unable to submit your enquiry. Please try again.'
    };
  } finally {
    isSubmitting = false;
  }
};
