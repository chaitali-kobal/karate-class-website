CREATE DATABASE karate_db;

USE karate_db;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  dob DATE NOT NULL,
  gender VARCHAR(10),
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(10),
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
select * from students;

DESCRIBE students;

CREATE TABLE student_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  belt_rank VARCHAR(50) DEFAULT 'White Belt',
  belt_color VARCHAR(20) DEFAULT '#D1D5DB',
  course VARCHAR(100),
  classes_attended INT DEFAULT 0,
  tournament_wins INT DEFAULT 0,
  attendance_rate INT DEFAULT 0,
  hours_trained INT DEFAULT 0,
  katas_learned INT DEFAULT 0,
  tournaments INT DEFAULT 0,
  next_belt_test DATE,
  status VARCHAR(20) DEFAULT 'Active',
  total_fees DECIMAL(10,2) DEFAULT 5000,
  fees_paid DECIMAL(10,2) DEFAULT 0,
  fees_remaining DECIMAL(10,2) DEFAULT 5000,
  last_payment_date DATE,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

select * from student_profiles;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  category VARCHAR(100),
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2),
  rating DECIMAL(3,1) DEFAULT 0,
  reviews INT DEFAULT 0,
  image VARCHAR(500),
  description TEXT,
  in_stock BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(100),
  phone VARCHAR(20),
  address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(10),
  payment_method VARCHAR(50) DEFAULT 'COD',
  subtotal DECIMAL(10,2),
  shipping DECIMAL(10,2),
  total DECIMAL(10,2),
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE SET NULL
);

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(200),
  price DECIMAL(10,2),
  quantity INT DEFAULT 1,
  size VARCHAR(10),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

INSERT INTO products (name, category, price, original_price, rating, reviews, image, description, in_stock) VALUES
('Premium Karate Gi - Adult', 'Uniforms', 2499, 3499, 4.8, 156, 'https://images.unsplash.com/photo-1678804481549-91d137d0e70b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXJhdGUlMjBnaSUyMHVuaWZvcm0lMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzcyNDYwMTkxfDA&ixlib=rb-4.1.0&q=80&w=1080', 'Professional-grade karate gi made from high-quality cotton blend.', TRUE),
('Kids Karate Uniform', 'Uniforms', 1799, 2499, 4.7, 203, '/images/kidswear.jpeg', 'Comfortable kids karate uniform.', TRUE),
('White Belt', 'Belts', 199, 299, 4.9, 567, '/images/whitebelt.jpeg', 'Standard white belt for beginners.', TRUE),
('Colored Belt Set', 'Belts', 349, 499, 4.8, 234, '/images/colorbelt.jpeg', 'Complete colored belt set.', TRUE),
('Training Gloves Set', 'Protective Gear', 899, 1299, 4.6, 89, '/images/glove.jpeg', 'Professional training gloves.', TRUE),
('Protective Gear Set', 'Protective Gear', 1799, 2499, 4.7, 112, '/images/protectivegear.jpeg', 'Complete protective gear set.', TRUE),
('Focus Mitts Pair', 'Training Equipment', 699, 999, 4.5, 78, '/images/mitte.jpeg', 'Professional focus mitts.', TRUE),
('Kick Shield', 'Training Equipment', 1299, 1799, 4.6, 95, '/images/kickshield.jpeg', 'Heavy duty kick shield.', TRUE),
('MNKDA Gym Bag', 'Accessories', 599, 899, 4.4, 145, '/images/mnkdabag.jpeg', 'Spacious gym bag with MNKDA logo.', TRUE),
('Water Bottle', 'Accessories', 249, 399, 4.3, 89, '/images/bottle.jpeg', 'Durable water bottle.', TRUE),
('Training T-Shirt', 'Accessories', 399, 599, 4.5, 167, '/images/tshirt.jpeg', 'Comfortable training t-shirt.', TRUE),
('Head Guard', 'Protective Gear', 799, 1199, 4.7, 103, '/images/headguard.jpeg', 'Full head protection guard.', TRUE);

select * from order_items;