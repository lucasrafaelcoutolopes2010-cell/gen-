CREATE DATABASE IF NOT EXISTS BlogDB;
USE BlogDB;
CREATE TABLE IF NOT EXISTS Postagens (
    PostID INT PRIMARY KEY,
    Titulo VARCHAR(255),
    Conteudo TEXT,
    DataPublicacao DATE,
    Autor VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS Comentarios (
    ComentarioID INT PRIMARY KEY,
    PostID INT,
    Conteudo TEXT,
    DataComentario DATE,
    Autor VARCHAR(100),
    FOREIGN KEY (PostID) REFERENCES Postagens(PostID)
);
INSERT INTO Postagens (PostID, Titulo, Conteudo, DataPublicacao, Autor) VALUES
(1, 'Introdução ao SQL', 'Connected DataBase', '2023-01-01', 'Grekwi');
INSERT INTO Comentarios (ComentarioID, PostID, Conteudo, DataComentario, Autor) VALUES
SELECT * FROM Postagens;
SELECT * FROM Comentarios;
