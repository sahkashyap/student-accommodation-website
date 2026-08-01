<?php session_start(); ?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Property Details — PG Finder</title>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<link href="assets/css/style.css" rel="stylesheet">
</head>
<body>

<nav class="navbar navbar-expand-lg navbar-dark custom-navbar">
  <div class="container">
    <a class="navbar-brand fw-bold" href="index.php">🏠 PG Finder</a>
    <div class="ms-auto">
      <a href="index.php" class="btn btn-outline-light btn-sm">&larr; Back to Listings</a>
    </div>
  </div>
</nav>

<div class="container my-5">
  <div id="loadingSpinner" class="text-center my-5">
    <div class="spinner-border text-primary" role="status"></div>
  </div>

  <div id="propertyDetail" class="d-none">
    <!-- Populated dynamically via AJAX in main.js -->
  </div>
</div>

<footer class="text-center py-4 mt-5 custom-footer text-white">
  <p class="mb-0">&copy; <?= date('Y') ?> PG Finder — Built as a student project</p>
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
