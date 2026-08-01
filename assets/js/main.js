/* ==========================================================
   PG Finder — main.js
   Handles all AJAX (Fetch API) interactions:
   - Property listing + filtering (index.php)
   - Property details + shortlist toggle (property-details.php)
   - Login / Signup / Logout (login.php, signup.php, index.php)
   ========================================================== */

// ---------- Utility: debounce ----------
function debounce(fn, delay = 400) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ---------- Utility: render star rating ----------
function renderStars(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

// ==========================================================
// PROPERTY LISTING PAGE (index.php)
// ==========================================================
const propertyGrid = document.getElementById('propertyGrid');

if (propertyGrid) {
  const loadingSpinner = document.getElementById('loadingSpinner');
  const emptyState = document.getElementById('emptyState');

  async function fetchProperties() {
    const city = document.getElementById('filterCity').value;
    const gender = document.getElementById('filterGender').value;
    const minPrice = document.getElementById('filterMinPrice').value;
    const maxPrice = document.getElementById('filterMaxPrice').value;

    const params = new URLSearchParams();
    if (city) params.append('city', city);
    if (gender) params.append('gender', gender);
    if (minPrice) params.append('min_price', minPrice);
    if (maxPrice) params.append('max_price', maxPrice);

    loadingSpinner.classList.remove('d-none');
    propertyGrid.innerHTML = '';
    emptyState.classList.add('d-none');

    try {
      const res = await fetch(`api/properties.php?${params.toString()}`);
      const json = await res.json();

      loadingSpinner.classList.add('d-none');

      if (!json.success) {
        throw new Error(json.error || 'Failed to load properties');
      }

      if (json.data.length === 0) {
        emptyState.classList.remove('d-none');
        return;
      }

      json.data.forEach(p => {
        propertyGrid.insertAdjacentHTML('beforeend', propertyCardHTML(p));
      });
    } catch (err) {
      loadingSpinner.classList.add('d-none');
      propertyGrid.innerHTML = `<div class="col-12 text-center text-danger">
        Something went wrong while loading properties. Please try again.
      </div>`;
      console.error(err);
    }
  }

  function propertyCardHTML(p) {
    return `
      <div class="col-md-4 col-sm-6">
        <div class="card property-card">
          <img src="${p.image_url || 'assets/images/placeholder.jpg'}" alt="${p.name}">
          <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
              <h5 class="card-title mb-1">${p.name}</h5>
              <span class="badge rating-badge">${renderStars(p.rating)}</span>
            </div>
            <p class="text-muted mb-1">${p.city}</p>
            <span class="badge badge-gender mb-2">${p.gender}</span>
            <p class="price-tag mb-2">₹${Number(p.price).toLocaleString('en-IN')} / month</p>
            <a href="property-details.php?id=${p.id}" class="btn btn-primary w-100 btn-sm">View Details</a>
          </div>
        </div>
      </div>
    `;
  }

  // Initial load
  fetchProperties();

  // Filter events (debounced for text inputs, instant for selects/button)
  document.getElementById('applyFilters').addEventListener('click', fetchProperties);
  document.getElementById('filterCity').addEventListener('change', fetchProperties);
  document.getElementById('filterGender').addEventListener('change', fetchProperties);
  document.getElementById('filterMinPrice').addEventListener('input', debounce(fetchProperties));
  document.getElementById('filterMaxPrice').addEventListener('input', debounce(fetchProperties));
}

// ==========================================================
// PROPERTY DETAILS PAGE (property-details.php)
// ==========================================================
const propertyDetail = document.getElementById('propertyDetail');

if (propertyDetail) {
  const urlParams = new URLSearchParams(window.location.search);
  const propertyId = urlParams.get('id');
  const spinner = document.getElementById('loadingSpinner');

  async function loadPropertyDetail() {
    if (!propertyId) {
      propertyDetail.innerHTML = '<p class="text-danger">No property specified.</p>';
      propertyDetail.classList.remove('d-none');
      spinner.classList.add('d-none');
      return;
    }

    try {
      const res = await fetch(`api/property.php?id=${propertyId}`);
      const json = await res.json();
      spinner.classList.add('d-none');

      if (!json.success) {
        propertyDetail.innerHTML = `<p class="text-danger">${json.error}</p>`;
        propertyDetail.classList.remove('d-none');
        return;
      }

      renderPropertyDetail(json.data);
      propertyDetail.classList.remove('d-none');
    } catch (err) {
      spinner.classList.add('d-none');
      propertyDetail.innerHTML = '<p class="text-danger">Failed to load property details.</p>';
      propertyDetail.classList.remove('d-none');
      console.error(err);
    }
  }

  function renderPropertyDetail(p) {
    const amenitiesHTML = p.amenities.map(a => `<span class="amenity-pill">${a.name}</span>`).join('');

    propertyDetail.innerHTML = `
      <div class="row g-4">
        <div class="col-md-6">
          <img src="${p.image_url || 'assets/images/placeholder.jpg'}" class="img-fluid rounded shadow-sm" alt="${p.name}">
        </div>
        <div class="col-md-6">
          <h2>${p.name}</h2>
          <p class="text-muted">${p.city} &middot; <span class="badge badge-gender">${p.gender}</span></p>
          <p class="rating-badge badge">${renderStars(p.rating)} (${p.rating})</p>
          <p class="price-tag fs-4">₹${Number(p.price).toLocaleString('en-IN')} / month</p>
          <p>${p.description || ''}</p>
          <h6 class="mt-3">Amenities</h6>
          <div class="mb-3">${amenitiesHTML || '<span class="text-muted">No amenities listed</span>'}</div>
          <button id="shortlistBtn" class="btn btn-outline-primary btn-shortlist ${p.is_interested ? 'active' : ''}">
            ${p.is_interested ? '✓ Shortlisted' : '☆ Mark as Interested'}
          </button>
        </div>
      </div>
    `;

    document.getElementById('shortlistBtn').addEventListener('click', () => toggleInterest(p.id));
  }

  async function toggleInterest(propId) {
    const btn = document.getElementById('shortlistBtn');
    btn.disabled = true;

    try {
      const res = await fetch('api/interest.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ property_id: propId })
      });
      const json = await res.json();

      if (!json.success) {
        if (res.status === 401) {
          alert('Please log in to shortlist a property.');
          window.location.href = 'login.php';
          return;
        }
        throw new Error(json.error);
      }

      btn.classList.toggle('active', json.interested);
      btn.textContent = json.interested ? '✓ Shortlisted' : '☆ Mark as Interested';
    } catch (err) {
      alert('Something went wrong. Please try again.');
      console.error(err);
    } finally {
      btn.disabled = false;
    }
  }

  loadPropertyDetail();
}

