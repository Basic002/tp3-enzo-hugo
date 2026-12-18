# La boîte à excuses du dev

TP3 Automatisation — BUT INFO 3. Suivez l'énoncé du TP.

> **À compléter par l'équipe** (voir l'énoncé du TP).

## Équipe

| Nom | Rôle |
|GIORDANI Enzo| Propriétaire|
|PETROVIC Hugo | Propriétaire|

## Production

URL : _à compléter_

## Lancer le projet en local

Prérequis : Podman démarré (poste Linux de l'IUT : le lancer depuis le menu KDE ; Windows : `podman machine init` une fois, puis `podman machine start`) et Node.js ≥ 22.

1. Créer le volume et lancer le conteneur PostgreSQL :

   ```sh
   podman volume create excuses-data
   podman run -d \
     --name excuses-db \
     -e POSTGRES_USER=excuses \
     -e POSTGRES_PASSWORD=excuses \
     -e POSTGRES_DB=excuses \
     -v excuses-data:/var/lib/postgresql/data \
     -p 5432:5432 \
     docker.io/library/postgres:16
   ```

   Vérifier : `podman ps` doit montrer `excuses-db` en `Up`, et `podman logs excuses-db` doit afficher deux fois `database system is ready to accept connections` (attendre le second).

2. Créer la table et insérer les données de démonstration (une seule fois, le volume les conserve) :

   ```sh
   podman exec -i excuses-db psql -U excuses -d excuses < db/schema.sql
   podman exec -i excuses-db psql -U excuses -d excuses < db/seed.sql
   ```

3. Copier `.env.example` en `.env.local` (jamais commité) avec :

   ```
   DATABASE_URL=postgresql://excuses:excuses@localhost:5432/excuses
   ```

4. Installer et lancer :

   ```sh
   npm install
   npm run dev
   ```

   Vérification : <http://localhost:3000/api/health> doit renvoyer `{"status":"ok","database":"ok"}`.

Les fois suivantes : `podman start excuses-db` puis `npm run dev`.

## Tests à la main

Pour chaque fonctionnalité : « conforme » ou « écart constaté » (décrivez l'écart).

| Fonctionnalité | Local | Production |
|---|---|---|
| F1 — Lister les excuses | OK | |
| F2 — Ajouter une excuse | OK | |
| F3 — Voter | OK | |
| F5 — Dégainer une excuse | OK | |
| F6 — Filtrer par catégorie | OK | |
| F7 — Point de santé | OK | |

## Réponses aux questions de la partie 1

**1. Après `podman rm -f excuses-db` puis la même commande `podman run`, les excuses sont-elles toujours là ?**

Oui. Les 8 excuses sont toujours là.

Le conteneur et les données sont séparés. `podman rm -f` supprime le conteneur. Les données de PostgreSQL ne sont pas dedans : l'option `-v excuses-data:/var/lib/postgresql/data` monte le volume nommé `excuses-data` sur le dossier où PostgreSQL range ses fichiers. Ce volume est géré par Podman à part et n'est pas supprimé avec le conteneur.

Quand on recrée le conteneur avec le même volume, PostgreSQL trouve une base déjà initialisée. Le journal l'indique : « Database directory appears to contain a database; Skipping initialization ». Il ne recrée rien et repart des données existantes. Sans `-v`, les données auraient été dans le conteneur et perdues avec lui. Pour vraiment tout effacer, il faut aussi supprimer le volume (`podman volume rm excuses-data`).

**2. Pourquoi `.env.local` n'apparaît-il pas dans `git status` ? Quel fichier est commité à la place ?**

`.env.local` est listé dans le `.gitignore` avec `.env` et `.env.*.local`. Git l'ignore, donc il n'apparaît pas dans `git status` et ne peut pas être commité par erreur avec un `git add .`. C'est voulu : il contient la valeur réelle de `DATABASE_URL`, avec le mot de passe de la base. Cette valeur est propre à chaque poste (base Podman locale) ou secrète (base Neon de production). Elle n'a rien à faire dans un dépôt partagé.

À la place, on commite `.env.example`. C'est un modèle sans secret : il indique quelles variables l'application attend (`DATABASE_URL`) et leur format, en local et en production. Un nouveau membre de l'équipe le copie en `.env.local` et remplit ses propres valeurs. En production, la vraie valeur n'est pas dans un fichier : elle est saisie dans les variables d'environnement de Vercel.

## Capture : fusion bloquée par la CI

Pull request de démonstration : https://github.com/Basic002/tp3-enzo-hugo/pull/2

Elle casse volontairement un test (`src/app/api/health/route.test.ts` attend `201` au lieu de `200`). Le job `ci` échoue, et comme la règle `protection-main-develop` exige ce check, le bouton Merge reste grisé. La pull request a été fermée sans être fusionnée.

![Fusion bloquée : le check ci (Required) échoue et le bouton Merge est grisé](docs/fusion-bloquee-ci.png)
