-- Schéma de la boîte à excuses (identique en local et en production).
CREATE TABLE excuse (
    id          SERIAL PRIMARY KEY,
    texte       VARCHAR(200) NOT NULL CHECK (char_length(texte) >= 10),
    categorie   VARCHAR(20)  NOT NULL
                CHECK (categorie IN ('PROD', 'TESTS', 'GIT', 'REUNION', 'CLIENT', 'MATERIEL')),
    auteur      VARCHAR(30),
    votes       INTEGER      NOT NULL DEFAULT 0 CHECK (votes >= 0),
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);
