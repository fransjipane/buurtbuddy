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
  `type` ENUM("GEZELSCHAP", "MEDISCH", "BEWEGING") NOT NULL,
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
