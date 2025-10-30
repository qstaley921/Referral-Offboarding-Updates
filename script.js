// Referral Offboarding Updates - JavaScript (PGI Variant)

// ============================================
// REFERRAL DATABASE
// Structure: Easy to convert to PHP/MySQL
// ============================================
const referralDatabase = [
  { name: "Brian Wycall", referredDate: "9/16/2025", joinedDate: null, consultDate: null },
  { name: "Yani Pavan", referredDate: "6/24/2025", joinedDate: null, consultDate: null },
  { name: "Kristina Wolf", referredDate: "6/10/2025", joinedDate: "10/10/2025", consultDate: "6/24/2025" },
  { name: "Sarah Johnson", referredDate: "8/15/2025", joinedDate: "9/01/2025", consultDate: "8/20/2025" },
  { name: "Michael Chen", referredDate: "7/22/2025", joinedDate: "8/10/2025", consultDate: "7/30/2025" },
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

  // Calculate total earnings for 2025+ referrals
  let totalEarnings = 0;
  let yearlyPosition = 0;
  let hasReached1000 = false;
  let currentYear = null;

  // Sort by join date (chronological - oldest first)
  const sortedReferrals = [...referrals].sort((a, b) => {
    const dateA = new Date(a.joinedDate);
    const dateB = new Date(b.joinedDate);
    return dateA - dateB; // Oldest first for pricing calculation
  });

  sortedReferrals.forEach(person => {
    const joinYear = new Date(person.joinedDate).getFullYear();

    // Reset for new year
    if (joinYear !== currentYear) {
      currentYear = joinYear;
      yearlyPosition = 0;
      hasReached1000 = false;
    }

    yearlyPosition++;

    // Only count 2025 and after
    if (joinYear >= 2025) {
      const earnings = calculateEarnings(yearlyPosition, hasReached1000);
      if (earnings === 1000) hasReached1000 = true;
      totalEarnings += earnings;
    }
  });

  // Update the numbers in the footer
  document.querySelector('[data-type="referrals"] .ref-page-stat-number').textContent = referrals.length;
  document.querySelector('[data-type="invites"] .ref-page-stat-number').textContent = invites.length;

  // Update credits - format with k suffix
  const creditsText = totalEarnings >= 1000 ? `$${(totalEarnings / 1000).toFixed(1)}k` : `$${totalEarnings}`;
  document.querySelectorAll('.ref-page-stat-number.credits .currency').forEach(el => el.textContent = '$');
  document.querySelectorAll('.ref-page-stat-number.credits').forEach(el => {
    el.innerHTML = `<span class="currency">$</span>${(totalEarnings / 1000).toFixed(1)}<span class="suffix">k</span>`;
  });
  document.querySelectorAll('.ref-page-stat-number.earned').forEach(el => {
    el.innerHTML = `<span class="currency">$</span>${(totalEarnings / 1000).toFixed(1)}<span class="suffix">k</span>`;
  });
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
// CALCULATE EARNINGS
// ============================================
function calculateEarnings(yearlyPosition, hasReached1000) {
  if (hasReached1000) return 1000;

  const earningsMap = {
    1: 500,
    2: 650,
    3: 750,
    4: 850
  };

  return earningsMap[yearlyPosition] || 1000;
}

// ============================================
// GET EARNINGS COLOR
// ============================================
function getEarningsColor(earnings) {
  const colors = {
    500: { bg: '#c8e6c9', text: '#2d5f2e', border: '#4caf50' },
    650: { bg: '#a5d6a7', text: '#1b5e20', border: '#388e3c' },
    750: { bg: '#81c784', text: '#1b5e20', border: '#2e7d32' },
    850: { bg: '#66bb6a', text: '#0d3f0e', border: '#2e7d32' },
    1000: { bg: '#4caf50', text: '#0d3f0e', border: '#1b5e20' }
  };

  return colors[earnings] || colors[1000];
}

// ============================================
// RENDER RESULTS LIST
// ============================================
function renderResultsList(type = 'referrals') {
  const data = type === 'referrals' ? getReferrals() : getInvites();
  const listContainer = document.querySelector('.ref-page-results-list');

  // Clear current list
  listContainer.innerHTML = '';

  // Track yearly groupings and position
  // First, we need to calculate positions based on chronological order (oldest first)
  const yearlyPositions = new Map();
  const hasReached1000ByYear = new Map();

  if (type === 'referrals') {
    const sortedByDate = [...data].sort((a, b) => {
      const dateA = new Date(a.joinedDate);
      const dateB = new Date(b.joinedDate);
      return dateA - dateB; // Oldest first
    });

    let currentYear = null;
    let yearlyPosition = 0;
    let hasReached1000 = false;

    sortedByDate.forEach(person => {
      const joinYear = new Date(person.joinedDate).getFullYear();

      if (joinYear !== currentYear) {
        currentYear = joinYear;
        yearlyPosition = 0;
        hasReached1000 = false;
      }

      yearlyPosition++;
      const earnings = calculateEarnings(yearlyPosition, hasReached1000);
      if (earnings === 1000) hasReached1000 = true;

      yearlyPositions.set(person.name + person.joinedDate, { position: yearlyPosition, earnings });
      hasReached1000ByYear.set(joinYear, hasReached1000);
    });
  }

  let currentYear = null;

  // Render each entry (in display order - newest first)
  data.forEach((person, index) => {
    const joinYear = person.joinedDate ? new Date(person.joinedDate).getFullYear() : null;

    // Check if we're starting a new year
    if (joinYear !== currentYear && currentYear !== null && type === 'referrals') {
      // Insert divider for previous year
      const divider = document.createElement('div');
      divider.className = 'ref-page-result-divider';
      divider.innerHTML = `<span><i class="fas fa-arrow-up"></i> ${currentYear} Referral Program</span>`;
      listContainer.appendChild(divider);

    }

    currentYear = joinYear;

    // Get pre-calculated position and earnings
    const positionData = yearlyPositions.get(person.name + person.joinedDate) || { earnings: 0 };
    const earnings = positionData.earnings;
    const earningsColors = getEarningsColor(earnings);

    // Show earnings only for 2025 and after
    const showEarnings = type === 'referrals' && joinYear >= 2025;

    const entry = document.createElement('div');
    const rankNumber = data.length - index;
    const rankPadded = rankNumber.toString().padStart(2, '0');
    const digit1 = rankPadded[0];
    const digit2 = rankPadded[1];

    entry.className = 'ref-page-result-entry';

    entry.innerHTML = `
      <div class="ref-page-result-rank">
        <span class="ref-page-rank-digit-1">${digit1}</span><span class="ref-page-rank-digit-2">${digit2}</span>
      </div>
      <div class="ref-page-result-info">
        <span class="ref-page-result-name">${person.name}</span>
        <div class="ref-page-result-chips-wrapper">
          ${showEarnings ? `
            <div class="ref-page-result-earnings-wrapper">
              <div class="ref-page-result-earnings" style="background-color: ${earningsColors.bg}; color: ${earningsColors.text}; border-color: ${earningsColors.border};">+$${earnings}</div>
            </div>
          ` : ''}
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
      </div>
    `;

    listContainer.appendChild(entry);
  });

  // Add final divider after last entry if we have referrals
  if (type === 'referrals' && currentYear !== null) {
    const divider = document.createElement('div');
    divider.className = 'ref-page-result-divider';
    divider.innerHTML = `<span><i class="fas fa-arrow-up"></i> ${currentYear} Referral Program</span>`;
    listContainer.appendChild(divider);
  }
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
