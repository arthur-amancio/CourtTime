CREATE TABLE reservas (
  id bigint PRIMARY KEY,
  codigo text NOT NULL UNIQUE,
  titulo text NOT NULL
);

CREATE TABLE participantes_reserva (
  id bigint PRIMARY KEY,
  reserva_id bigint NOT NULL REFERENCES reservas(id),
  nome text NOT NULL
);

INSERT INTO reservas VALUES
  (41001, 'ENSAIO-REST-001', 'Reserva fictícia de ensaio');
INSERT INTO participantes_reserva VALUES
  (51001, 41001, 'Participante Fictício Um'),
  (51002, 41001, 'Participante Fictício Dois');
