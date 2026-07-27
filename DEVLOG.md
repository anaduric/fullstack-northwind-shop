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

                                                    CREATE TABLE discount_codes(
                                                    	id INT AUTO_INCREMENT PRIMARY KEY,
                                                    	code VARCHAR(50) UNIQUE NOT NULL,
                                                    	discount_percent INT NOT NULL,
                                                    	expires_at DATETIME NULL,
                                                    	max_uses INT DEFAULT 1,
                                                    	used INT DEFAULT 0
                                                    );

                                                    INSERT INTO discount_codes (code, discount_percent, expires_at, max_uses)
                                                    VALUES ("NORTH10", 10, "2025-12-31 23:59:59", 999);

                                                    ALTER TABLE orders ADD discount_code VARCHAR(50) NULL;

                                                    ALTER TABLE orders ADD discount_percent INT DEFAULT 0;

2025-10-27: Grundeinrichtung, Grundstruktur

In meinem Projekt gibt es zwei Hauptordner:
backend/ für das Express-Backend ✓
frontend/ für das Vue-Frontend ✓

Beide Teile lassen sich mit npm run dev starten und laufen auf unterschiedlichen Ports,
sodass Backend und Frontend gleichzeitig parallel arbeiten können. ✓

Das Backend mit Express wurde für die Products-API eingerichtet. ✓

Im Frontend wird über fetch auf die API zugegriffen, sodass die Daten dynamisch angezeigt werden können. ✓
Zudem wurde eine wiederverwendbare Base-Navbar erstellt. ✓


2025-10-30: Warenkorb-Funktion & Produktseite

Im Frontend wurde ein neuer Pinia-Store für den Warenkorb (Cart) erstellt.
Produkte können direkt aus der Produktliste in den Warenkorb hinzugefügt werden.
Im Warenkorb (/cart) werden alle hinzugefügten Produkte mit Preis, Menge und Gesamtpreis angezeigt.
Mengen können angepasst oder Produkte entfernt werden. ✓

Ein Mini-Cart in der Seitenleiste zeigt die aktuelle Anzahl der Produkte im Warenkorb an.
Auf der Produktseite wurde ein Button „Go to Cart“ ergänzt, der direkt zur Warenkorb-Ansicht führt. ✓

Der BaseButton wurde überarbeitet (disabled). ✓

Das Layout der Produktseite und des Warenkorbs wurde optisch verbessert
(einheitliche Farben, runde Buttons, klare Tabellenstruktur) ✓


2025-10-31 bis 2025-11-03: Check-out & Bestellungen

Im Frontend wurde auf der Route /cart ein Checkout-Button ergänzt, der zur Seite /checkout führt. ✓
Auf der Checkout-Seite können Adressdaten eingegeben werden (Name, Stadt, PLZ, Adresse). ✓
Über einen „Order“-Button werden die Bestelldaten (Adresse + Warenkorb) per POST-Request an /orders gesendet. ✓

Im Backend wird der Request verarbeitet und es werden Einträge in den Tabellen orders und order_details erstellt. ✓
Die Tabelle orders speichert unter anderem: order_date, ship_name, ship_city, ship_zip_postal_code, ship_address.
Die Tabelle order_details enthält: order_id, product_id, quantity, unit_price. ✓

Zusätzlich wurde grundlegendes Styling umgesetzt. ✓


ERWEITERUNGEN (umgesetzt):

Sortieren & Suche nach Produktnamen ✓

Persistenter Warenkorb via localStorage ✓

Admin-Routen (/admin/orders & /admin/products) mit zugehörigen API-Endpunkten ✓

Automatisierte API-Tests (mind. 5 Routen & Methoden) mit npm run test ✓

Mehrere Bestellungen in der aktuellen Browser-Session ermöglichen und alle bisherigen Bestellungen
anzeigen ✓

Login/Logout (Admin):
    -eingeloggt: Zugriff auf "/admin" in der Navigationsleiste ✓
    -ausgeloggt: kein Zugriff auf "/admin" ✓

Neue Tabelle ratings in der DB, Bewertungen pro Produkt, Anzeige & Abgabe in ProductDetailsView.

Einfache API-Authentifizierung (HTTP Basic Auth) ✓
    → Nur Lesen von Produkten & Erstellen von Orders ohne Login möglich.
    → Admin-Login (root / DeinSicheresPasswort) nötig für Produkt-Änderungen & Order-Übersicht.
    → Login-/Logout-Status im Pinia-Store, Anzeige in Navbar angepasst.
! Einfache HTTP-Authentifizierung wurde entfernt. (stattdessen: tokens)

Neue ProductDetailsView mit Bewertungsanzeige & Rating-Funktion. ✓

2025-11-21: Infinite Scroll + Pagination

infinite scroll:
    → auswählen zwischen infinite scroll und pagination
    → loadMoreProducts() in products store
    → reaktive Variable : scrollMode
        → standard → pagination
        → infinite scroll nur möglich wenn scrollMode === 'scroll'

2025-11-24: Refactoring ProductsTable & Admin-Produktverwaltung

ProductsTable in wiederverwendbare Komponenten aufgeteilt (Order History, Mini Cart, Pagination).
Admin-Store greift auf ProductsStore zu, lädt Produkte unabhängig von Filter/Sort der Kunden-Ansicht.

2025-12-01:

realistische API-Authentifizierung
    - bcrypt: für Passwort-Hashing (salt 12)
    - crypto (zufällige Werte erzeugen) (48 bytes)
    - 2 neue Tabellen in der Datenbank (sessions und users, siehe oben ↑)
    - login, logout, register

2025-12-?:

payment Methods (/checkout):
    - man kann zwischen 4 Zahlungsmethoden
      wählen (diese werden in der Datenbank gespeichert)

URL search params(/products):
    - frontend: http://localhost:5173/products?name=cho
    - backend: http://localhost:3000/products?name=cho
    - decode/encodeURI:
        - backend: http://localhost:3000/products?name=ch%o%
        - frontend: http://localhost:5173/products?name=cho%



