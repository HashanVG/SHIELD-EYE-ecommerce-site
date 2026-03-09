-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: shieldeye_db
-- ------------------------------------------------------
-- Server version	9.6.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
SET @MYSQLDUMP_TEMP_LOG_BIN = @@SESSION.SQL_LOG_BIN;
SET @@SESSION.SQL_LOG_BIN= 0;

--
-- GTID state at the beginning of the backup 
--

SET @@GLOBAL.GTID_PURGED=/*!80000 '+'*/ '4ea9a10e-f84c-11f0-a5c2-00ffbc6a01a7:1-137';

--
-- Table structure for table `cart`
--

DROP TABLE IF EXISTS `cart`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cart` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cart`
--

LOCK TABLES `cart` WRITE;
/*!40000 ALTER TABLE `cart` DISABLE KEYS */;
INSERT INTO `cart` VALUES (3,3,5,1);
/*!40000 ALTER TABLE `cart` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Frames'),(3,'Contact Lenses'),(4,'Sun Glasses');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `price` decimal(38,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  KEY `product_id` (`product_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

LOCK TABLES `order_items` WRITE;
/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,5,1,7999.00),(2,2,5,1,7999.00),(3,3,5,1,7999.00),(4,4,11,1,4500.00),(5,5,11,1,4800.00),(6,6,8,1,6999.00),(7,7,12,1,4500.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `total_price` decimal(38,2) DEFAULT NULL,
  `order_status` enum('PENDING','PAID','CANCELLED') DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

LOCK TABLES `orders` WRITE;
/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,2,7999.00,'PENDING','2026-01-23 18:01:52'),(2,2,7999.00,'PENDING','2026-01-23 18:43:29'),(3,1,7999.00,'PENDING','2026-01-23 18:50:22'),(4,2,4500.00,'PENDING','2026-01-23 19:23:28'),(5,2,4800.00,'PENDING','2026-01-24 06:07:19'),(6,2,6999.00,'PENDING','2026-01-27 04:24:13'),(7,2,4500.00,'PENDING','2026-02-06 07:26:23');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `description` text,
  `price` double NOT NULL,
  `stock` int NOT NULL,
  `category_id` int DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `category` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (4,'Classic Round Gold','The Classic Round Gold frame features a timeless circular design finished in a warm gold tone. Lightweight, durable, and effortlessly stylish, it adds a refined touch to both casual and formal looks.',8999,9,1,'/assets/frame1.jpg','2026-01-23 17:01:23',NULL),(5,'Bold Black Square','Bold Black Square features a strong square silhouette with a sleek black finish for a confident, modern look. Designed for durability and all-day comfort, this frame adds sharp definition to your style and suits both casual and professional wear.',7999,6,1,'/assets/frame2.jpg','2026-01-23 17:04:00',NULL),(6,'Modern Thin Round','example',8999,4,1,'/assets/frame3.jpg','2026-01-23 17:04:59',NULL),(7,'Tortoise Shell Vintage','example',9999,6,1,'/assets/frame4.jpg','2026-01-23 17:06:06',NULL),(8,'Sleek Gunmetal Rect','example',6999,11,1,'/assets/frame5.jpg','2026-01-23 17:09:00',NULL),(9,'Vibrant Orange Round','example',7999,10,1,'/assets/frame6.jpg','2026-01-23 17:09:46',NULL),(10,'Daily Comfort Aqua','Premium daily disposable contact lenses for maximum comfort.',4500,100,3,'/contact-lenses/2a0af94e26f37c4d30d6a741cf796c76.jpg','2026-01-23 19:02:59',NULL),(11,'FreshLook ColorBlends','Vibrant colored contact lenses to enhance your look.',4800,50,3,'/contact-lenses/4f32dbef3f8d27dd15b96607277231fd.jpg','2026-01-23 19:11:06',NULL),(12,'Air Optix HydraGlyde','HydraGlyde Moisture Matrix for long-lasting comfort.',4500,75,3,'/contact-lenses/b1134db7911a0dab80b57c7f1ff66234.jpg','2026-01-23 19:11:06',NULL),(13,'Acuvue Oasys Astigmatism','example',4500,22,3,'/contact-lenses/babeeb60090872120bb3574cc60e2d39.jpg','2026-01-23 19:16:31',NULL),(14,'Biofinity Multifocal','example2',4500,30,3,'/contact-lenses/ed31f5014053b8f52776c675ff2d8916.jpg','2026-01-23 19:19:36',NULL),(15,'Dailies Total1','example3',4500,17,3,'/contact-lenses/f6ee3231b9caa9bb77c2f6bd4386e947.jpg','2026-01-23 19:22:01',NULL),(16,'Polarized Aviator Classic','Timeless aviator style with polarized lenses for superior glare reduction.',8500,40,4,'/sun-glasses/478e8c6ccf2364278fd132745fe96a94.jpg','2026-01-23 19:26:44',NULL),(17,'Retro Square Wayfarer','Classic wayfarer design with modern UV protection.',7200,60,4,'/sun-glasses/9fb7d23373620fe631671e956ad70f85.jpg','2026-01-23 19:26:44',NULL),(18,'Sport Performance Shield','Wide field of view and secure fit for high-intensity activities.',9500,30,4,'/sun-glasses/a5106baa85165132c44ad31269cdc1a7.jpg','2026-01-23 19:26:44',NULL),(19,'Urban Chic Round','Trendy round frames perfect for a festival look.',6800,45,4,'/sun-glasses/b5770c59a302364f9906369fc0e36cd8.jpg','2026-01-23 19:32:38',NULL),(20,'Vintage Cat Eye','Bold cat-eye silhouette for a statement vintage vibe.',7900,25,4,'/sun-glasses/e485e91974817f1ef02299e1cbe0d3a6.jpg','2026-01-23 19:32:38',NULL),(21,'Modern Geometric','Sharp geometric angles for the contemporary fashionista.',8200,35,4,'/sun-glasses/f4b988edfe12a5792aba609f47966747.jpg','2026-01-23 19:32:38',NULL),(27,'sasas','asas',2121,12,4,'/sun-glasses/abc.jpg','2026-03-09 17:21:30',NULL);
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `phone` varchar(255) DEFAULT NULL,
  `role` enum('ADMIN','CUSTOMER') DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Admin','admin@gmail.com','admin123','2026-01-23 15:51:50','','ADMIN'),(2,'fdfdf','thulanadj@gmail.com','123456','2026-01-23 18:01:39','dfdfdf','CUSTOMER'),(3,'aaaaaaaa','thulanadj1@gmail.com','meow','2026-01-23 18:47:33','21111','CUSTOMER'),(4,'shehan','shehan@gmail.com','shehan','2026-01-23 19:36:36','45789658','CUSTOMER');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
SET @@SESSION.SQL_LOG_BIN = @MYSQLDUMP_TEMP_LOG_BIN;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-09 23:10:24
