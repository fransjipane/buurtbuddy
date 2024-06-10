-- MariaDB dump 10.19  Distrib 10.6.16-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: buurtbuddydb
-- ------------------------------------------------------
-- Server version	10.6.16-MariaDB-0ubuntu0.22.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `gebruikersnaam` varchar(45) NOT NULL,
  `wachtwoord` varchar(60) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`),
  UNIQUE KEY `gebruikersnaam_UNIQUE` (`gebruikersnaam`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `afspraken`
--

DROP TABLE IF EXISTS `afspraken`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `afspraken` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `datum` date NOT NULL,
  `tijd` time NOT NULL,
  `buddys_id` int(11) NOT NULL,
  PRIMARY KEY (`id`,`buddys_id`),
  UNIQUE KEY `id_UNIQUE` (`id`),
  KEY `fk_afspraken_buddys1_idx` (`buddys_id`),
  CONSTRAINT `fk_afspraken_buddys1` FOREIGN KEY (`buddys_id`) REFERENCES `buddys` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `afspraken`
--

LOCK TABLES `afspraken` WRITE;
/*!40000 ALTER TABLE `afspraken` DISABLE KEYS */;
INSERT INTO `afspraken` VALUES (5,'2024-06-13','17:00:00',10),(6,'2024-06-25','18:00:00',7),(7,'2024-06-21','15:00:00',8);
/*!40000 ALTER TABLE `afspraken` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `berichten`
--

DROP TABLE IF EXISTS `berichten`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `berichten` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `bericht` text NOT NULL,
  `datum_gepost` date NOT NULL,
  `tijd_gepost` time NOT NULL,
  `vnaam` varchar(60) NOT NULL,
  `naam` varchar(60) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `berichten`
--

LOCK TABLES `berichten` WRITE;
/*!40000 ALTER TABLE `berichten` DISABLE KEYS */;
INSERT INTO `berichten` VALUES (14,'Hello world              ','2024-06-10','16:50:00','Remco','Minner'),(15,'HALLOOOOO','2024-06-10','16:50:00','Dario','Minner');
/*!40000 ALTER TABLE `berichten` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `buddys`
--

DROP TABLE IF EXISTS `buddys`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `buddys` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `vnaam` varchar(60) NOT NULL,
  `naam` varchar(60) NOT NULL,
  `beschrijving` text NOT NULL,
  `leeftijd` int(11) NOT NULL,
  `straat` varchar(100) NOT NULL,
  `huisnummer` int(11) NOT NULL,
  `gemeente` varchar(100) NOT NULL,
  `postcode` char(4) NOT NULL,
  `type` enum('SOCIAAL_CONTACT','GEZONDHEID','BEWEGING') NOT NULL,
  `buddy_sinds` date NOT NULL,
  `afbeelding` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `buddys`
--

LOCK TABLES `buddys` WRITE;
/*!40000 ALTER TABLE `buddys` DISABLE KEYS */;
INSERT INTO `buddys` VALUES (5,'Remco','Minner','Momenteel ben ik student aan de hogeschool Odisee in Gent. Ik hou ervan om te programmeren en web development is mijn passie.',20,'Lijsterstraat',9,'Denderleeuw','9470','SOCIAAL_CONTACT','2024-06-10','https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg'),(6,'Youssef','Lyaoui','I have spoken',21,'Veldstraat',16,'Denderleeuw','9470','BEWEGING','2024-06-10','https://static.wikia.nocookie.net/starwars/images/f/f1/Kuiil-TMH.png'),(7,'Pieter','Devries','In mijn vrije tijd hou ik ervan om te koersen. Ik ben geen profwielrenner, dus ik ben nog aardig bij te benen. Zin om een keertje mee te rijden?',28,'Steenweg',676,'Denderleeuw','9470','BEWEGING','2024-06-10','https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg'),(8,'Jan','Janssens','Ik ben verpleger van opleiding dus ik weet wel raad met uw gezondheid. Indien u kwaaltjes heeft die eens zouden bekeken moeten worden, dan kom ik gerust eens langs!',32,'Toekomststraat',43,'Denderleeuw','9470','GEZONDHEID','2024-06-10','https://images.pexels.com/photos/775358/pexels-photo-775358.jpeg'),(9,'Sophie','Vermeulen','Hallo, ik ben Sophie Vermeulen. Als buddy vind ik het belangrijk om mensen te ondersteunen bij het onderhouden van sociaal contact. Ik geniet ervan om nieuwe mensen te ontmoeten en samen activiteiten te ondernemen die het sociale leven verrijken.',23,'Hoogstraat',26,'Denderleeuw','9472','SOCIAAL_CONTACT','2024-06-10','https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg'),(10,'Eva','Peeters','Hey, ik ben Eva Peeters. Mijn passie ligt in het bevorderen van gezondheid en welzijn. Als buddy wil ik anderen helpen bij het maken van gezonde keuzes en het verbeteren van hun algehele welzijn.',33,'Elzenlaan',21,'Welle','9473','GEZONDHEID','2024-06-10','https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg'),(11,'Liesbeth','Declercq','Hoi, ik ben Liesbeth De Clercq. Beweging is een essentieel onderdeel van mijn leven, en ik wil anderen inspireren om actief te blijven. Als buddy begeleid ik graag mensen bij het vinden van plezier in fysieke activiteiten en sporten.',26,'Molenstraat',73,'Liedekerke','1770','BEWEGING','2024-06-10','https://images.pexels.com/photos/963697/pexels-photo-963697.jpeg');
/*!40000 ALTER TABLE `buddys` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `gebruikers`
--

DROP TABLE IF EXISTS `gebruikers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `gebruikers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `vnaam` varchar(60) NOT NULL,
  `naam` varchar(60) NOT NULL,
  `email` varchar(100) NOT NULL,
  `wachtwoord` varchar(60) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id_UNIQUE` (`id`),
  UNIQUE KEY `email_UNIQUE` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `gebruikers`
--

LOCK TABLES `gebruikers` WRITE;
/*!40000 ALTER TABLE `gebruikers` DISABLE KEYS */;
/*!40000 ALTER TABLE `gebruikers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'buurtbuddydb'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-06-10 17:24:15
