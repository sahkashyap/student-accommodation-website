<?php session_start(); ?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PG Finder — Student Accommodation</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="assets/css/style.css" rel="stylesheet">
</head>
<body>

<!-- NAVBAR -->
<nav class="navbar navbar-expand-lg navbar-dark custom-navbar">
  <div class="container">
    <a class="navbar-brand fw-bold" href="index.php">🏠 PG Finder</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navMenu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link active" href="index.php">Browse PGs</a></li>
        <?php if (!empty($_SESSION['user_id'])): ?>
          <li class="nav-item"><span class="nav-link">Hi, <?= htmlspecialchars($_SESSION['user_name']) ?></span></li>
          <li class="nav-item"><a class="nav-link" href="#" id="logoutBtn">Logout</a></li>
        <?php else: ?>
          <li class="nav-item"><a class="nav-link" href="login.php">Login</a></li>
          <li class="nav-item"><a class="nav-link" href="signup.php">Sign Up</a></li>
        <?php endif; ?>
      </ul>
    </div>
  </div>
</nav>

<!-- HERO -->
<div class="hero-section text-center text-white">
  <div class="container">
    <h1 class="fw-bold">Find Your Perfect PG Stay</h1>
    <p class="lead">Browse verified student accommodation across top cities</p>
  </div>
</div>

<!-- FILTERS -->
<div class="container mt-4">
  <div class="row g-2 filter-bar p-3 rounded shadow-sm">
    <div class="col-md-3">
      <select id="filterCity" class="form-select">
        <option value="">All Cities</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Pune">Pune</option>
        <option value="Delhi">Delhi</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Chennai">Chennai</option>
      </select>
    </div>
    <div class="col-md-3">
      <select id="filterGender" class="form-select">
        <option value="">Any Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Unisex">Unisex</option>
      </select>
    </div>
    <div class="col-md-2">
      <input type="number" id="filterMinPrice" class="form-control" placeholder="Min ₹">
    </div>
    <div class="col-md-2">
      <input type="number" id="filterMaxPrice" class="form-control" placeholder="Max ₹">
    </div>
    <div class="col-md-2">
      <button id="applyFilters" class="btn btn-primary w-100">Search</button>
    </div>
  </div>
</div>

<!-- LOADING SPINNER -->
<div id="loadingSpinner" class="text-center my-5 d-none">
  <div class="spinner-border text-primary" role="status"></div>
  <p class="mt-2">Loading properties…</p>
</div>

<!-- PROPERTY GRID (rendered dynamically by main.js) -->
<div class="container my-4">
  <div id="propertyGrid" class="row g-4"></div>
  <div id="emptyState" class="text-center text-muted my-5 d-none">
    <h5>No properties match your filters 🕵️</h5>
    <p>Try adjusting your search criteria.</p>
  </div>
</div>

<!-- Optional: React-powered listing mounts here if react-app build is embedded -->
<!-- <div id="react-root" class="container my-4"></div> -->

<footer class="text-center py-4 mt-5 custom-footer text-white">
  <p class="mb-0">&copy; <?= date('Y') ?> PG Finder — Built as a student project</p>
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
