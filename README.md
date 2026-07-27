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

## Projektstruktur

```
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
│   ├── server.js             # Express App Setup
│   └── tests.js              # Automatisierte API Tests
└── frontend/
    └── web-shop-frontend/
        └── src/
            ├── api/               # API Client (northwind-api.js)
            ├── stores/            # Pinia Stores: cart, products, orders, admin, ratings, employees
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

- Node.js
- MySQL mit importierter Northwind-Datenbank

### Datenbank vorbereiten

Zusätzlich zur Standard-Northwind-Datenbank werden folgende Tabellen benötigt:

```sql
USE northwind;

CREATE TABLE ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  rating TINYINT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    session_token VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE discount_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_percent INT NOT NULL,
    expires_at DATETIME NULL,
    max_uses INT DEFAULT 1,
    used INT DEFAULT 0
);

ALTER TABLE orders ADD discount_code VARCHAR(50) NULL;
ALTER TABLE orders ADD discount_percent INT DEFAULT 0;
```

### Backend starten

```bash
cd backend
npm install
npm run dev
```

Läuft standardmäßig auf `http://localhost:3000`

### Frontend starten

```bash
cd frontend/web-shop-frontend
npm install
npm run dev
```

Läuft standardmäßig auf `http://localhost:5173`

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