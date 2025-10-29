// Referral Offboarding Updates - JavaScript (PGI Variant)

// Set the default message
function initMessage() {
  const messageBox = document.getElementById('invite-message');
  const referralUrl = 'https://referralprogr.am/pgi/raybecker';

  messageBox.innerHTML = `Here's a link to get started with The Practice Growth Institute, the practice consultant I was telling you about!<br><br><a href="${referralUrl}" target="_blank" rel="noopener noreferrer">${referralUrl}</a>`;
}

// Copy to clipboard functionality
function copyToClipboard() {
  const messageBox = document.getElementById('invite-message');
  // Get plain text version for copying
  const text = messageBox.innerText || messageBox.textContent;

  navigator.clipboard.writeText(text).then(() => {
    // Show feedback
    const copyBtn = document.getElementById('copy-btn');
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    copyBtn.classList.add('copied');

    setTimeout(() => {
      copyBtn.innerHTML = originalText;
      copyBtn.classList.remove('copied');
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initMessage();
});
