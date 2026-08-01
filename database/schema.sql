-- ==========================================================
-- Student Accommodation Website - Database Schema + Seed Data
-- ==========================================================

CREATE DATABASE IF NOT EXISTS student_accommodation;
USE student_accommodation;

-- ----------------------------------------------------------
-- Table: users
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,     -- stores bcrypt hash, never plain text
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------
-- Table: properties
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS properties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    city VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    gender ENUM('Male','Female','Unisex') NOT NULL DEFAULT 'Unisex',
    rating DECIMAL(2,1) DEFAULT 0.0,
    image_url VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_city (city),
    INDEX idx_price (price)
);

-- ----------------------------------------------------------
-- Table: amenities
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS amenities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- ----------------------------------------------------------
-- Table: property_amenities (many-to-many junction table)
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS property_amenities (
    property_id INT NOT NULL,
    amenity_id INT NOT NULL,
    PRIMARY KEY (property_id, amenity_id),
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (amenity_id) REFERENCES amenities(id) ON DELETE CASCADE
);

-- ----------------------------------------------------------
-- Table: interested_users (shortlist tracking)
-- ----------------------------------------------------------
CREATE TABLE IF NOT EXISTS interested_users (
    user_id INT NOT NULL,
    property_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, property_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
);

-- ==========================================================
-- SEED DATA
-- ==========================================================

-- Sample users (password for all = "password123", hashed with PHP password_hash)
-- Hash below corresponds to "password123" using bcrypt
INSERT INTO users (name, email, password, phone) VALUES
('Aarav Sharma', 'aarav@example.com', '$2y$10$Uu1c0F1s8yQhQqYV1qz1UOeQe1KX0m0e1nq0z1x1x1x1x1x1x1x1x', '9876543210'),
('Diya Kapoor', 'diya@example.com', '$2y$10$Uu1c0F1s8yQhQqYV1qz1UOeQe1KX0m0e1nq0z1x1x1x1x1x1x1x1x', '9876543211'),
('Rohan Mehta', 'rohan@example.com', '$2y$10$Uu1c0F1s8yQhQqYV1qz1UOeQe1KX0m0e1nq0z1x1x1x1x1x1x1x1x', '9876543212');

-- NOTE: The hashes above are placeholders and will NOT verify correctly.
-- Run generate_hash.php (included in project root) once to print a real
-- bcrypt hash for "password123", then UPDATE users SET password = '<hash>';
-- or simply sign up fresh test users through the /signup.php page.

-- Sample amenities
INSERT INTO amenities (name) VALUES
('WiFi'), ('AC'), ('Laundry'), ('Power Backup'), ('Food Included'),
('Parking'), ('CCTV Security'), ('Housekeeping'), ('Gym'), ('Study Room');

-- Sample properties
INSERT INTO properties (name, city, price, gender, rating, image_url, description) VALUES
('Sunrise PG', 'Bangalore', 8500.00, 'Male', 4.2, 'assets/images/property1.jpg', 'A comfortable PG located close to major tech parks, ideal for working professionals and students.'),
('Green Valley Girls PG', 'Bangalore', 9000.00, 'Female', 4.5, 'assets/images/property2.jpg', 'Safe and secure accommodation for female students with 24/7 CCTV surveillance and warden support.'),
('City Comfort Stay', 'Pune', 7500.00, 'Unisex', 4.0, 'assets/images/property3.jpg', 'Budget-friendly unisex PG near college campuses with all basic amenities included.'),
('Elite Residency', 'Delhi', 12000.00, 'Male', 4.7, 'assets/images/property4.jpg', 'Premium PG accommodation with modern furnishing, gym access, and daily housekeeping.'),
('Student Nest', 'Pune', 6800.00, 'Female', 3.9, 'assets/images/property5.jpg', 'Affordable and homely PG for female students, walking distance from public transport.'),
('Urban Living Hub', 'Hyderabad', 9500.00, 'Unisex', 4.3, 'assets/images/property6.jpg', 'Modern co-living space with study rooms, high-speed WiFi, and community events.'),
('Comfort Zone PG', 'Mumbai', 11000.00, 'Male', 4.1, 'assets/images/property7.jpg', 'Well-located PG near business hubs with spacious rooms and quality food service.'),
('Serene Stay', 'Chennai', 8000.00, 'Female', 4.4, 'assets/images/property8.jpg', 'Peaceful PG environment ideal for students who prefer a quiet study atmosphere.'),
('Metro Living', 'Delhi', 10500.00, 'Unisex', 4.0, 'assets/images/property9.jpg', 'Conveniently located near the metro station with easy connectivity to colleges.'),
('Budget Inn PG', 'Bangalore', 6000.00, 'Male', 3.7, 'assets/images/property10.jpg', 'Economical PG option offering essential amenities for students on a tight budget.'),
('Royal Girls Hostel', 'Mumbai', 10000.00, 'Female', 4.6, 'assets/images/property11.jpg', 'Well-maintained hostel with strict security, nutritious meals, and recreational areas.'),
('Campus Corner PG', 'Chennai', 7200.00, 'Unisex', 4.0, 'assets/images/property12.jpg', 'Located right next to the university campus, perfect for students seeking convenience.');

-- Link properties to amenities (property_amenities)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(1,1),(1,2),(1,4),(1,7),
(2,1),(2,3),(2,5),(2,7),(2,8),
(3,1),(3,4),(3,6),
(4,1),(4,2),(4,5),(4,7),(4,8),(4,9),
(5,1),(5,3),(5,4),
(6,1),(6,2),(6,7),(6,10),
(7,1),(7,2),(7,5),(7,6),
(8,1),(8,3),(8,7),(8,10),
(9,1),(9,4),(9,6),(9,7),
(10,1),(10,4),
(11,1),(11,3),(11,5),(11,7),(11,8),
(12,1),(12,4),(12,7);
