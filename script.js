// Referral Offboarding Updates - JavaScript (PGI Variant)

// ============================================
// REFERRAL DATABASE
// Structure: Easy to convert to PHP/MySQL
// ============================================
const referralDatabase = [
  { name: "Brian Wycall", referredDate: "9/16/2025", joinedDate: null, consultDate: null },
  { name: "Brian Wycall", referredDate: "9/16/2025", joinedDate: null, consultDate: null },
  { name: "Yani Pavan", referredDate: "6/24/2025", joinedDate: null, consultDate: null },
  { name: "Kristina Wolf", referredDate: "6/10/2025", joinedDate: "10/10/2025", consultDate: "6/24/2025" },
  { name: "Kirk Huckel", referredDate: "6/10/2025", joinedDate: null, consultDate: null },
  { name: "Marisela Sinclair", referredDate: "12/13/2024", joinedDate: null, consultDate: null },
  { name: "Ziad Kaady", referredDate: "12/13/2024", joinedDate: null, consultDate: null },
  { name: "Eric Eusebio", referredDate: "12/13/2024", joinedDate: null, consultDate: null },
  { name: "Michael Kun", referredDate: "11/29/2023", joinedDate: null, consultDate: null },
  { name: "Albert Chow", referredDate: "11/29/2023", joinedDate: null, consultDate: null },
  { name: "Rachel Park", referredDate: "11/29/2023", joinedDate: null, consultDate: null },
  { name: "Michael Han", referredDate: "11/29/2023", joinedDate: null, consultDate: null },
  { name: "Lucas Castillo", referredDate: "11/29/2023", joinedDate: null, consultDate: null },
  { name: "Edwin Mueller", referredDate: "11/29/2023", joinedDate: null, consultDate: null },
  { name: "Michael Zhou", referredDate: "11/29/2023", joinedDate: null, consultDate: null },
  { name: "Arun Vashisht", referredDate: "9/27/2023", joinedDate: null, consultDate: null },
  { name: "Thanh-Truc Nguyen", referredDate: "9/27/2023", joinedDate: null, consultDate: "10/31/2023" },
  { name: "Jeremy Williams", referredDate: "9/27/2023", joinedDate: null, consultDate: "12/12/2023" },
  { name: "Saru Sharma", referredDate: "9/27/2023", joinedDate: null, consultDate: null },
  { name: "Lori Risser", referredDate: "9/27/2023", joinedDate: null, consultDate: null },
  { name: "Steve Wong", referredDate: "9/27/2023", joinedDate: null, consultDate: null },
  { name: "Taylor Engler", referredDate: "9/27/2023", joinedDate: null, consultDate: "1/26/2024" },
  { name: "Rory Hunter", referredDate: "9/26/2023", joinedDate: null, consultDate: null },
  { name: "Chris Chui", referredDate: "5/05/2023", joinedDate: null, consultDate: null },
  { name: "Randy Mow", referredDate: "2/17/2023", joinedDate: "7/05/2023", consultDate: "2/17/2023" },
  { name: "Hana Khan", referredDate: "2/16/2023", joinedDate: null, consultDate: "3/14/2023" },
  { name: "Brooklin Byrd", referredDate: "2/14/2023", joinedDate: "3/08/2023", consultDate: "3/08/2023" },
  { name: "Naren Mikkilineni", referredDate: "2/13/2023", joinedDate: "2/14/2023", consultDate: "2/14/2023" },
  { name: "Leena Alexander", referredDate: "2/10/2023", joinedDate: null, consultDate: "2/17/2023" },
  { name: "Cynthia Graves", referredDate: "2/10/2023", joinedDate: null, consultDate: "2/23/2023" },
  { name: "Sam Namdarian", referredDate: "9/21/2022", joinedDate: "9/30/2022", consultDate: null },
  { name: "Blake Cameron", referredDate: "9/21/2022", joinedDate: null, consultDate: null },
  { name: "Magret Lan", referredDate: "9/21/2022", joinedDate: null, consultDate: null },
  { name: "Nathan Tenney", referredDate: "9/21/2022", joinedDate: null, consultDate: "3/31/2025" },
  { name: "Lily Chen", referredDate: "9/21/2022", joinedDate: null, consultDate: null },
  { name: "Thomas Harter", referredDate: "2/17/2022", joinedDate: "2/17/2022", consultDate: null },
  { name: "Greg Jeneary", referredDate: "10/05/2021", joinedDate: "10/24/2021", consultDate: null },
  { name: "Khurrum Sheik", referredDate: "10/05/2021", joinedDate: null, consultDate: null },
  { name: "Robert Gold", referredDate: "10/05/2021", joinedDate: null, consultDate: null },
  { name: "Sameh Kassem", referredDate: "10/05/2021", joinedDate: null, consultDate: null },
  { name: "Joel Butterworth", referredDate: "9/17/2021", joinedDate: null, consultDate: null },
  { name: "Youngchoon Joe Fischer Hahm", referredDate: "5/26/2021", joinedDate: null, consultDate: null },
  { name: "David Shapiro", referredDate: "5/26/2021", joinedDate: null, consultDate: null },
  { name: "Mike Maurer", referredDate: "5/26/2021", joinedDate: null, consultDate: null },
  { name: "Tim Yu", referredDate: "5/26/2021", joinedDate: null, consultDate: null },
  { name: "Katherine Ahn", referredDate: "5/26/2021", joinedDate: null, consultDate: null },
  { name: "Kevin Anderson", referredDate: "5/26/2021", joinedDate: null, consultDate: null },
  { name: "Dat Nguyen", referredDate: "5/26/2021", joinedDate: null, consultDate: "9/01/2023" },
  { name: "Daniel Cobb", referredDate: "4/02/2021", joinedDate: "4/05/2021", consultDate: null },
  { name: "Chris Omeltschenko", referredDate: "3/31/2021", joinedDate: null, consultDate: null },
  { name: "Dawn Diehnelt", referredDate: "3/31/2021", joinedDate: "7/08/2021", consultDate: "7/08/2021" },
  { name: "Ilona Fotek", referredDate: "3/31/2021", joinedDate: null, consultDate: null }
];

