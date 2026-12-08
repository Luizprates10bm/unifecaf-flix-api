CREATE DATABASE IF NOT EXISTS db_unifecaf_flix;
USE db_unifecaf_flix;

DROP TABLE IF EXISTS tbl_filme;

CREATE TABLE tbl_filme (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    sinopse TEXT NOT NULL,
    duracao TIME NOT NULL,
    data_lancamento DATE NOT NULL
);

INSERT INTO tbl_filme (nome, sinopse, duracao, data_lancamento) VALUES
('Duna: Parte Dois', 'Paul Atreides se une a Chani e aos Fremen enquanto busca vingança contra os conspiradores que destruíram sua família em Arrakis.', '02:46:00', '2024-02-29'),
('A Odisseia', 'Adaptação épica de Christopher Nolan sobre a perigosa jornada de retorno do rei Odisseu para Ítaca após a Guerra de Troia.', '02:50:00', '2026-07-17'),
('Project Hail Mary', 'Um astronauta acorda sozinho em uma nave espacial sem memória e precisa usar a ciência para salvar o Sol e a Terra.', '02:25:00', '2026-03-20'),
('Ainda Estou Aqui', 'No Rio de Janeiro dos anos 1970, Eunice Paiva luta para reconstruir a vida de sua família após o desaparecimento de seu marido durante a ditadura.', '02:15:00', '2024-11-07'),
('Deadpool & Wolverine', 'Wade Wilson abandona sua vida tranquila e une forças com um Wolverine relutante para salvar seu universo da extinção.', '02:08:00', '2024-07-25'),
('Divertida Mente 2', 'Com a chegada da adolescência de Riley, novas emoções como Ansiedade, Inveja e Tédio assumem o controle da sala de comando.', '01:36:00', '2024-06-20');
