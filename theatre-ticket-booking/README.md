# Theatre Ticket Booking Management System

This is the complete Maven project. The ZIP is arranged so that `pom.xml` is directly
inside the extracted folder (there is no extra nested project folder).

## Technology
- Java 21
- Spring Boot 4.1.1
- Spring MVC REST API
- Spring Data JPA / Hibernate
- MySQL
- HTML5, Bootstrap 5 and Vanilla JavaScript `fetch()`

## Before running
1. Install/start MySQL Server.
2. Run `CREATE DATABASE theatre_db;` in MySQL Workbench.
3. Open `src/main/resources/application.properties`.
4. Replace `YOUR_MYSQL_PASSWORD` with your MySQL password.

## Import into Eclipse
1. Extract this ZIP.
2. Eclipse → File → Import → Maven → Existing Maven Projects.
3. Select the extracted folder (the folder containing `pom.xml`).
4. Ensure `pom.xml` is checked, then click Finish.
5. Right-click project → Maven → Update Project. Ensure Maven Offline is disabled.
6. Run `src/main/java/com/theatre/TheatreApplication.java` as Java Application / Spring Boot App.
7. Open `http://localhost:8080/`.

## MySQL configuration
The database is `theatre_db`; Hibernate creates/updates `theatre_bookings` automatically.
Set your own MySQL password in `application.properties`.

## REST endpoints
Base URL: `/api/v1/theatre-bookings`

| Operation | Method | Endpoint |
|---|---|---|
| Create booking | POST | `/api/v1/theatre-bookings` |
| List bookings | GET | `/api/v1/theatre-bookings` |
| Find by ID | GET | `/api/v1/theatre-bookings/{id}` |
| Update booking | PUT | `/api/v1/theatre-bookings/{id}` |
| Cancel booking | DELETE | `/api/v1/theatre-bookings/{id}` |
| Report by date | GET | `/api/v1/theatre-bookings/reports/date?showDate=2026-11-19` |
| Report by movie | GET | `/api/v1/theatre-bookings/reports/movie?movieName=Kantara` |
| Report by customer | GET | `/api/v1/theatre-bookings/reports/customer?customerName=Akshay` |

Example create JSON:
```json
{
  "customerName": "Akshay Patil",
  "movieName": "Kantara",
  "showDate": "2026-11-19",
  "showTime": "18:30",
  "seatsBooked": 2,
  "unitPrice": 150.00
}
```

The service calculates `totalAmount = seatsBooked * unitPrice`.
The supplied college specification requires this calculation but does not list
`UnitPrice` as a table column. This project includes `unit_price DECIMAL(10,2)`
so the calculation is possible. Confirm with your faculty if they require a different
source for unit price.

## Layers
- Layer 1: `TheatreController` (REST API) and static frontend
- Layer 2: `TheatreService` / `TheatreServiceImpl` (validation/business calculation)
- Layer 3: `TheatreRepository` (`JpaRepository`)
- Layer 4: `TheatreBooking` entity and MySQL table

Validation errors return 400; missing booking IDs return 404; successful create
returns 201; reads and updates return 200; delete returns 204.
