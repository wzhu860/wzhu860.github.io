CREATE TEMP TABLE models (id integer PRIMARY KEY);
CREATE TEMP TABLE evaluations (id integer PRIMARY KEY, model_id integer NOT NULL REFERENCES models(id));
INSERT INTO models VALUES (7);
INSERT INTO evaluations VALUES (42, 7);
SELECT * FROM evaluations;
