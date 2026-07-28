# Fullstack Northwind Shop

Ein Onlineshop, aufgebaut auf der klassischen Northwind-Datenbank. Kunden können Produkte durchsuchen, in den Warenkorb legen, bestellen und bewerten. Ein separater Admin-Bereich erlaubt die Verwaltung von Produkten und Bestellungen.

Entwickelt im Rahmen der Ausbildung bei CODERS.BAY Vienna.

## Funktionen

### Für Kunden

- Produktübersicht mit Suche nach Produktname und Sortierung
- Wahlweise Pagination oder Infinite Scroll
- Warenkorb (Pinia Store, persistent über localStorage)
- Mini Cart in der Seitenleiste mit aktueller Produktanzahl
- Checkout mit Adresseingabe und vier wählbaren Zahlungsmethoden
- Rabattcodes beim Checkout einlösbar
- Bestellhistorie über mehrere Bestellungen in der aktuellen Session
- Produktdetailseite mit Bewertungsfunktion (Ratings)
- Registrierung und Login

### Für Admins

- Eigener Admin-Bereich (`/admin/orders`, `/admin/products`), nur mit Login sichtbar
- Produkte anlegen, bearbeiten und löschen
- Übersicht aller Bestellungen

### Technisch

- Token-basierte Authentifizierung mit Sessions in der Datenbank
- Passwort-Hashing mit bcrypt
- Automatisierte API-Tests
- URL-Query-Parameter für Produktsuche und Filter

## Tech-Stack

### Frontend

| Bereich          | Technologie |
|------------------|-------------|
| Framework        | Vue 3       |
| Build-Tool       | Vite        |
| State Management | Pinia       |
| Routing          | Vue Router  |

### Backend

| Bereich          | Technologie       |
|------------------|-------------------|
| Framework        | Express 5         |
| Datenbank        | MySQL (northwind) |
| DB-Treiber       | mysql2            |
| Passwort-Hashing | bcryptjs          |
| CORS             | cors              |

### Infrastruktur

| Bereich | Technologie    |
|---------|----------------|
| Setup   | Docker Compose |

## Projektstruktur

```
├── docker-compose.yml
├── db/
│   └── init/
│       ├── 01-northwind-schema.sql
│       ├── 02-northwind-data.sql
│       └── 03-custom-tables.sql
├── backend/
│   ├── routes/
│   │   ├── products.js       # Produkt CRUD
│   │   ├── orders.js         # Bestellungen
│   │   ├── order_details.js  # Bestellpositionen
│   │   ├── employees.js      # Mitarbeiter (Northwind)
│   │   ├── ratings.js        # Produktbewertungen
│   │   ├── auth.js           # Register, Login, Logout
│   │   └── discount.js       # Rabattcode-Prüfung
│   ├── db.js                 # MySQL Verbindung
│   ├── models.js             # Datenmodelle
│   ├── server.js             # Express App Setup
│   └── tests.js              # API Tests
└── frontend/
    └── web-shop-frontend/
        ├── index.html
        ├── vite.config.js
        └── src/
            ├── main.js
            ├── App.vue
            ├── api/               # API Client (northwind-api.js)
            ├── stores/            # Pinia Stores: cart, products, orders, admin, ratings, employees
            ├── assets/
            │   ├── img/
            │   └── video/
            ├── components/
            │   ├── base/          # Wiederverwendbare Base-Komponenten
            │   └── products/      # ProductsTable, MiniCart, OrderHistory, Pagination, Filter
            ├── views/             # Home, Products, ProductDetail, Cart, Checkout, Login, Register
            │   └── admin/         # AdminView, AdminOrdersView, AdminProductsView
            └── router/            # Routing-Konfiguration
```

## API Endpunkte

| Methode | Endpoint              | Beschreibung                                                 |
|---------|-----------------------|--------------------------------------------------------------|
| GET     | `/products`           | Alle Produkte, mit Suche und Sortierung über Query-Parameter |
| GET     | `/products/:id`       | Produkt by ID                                                |
| POST    | `/products`           | Produkt erstellen (Admin)                                    |
| PUT     | `/products/:id`       | Produkt bearbeiten (Admin)                                   |
| DELETE  | `/products/:id`       | Produkt löschen (Admin)                                      |
| GET     | `/employees`          | Alle Mitarbeiter                                             |
| GET     | `/orders`             | Alle Bestellungen                                            |
| GET     | `/orders/:id`         | Bestellung by ID                                             |
| POST    | `/orders`             | Bestellung erstellen                                         |
| PUT     | `/orders/:id`         | Bestellung bearbeiten                                        |
| DELETE  | `/orders/:id`         | Bestellung löschen                                           |
| GET     | `/order-details`      | Alle Bestellpositionen                                       |
| POST    | `/order-details`      | Bestellposition erstellen                                    |
| GET     | `/ratings/:productId` | Bewertungen eines Produkts                                   |
| POST    | `/ratings`            | Bewertung abgeben                                            |
| POST    | `/auth/register`      | Registrierung                                                |
| POST    | `/auth/login`         | Login                                                        |
| POST    | `/auth/logout`        | Logout                                                       |
| POST    | `/discount/validate`  | Rabattcode prüfen                                            |

## Setup

### Voraussetzungen

- Docker & Docker Compose

### Mit Docker starten (empfohlen)

```bash
docker compose up -d
```

Das startet automatisch drei Container:

- **db** — MySQL mit vollständig importierter Northwind-Datenbank samt Testdaten und den projekteigenen Zusatztabellen (`ratings`, `users`, `sessions`, `discount_codes`)
- **backend** — Express API auf `http://localhost:3000`
- **frontend** — Vue-App auf `http://localhost:5173`

Beim allerersten Start (leeres Datenbank-Volume) werden die SQL-Dateien aus `db/init/` automatisch eingespielt. Zum kompletten Zurücksetzen der Datenbank:

```bash
docker compose down -v
docker compose up -d
```

### Ohne Docker (manuelles Setup)

Falls lieber lokal ohne Docker gearbeitet wird, müssen Node.js und eine lokale MySQL-Installation mit importierter Northwind-Datenbank vorhanden sein. Die drei SQL-Dateien aus `db/init/` (in dieser Reihenfolge) manuell einspielen, danach:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend/web-shop-frontend
npm install
npm run dev
```

### Tests ausführen

```bash
cd backend
npm run test
```

## Bekannte Einschränkungen

- Die Datenbankzugangsdaten stehen aktuell direkt in `backend/db.js`, für eine produktive Umgebung sollten diese über Umgebungsvariablen (`.env`) verwaltet werden
- Admin-Zugang und normale Nutzeraccounts sind aktuell nicht klar voneinander getrennt

## Entwicklungsverlauf

Ein detailliertes, chronologisches Protokoll aller Entwicklungsschritte findet sich in [DEVLOG.md](./DEVLOG.md).

## Autor

**Ana Duric**
CODERS.BAY Vienna, FIA Abschlussprojekt 2026