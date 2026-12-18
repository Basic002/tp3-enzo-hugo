-- Données de démonstration. Les dates sont décalées pour que l'ordre soit stable.
INSERT INTO excuse (texte, categorie, auteur, votes, created_at) VALUES
    ('Ça marchait sur ma machine.',                                   'PROD',     'Alice',  12, now() - interval '7 days'),
    ('C''est un problème de cache, videz-le et réessayez.',           'PROD',     NULL,      9, now() - interval '6 days'),
    ('Le test est instable, il passe une fois sur deux.',             'TESTS',    'Bob',     7, now() - interval '5 days'),
    ('J''ai fait un git push --force sans le faire exprès.',          'GIT',      'Chloé',  15, now() - interval '4 days'),
    ('Il y avait un conflit de merge invisible dans le lockfile.',    'GIT',      NULL,      3, now() - interval '3 days'),
    ('Je n''avais pas reçu l''invitation à la réunion.',              'REUNION',  'David',   5, now() - interval '2 days'),
    ('Le client a changé le besoin hier soir, après la livraison.',   'CLIENT',   'Emma',    9, now() - interval '1 day'),
    ('Mon ordinateur a redémarré tout seul pour une mise à jour.',    'MATERIEL', NULL,      0, now());
