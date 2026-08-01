<?php
/**
 * One-time helper: run this file once (php generate_hash.php or via browser)
 * to generate a real bcrypt hash for the word "password123".
 * Copy the printed hash and use it to UPDATE the seed users in your database,
 * OR simply ignore this and create test accounts via signup.php instead.
 */

echo password_hash('password123', PASSWORD_BCRYPT);
echo PHP_EOL;