// ============================================
// FILTER FUNCTIONS
// ============================================
function getReferrals() {
  // Referrals = people who have joined (joinedDate is not null)
  return referralDatabase.filter(person => person.joinedDate !== null);
}

function getInvites() {
  // Invites = people who were referred but haven't joined yet (joinedDate is null)
  return referralDatabase.filter(person => person.joinedDate === null);
}

// ============================================
// UPDATE FOOTER COUNTS
// ============================================
function updateFooterCounts() {
  const referrals = getReferrals();
  const invites = getInvites();

  // Update the numbers in the footer
  document.querySelector('[data-type="referrals"] .ref-page-stat-number').textContent = referrals.length;
  document.querySelector('[data-type="invites"] .ref-page-stat-number').textContent = invites.length;
}

// ============================================
// FORMAT DATE
// ============================================
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const month = months[date.getMonth()];
  const day = date.getDate().toString().padStart(2, '0');
  const year = date.getFullYear().toString().slice(-2);
  return `${month} ${day}, ${year}`;
}

// ============================================
// RENDER RESULTS LIST
// ============================================
function renderResultsList(type = 'referrals') {
  const data = type === 'referrals' ? getReferrals() : getInvites();
  const listContainer = document.querySelector('.ref-page-results-list');

  // Clear current list
  listContainer.innerHTML = '';

  // Render each entry
  data.forEach((person, index) => {
    const entry = document.createElement('div');
    const rankNumber = data.length - index;
    const rankPadded = rankNumber.toString().padStart(2, '0');
    const digit1 = rankPadded[0];
    const digit2 = rankPadded[1];
    const isFirst = index === 0;

    entry.className = `ref-page-result-entry${isFirst ? ' first' : ''}`;

    entry.innerHTML = `
      <div class="ref-page-result-rank">
        <span class="ref-page-rank-digit-1">${digit1}</span><span class="ref-page-rank-digit-2">${digit2}</span>
      </div>
      <div class="ref-page-result-info">
        <span class="ref-page-result-name">${person.name}</span>
        <div class="ref-page-result-dates">
          <div class="ref-page-chip-group">
            <span class="ref-page-result-badge">Invited</span><span class="ref-page-result-date">${formatDate(person.referredDate)}</span>
          </div>
          ${person.joinedDate ? `
            <div class="ref-page-chip-group">
              <span class="ref-page-result-badge">Joined</span><span class="ref-page-result-date">${formatDate(person.joinedDate)}</span>
            </div>
          ` : ''}
        </div>
      </div>
      ${type === 'referrals' ? '<div class="ref-page-result-earnings">+$750</div>' : ''}
    `;

    listContainer.appendChild(entry);
  });
}

// ============================================
// UPDATE SLIDER POSITION
// ============================================
function updateSliderPosition() {
  const activeButton = document.querySelector('.ref-page-result-stat.clickable.active');
  const slider = document.querySelector('.ref-page-slider-bg');

  if (activeButton && slider) {
    const buttonRect = activeButton.getBoundingClientRect();
    const containerRect = activeButton.parentElement.getBoundingClientRect();

    const left = buttonRect.left - containerRect.left;
    const width = buttonRect.width;

    slider.style.left = `${left}px`;
    slider.style.width = `${width}px`;
  }
}

// ============================================
// BUTTON CLICK HANDLERS
// ============================================
function initResultsButtons() {
  const buttons = document.querySelectorAll('.ref-page-result-stat.clickable');

  buttons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      buttons.forEach(btn => btn.classList.remove('active'));
      // Add active to clicked button
      this.classList.add('active');

      // Update slider position
      updateSliderPosition();

      // Render the appropriate list
      const type = this.getAttribute('data-type');
      renderResultsList(type);
    });

    // Update slider on hover
    button.addEventListener('mouseenter', function() {
      const slider = document.querySelector('.ref-page-slider-bg');
      const buttonRect = this.getBoundingClientRect();
      const containerRect = this.parentElement.getBoundingClientRect();

      const left = buttonRect.left - containerRect.left;
      const width = buttonRect.width;

      slider.style.left = `${left}px`;
      slider.style.width = `${width}px`;
    });

    button.addEventListener('mouseleave', function() {
      // Return to active button position
      updateSliderPosition();
    });
  });

  // Initial slider position
  updateSliderPosition();
}

// Update slider on window resize
window.addEventListener('resize', updateSliderPosition);

// ============================================
// REFER SECTION
// ============================================
// Set the default message
function initMessage() {
  const messageBox = document.getElementById('invite-message');
  const referralUrl = 'https://referralprogr.am/pgi/raybecker';

  messageBox.innerHTML = `<div class="ref-page-message-text">Here's a link to get started with The Practice Growth Institute, the practice consultant I was telling you about!<br><br><a href="${referralUrl}" target="_blank" rel="noopener noreferrer">${referralUrl}</a></div>`;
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

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  // Refer section
  initMessage();

  // Results section
  updateFooterCounts();
  renderResultsList('referrals'); // Start with referrals view
  initResultsButtons();
});