// ==========================================================
// LOGIN PAGE (login.php)
// ==========================================================
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorBox = document.getElementById('authError');
    errorBox.classList.add('d-none');

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      const res = await fetch('api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, password })
      });
      const json = await res.json();

      if (!json.success) {
        errorBox.textContent = json.error;
        errorBox.classList.remove('d-none');
        return;
      }

      window.location.href = 'index.php';
    } catch (err) {
      errorBox.textContent = 'Something went wrong. Please try again.';
      errorBox.classList.remove('d-none');
      console.error(err);
    }
  });
}

// ==========================================================
// SIGNUP PAGE (signup.php)
// ==========================================================
const signupForm = document.getElementById('signupForm');

if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorBox = document.getElementById('authError');
    errorBox.classList.add('d-none');

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;

    try {
      const res = await fetch('api/auth.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'signup', name, email, phone, password })
      });
      const json = await res.json();

      if (!json.success) {
        errorBox.textContent = json.error;
        errorBox.classList.remove('d-none');
        return;
      }

      window.location.href = 'index.php';
    } catch (err) {
      errorBox.textContent = 'Something went wrong. Please try again.';
      errorBox.classList.remove('d-none');
      console.error(err);
    }
  });
}

// ==========================================================
// LOGOUT (any page with a #logoutBtn, e.g., navbar in index.php)
// ==========================================================
const logoutBtn = document.getElementById('logoutBtn');

if (logoutBtn) {
  logoutBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    await fetch('api/auth.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' })
    });
    window.location.href = 'index.php';
  });
}
