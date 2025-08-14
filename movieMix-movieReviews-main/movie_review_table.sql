CREATE TABLE movie_review (
  reviewId INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  rating INT NOT NULL,
  movieId VARCHAR(50) NOT NULL,
  movieImage VARCHAR(255),
  movieTitle VARCHAR(255) NOT NULL,
  movieYear INT,
  reviewText TEXT
);

-- CREATE TABLE `vyvivian_moviemix`.`movie_review` (`reviewId` INT NOT NULL AUTO_INCREMENT , `userId` INT NOT NULL , `rating` INT NOT NULL , `movieId` VARCHAR(50) NOT NULL , `movieTitle` VARCHAR(255) NOT NULL , `movieYear` INT NOT NULL , `reviewText` TEXT NOT NULL , PRIMARY KEY (`reviewId`)) ENGINE = InnoDB;
