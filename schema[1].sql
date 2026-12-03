DROP DATABASE IF EXISTS food_delivery;
CREATE DATABASE food_delivery;
USE food_delivery;

CREATE TABLE category (
  category_id   TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_name VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE restaurant (
  restaurant_id   TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  restaurant_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE food_item (
  food_item_id SMALLINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  food_name    VARCHAR(50) NOT NULL UNIQUE,
  category_id  TINYINT UNSIGNED NOT NULL,
  CONSTRAINT fk_food_category FOREIGN KEY (category_id) REFERENCES category(category_id)
);

CREATE TABLE orders (
  order_id          CHAR(7) PRIMARY KEY,
  order_date        DATE NOT NULL,
  restaurant_id     TINYINT UNSIGNED NOT NULL,
  food_item_id      SMALLINT UNSIGNED NOT NULL,
  quantity          TINYINT UNSIGNED NOT NULL DEFAULT 1,
  unit_price        DECIMAL(8,2) NOT NULL,
  total_amount      DECIMAL(10,2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  delivery_time_min SMALLINT UNSIGNED NOT NULL,
  rating            TINYINT UNSIGNED NOT NULL,
  CONSTRAINT fk_order_restaurant FOREIGN KEY (restaurant_id) REFERENCES restaurant(restaurant_id),
  CONSTRAINT fk_order_food       FOREIGN KEY (food_item_id)  REFERENCES food_item(food_item_id),
  CONSTRAINT chk_quantity CHECK (quantity BETWEEN 1 AND 4),
  CONSTRAINT chk_price    CHECK (unit_price > 0),
  CONSTRAINT chk_delivery CHECK (delivery_time_min > 0),
  CONSTRAINT chk_rating   CHECK (rating BETWEEN 1 AND 5)
);
