-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema buurtbuddy
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema buurtbuddy
-- -----------------------------------------------------

CREATE SCHEMA IF NOT EXISTS `buurtbuddy` DEFAULT CHARACTER SET utf8 ;
USE `buurtbuddy` ;

-- -----------------------------------------------------
-- Table `buurtbuddy`.`gebruikers`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `buurtbuddy`.`gebruikers` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `vnaam` VARCHAR(60) NOT NULL,
  `naam` VARCHAR(60) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `wachtwoord` VARCHAR(60) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `id_UNIQUE` (`id` ASC) VISIBLE,
  UNIQUE INDEX `email_UNIQUE` (`email` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `buurtbuddy`.`buddys`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `buurtbuddy`.`buddys` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `vnaam` VARCHAR(60) NOT NULL,
  `naam` VARCHAR(60) NOT NULL,
  `beschrijving` TEXT NOT NULL,
  `leeftijd` INT NOT NULL,
  `straat` VARCHAR(100) NOT NULL,
  `huisnummer` INT NOT NULL,
  `gemeente` VARCHAR(100) NOT NULL,
  `postcode` CHAR(4) NOT NULL,
  `type` ENUM("SOCIAAL CONTACT", "GEZONDHEID", "BEWEGING") NOT NULL,
  `buddy_sinds` DATE NOT NULL,
  `afbeelding` LONGBLOB NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `id_UNIQUE` (`id` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `buurtbuddy`.`afspraken`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `buurtbuddy`.`afspraken` (
  `id` INT NOT NULL,
  `datum` DATE NOT NULL,
  `tijd` TIME NOT NULL,
  `gebruikers_id` INT NOT NULL,
  `buddys_id` INT NOT NULL,
  PRIMARY KEY (`id`, `gebruikers_id`, `buddys_id`),
  UNIQUE INDEX `id_UNIQUE` (`id` ASC) VISIBLE,
  INDEX `fk_afspraken_gebruikers_idx` (`gebruikers_id` ASC) VISIBLE,
  INDEX `fk_afspraken_buddys1_idx` (`buddys_id` ASC) VISIBLE,
  CONSTRAINT `fk_afspraken_gebruikers`
    FOREIGN KEY (`gebruikers_id`)
    REFERENCES `buurtbuddy`.`gebruikers` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_afspraken_buddys1`
    FOREIGN KEY (`buddys_id`)
    REFERENCES `buurtbuddy`.`buddys` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `buurtbuddy`.`berichten`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `buurtbuddy`.`berichten` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `bericht` TEXT NOT NULL,
  `datum_gepost` DATE NOT NULL,
  `tijd_gepost` TIME NOT NULL,
  `gebruikers_id` INT NOT NULL,
  PRIMARY KEY (`id`, `gebruikers_id`),
  UNIQUE INDEX `id_UNIQUE` (`id` ASC) VISIBLE,
  INDEX `fk_berichten_gebruikers1_idx` (`gebruikers_id` ASC) VISIBLE,
  CONSTRAINT `fk_berichten_gebruikers1`
    FOREIGN KEY (`gebruikers_id`)
    REFERENCES `buurtbuddy`.`gebruikers` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `buurtbuddy`.`admins`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `buurtbuddy`.`admins` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `gebruikersnaam` VARCHAR(45) NOT NULL,
  `wachtwoord` VARCHAR(60) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `id_UNIQUE` (`id` ASC) VISIBLE,
  UNIQUE INDEX `gebruikersnaam_UNIQUE` (`gebruikersnaam` ASC) VISIBLE)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;

-- Verwijder alle inhoud uit elke tabel
DELETE FROM berichten;
DELETE FROM afspraken;
DELETE FROM admins;
DELETE FROM buddys;
DELETE FROM gebruikers;

-- Voeg nepgegevens toe aan de tabel 'gebruikers'
-- Voeg nepgegevens toe aan de tabel 'gebruikers'
INSERT INTO buurtbuddy.gebruikers (id, vnaam, naam, email, wachtwoord) 
VALUES 
(1, 'John', 'Doe', 'john.doe@example.com', 'wachtwoord123'),
(2, 'Jane', 'Smith', 'jane.smith@example.com', 'geheim456'),
(3, 'Alice', 'Johnson', 'alice.johnson@example.com', 'qwerty789');

-- Voeg nepgegevens toe aan de tabel 'buddys' en zorg ervoor dat de IDs overeenkomen met die van de gebruikers
INSERT INTO buurtbuddy.buddys (id, vnaam, naam, beschrijving, leeftijd, straat, huisnummer, gemeente, postcode, type, buddy_sinds, afbeelding) 
VALUES 
(1, 'Michael', 'Jordan', 'Ik ben een sportliefhebber en ik help graag anderen actief te worden.', 35, 'Main Street', 123, 'New York', '123', 'BEWEGING', '2022-01-15', 'afbeelding_blob_data'),
(2, 'Emma', 'Thompson', 'Ik ben een gezondheidsdeskundige en ik sta klaar om medisch advies te geven.', 42, 'Broadway', 456, 'Los Angeles', '456', 'GEZONDHEID', '2022-02-20', 'afbeelding_blob_data'),
(3, 'Sophie', 'Wilson', 'Ik ben sociaal en hou van gezelligheid. Laten we samen leuke dingen doen!', 28, 'Market Street', 789, 'San Francisco', '789', 'SOCIAAL CONTACT', '2022-03-25', 'afbeelding_blob_data');

-- Voeg nepgegevens toe aan de tabel 'berichten' en zorg ervoor dat de gebruikers_id's overeenkomen met die van de gebruikers
INSERT INTO buurtbuddy.berichten (bericht, datum_gepost, tijd_gepost, gebruikers_id) 
VALUES 
('Dit is een voorbeeldbericht.', '2024-06-02', '12:30:00', 1),
('Een ander voorbeeldbericht.', '2024-06-03', '10:45:00', 2),
('Nog een nepbericht.', '2024-06-04', '15:20:00', 3);

INSERT INTO buurtbuddy.afspraken (id, datum, tijd, gebruikers_id, buddys_id) 
VALUES 
(1, '2024-06-10', '09:00:00', 1, 1),
(2, '2024-06-12', '10:30:00', 2, 2),
(3, '2024-06-15', '14:00:00', 3, 3);

-- Voeg nepgegevens toe aan de tabel 'admins'
INSERT INTO buurtbuddy.admins (id, gebruikersnaam, wachtwoord) 
VALUES 
(1, 'admin1', 'admin1password'),
(2, 'admin2', 'admin2password'),
(3, 'admin3', 'admin3password');


SELECT bericht, datum_gepost, tijd_gepost, vnaam, naam 
FROM berichten 
INNER JOIN gebruikers ON gebruikers_id = gebruikers.id;

SELECT datum, tijd, buddys.type, buddys.vnaam, buddys.naam FROM afspraken
INNER JOIN buddys ON buddys.id = buddys_id
INNER JOIN gebruikers ON gebruikers.id = gebruikers_id;

SELECT * FROM afspraken;

SELECT * FROM buddys;

