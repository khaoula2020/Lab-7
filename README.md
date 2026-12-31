# Lab 7 - Authentification stateless avec JWT

API REST Node.js / Express / MySQL (suite du Lab 6), sécurisée par un token JWT.

## Fonctionnalités

- Inscription et connexion (mots de passe hachés avec bcrypt)
- Access token JWT valable 1 heure
- Rôles USER et ADMIN
- Validation des champs à l'inscription
- Gestion centralisée des erreurs
- CORS restreint et limitation des tentatives de connexion

## Installation

Prérequis : Node.js, MySQL (XAMPP / phpMyAdmin), Postman.

```bash
git clone https://github.com/khaoula2020/Lab-7.git
cd Lab-7/product-api
npm install
```

1. Dans phpMyAdmin, exécuter `sql/create_database.sql`, puis `sql/seed_data.sql`.
2. Créer un utilisateur MySQL ayant les droits sur la base `lab_product`.
3. Créer le fichier `product-api/.env` :

```
PORT=3000
DB_HOST=localhost
DB_USER=votre_utilisateur_mysql
DB_PASSWORD=votre_mot_de_passe
DB_NAME=lab_product
JWT_SECRET=une_longue_cle_aleatoire
JWT_EXPIRES_IN=1h
```

4. Lancer l'API avec `npm start` : elle est disponible sur http://localhost:3000

## Routes

| Méthode | Route | Accès |
|---|---|---|
| POST | /api/auth/register | public |
| POST | /api/auth/login | public |
| GET | /api/auth/me | connecté |
| GET | /api/products, /api/products/:id, /api/products/search | connecté |
| POST, PUT, DELETE | /api/products | ADMIN |
| GET, POST, PUT, DELETE | /api/categories | public |

Les routes protégées attendent l'en-tête `Authorization: Bearer <token>`.

## Créer un administrateur

S'inscrire avec `/api/auth/register`, puis exécuter :

```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@test.com';
```

Se reconnecter ensuite pour obtenir un nouveau token.

## Tests

Importer dans Postman la collection du dossier `product-api/postman`.

## Sécurité

- Requêtes préparées contre les injections SQL
- Le fichier `.env` n'est pas versionné
- En production, utiliser HTTPS