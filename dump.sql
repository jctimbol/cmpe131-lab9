PRAGMA foreign_keys=OFF;
BEGIN TRANSACTION;

-- database schema
CREATE TABLE inventory (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            productName TEXT,
            productQuantity INTEGER
        );

-- seed info (from faker.js; run command with 'npm run seed')
INSERT INTO inventory VALUES(1,'Refined Bamboo Pants',17);
INSERT INTO inventory VALUES(2,'Modern Marble Ball',11);
INSERT INTO inventory VALUES(3,'Handcrafted Ceramic Hat',12);
INSERT INTO inventory VALUES(4,'Sleek Bamboo Chicken',49);
INSERT INTO inventory VALUES(5,'Oriental Steel Bacon',38);
INSERT INTO inventory VALUES(6,'Tasty Granite Chicken',37);
INSERT INTO inventory VALUES(7,'Tasty Wooden Fish',8);
INSERT INTO inventory VALUES(8,'Fantastic Plastic Table',12);
INSERT INTO inventory VALUES(9,'Handmade Ceramic Car',17);
INSERT INTO inventory VALUES(10,'Gorgeous Steel Pizza',3);
INSERT INTO inventory VALUES(11,'Bespoke Granite Chips',7);
INSERT INTO inventory VALUES(12,'Elegant Plastic Sausages',8);
INSERT INTO inventory VALUES(13,'Rustic Bamboo Tuna',7);
INSERT INTO inventory VALUES(14,'Practical Steel Chair',1);
INSERT INTO inventory VALUES(15,'Licensed Wooden Shirt',20);
INSERT INTO inventory VALUES(16,'Licensed Granite Bike',9);
INSERT INTO inventory VALUES(17,'Ergonomic Concrete Cheese',31);
INSERT INTO inventory VALUES(18,'Handcrafted Cotton Gloves',40);
INSERT INTO inventory VALUES(19,'Tasty Wooden Chair',49);
INSERT INTO inventory VALUES(20,'Bespoke Granite Towels',38);
DELETE FROM sqlite_sequence;
INSERT INTO sqlite_sequence VALUES('inventory',20);
COMMIT;
