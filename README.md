# Theatre Ticket Booking Management System

A web-based Theatre Ticket Booking Management System developed using Java, Spring Boot, MySQL, HTML5, CSS3, JavaScript and Bootstrap 5.

The Theatre Ticket Booking Management System allows users to add, view, update and cancel theatre bookings, manage customer information, calculate ticket amounts and generate booking reports.

## Features

- Add new theatre bookings.
- View all bookings.
- Update existing bookings.
- Cancel bookings.
- Search booking details by ID.
- Manage customer and movie details.
- Select show date and show time.
- Enter the number of seats booked.
- Automatically calculate total ticket amount.
- Display total bookings, seats and revenue.
- Filter bookings by show date.
- Filter bookings by movie name.
- Filter bookings by customer name.
- Display booking records and reports.
- Custom Bootstrap confirmation popup before cancelling bookings.
- Responsive user interface.

## Technologies Used

- Java 21
- Spring Boot 4.1.1
- Spring Web
- Spring Data JPA
- Hibernate
- MySQL 8.0
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Maven
- Eclipse IDE
- Git and GitHub

## Booking Details

The system manages the following information:

- Booking ID
- Customer Name
- Movie Name
- Show Date
- Show Time
- Seats Booked
- Price Per Seat
- Total Amount

## Validation Rules

- Customer name is required.
- Movie name is required.
- Show date and show time are required.
- Seats booked must be at least 1.
- Ticket price must be greater than 0.
- Total amount is calculated automatically.
- Users must confirm before cancelling a booking.

## Database Setup

1. Install MySQL.
2. Create a database named `theatre_db`.

```sql
CREATE DATABASE theatre_db;
```

3. Configure your MySQL connection in `application.properties`.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/theatre_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC

spring.datasource.username=${DB_USERNAME:theatre_app}
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
server.port=${PORT:8080}
```

4. Set the database password using the `DB_PASSWORD` environment variable.

Security: Do not upload actual database passwords or other sensitive credentials to GitHub.

## How to Run

1. Install JDK 21 and MySQL.
2. Clone this repository.

```bash
git clone https://github.com/akshayspatil192-art/theatre-ticket-booking-management.git
```

3. Open the project in Eclipse IDE.
4. Select File → Import → Maven → Existing Maven Projects.
5. Select the project folder and click Finish.
6. Create the MySQL database named `theatre_db`.
7. Configure the database connection.
8. Set the `DB_PASSWORD` environment variable.
9. Locate `TheatreApplication.java`.
10. Right-click and select Run As → Spring Boot App.
11. Open your browser and visit:

```text
http://localhost:8080
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/theatre-bookings` | Get all bookings |
| GET | `/api/v1/theatre-bookings/{id}` | Get booking by ID |
| POST | `/api/v1/theatre-bookings` | Create a new booking |
| PUT | `/api/v1/theatre-bookings/{id}` | Update a booking |
| DELETE | `/api/v1/theatre-bookings/{id}` | Cancel a booking |
| GET | `/api/v1/theatre-bookings/reports/date?showDate=YYYY-MM-DD` | Filter bookings by date |
| GET | `/api/v1/theatre-bookings/reports/movie?movieName=VALUE` | Filter bookings by movie |
| GET | `/api/v1/theatre-bookings/reports/customer?customerName=VALUE` | Filter bookings by customer |

## Live Demo

Deployed Website:
https://theatre-ticket-booking-management-production.up.railway.app/

##Home page
<img width="1900" height="903" alt="home page" src="https://github.com/user-attachments/assets/031d76de-281f-4962-a565-5228c05ec191" />
##Booking records
<img width="1755" height="482" alt="Booking records" src="https://github.com/user-attachments/assets/a0fa7cd4-7224-48d3-936d-b1d98eae0ee8" />
##Booking reports
<img width="1712" height="660" alt="Booking reports" src="https://github.com/user-attachments/assets/f67d7651-c20c-4c0d-95a1-a016017b38f2" />
##Cancel booking
<img width="1880" height="897" alt="cancel booking" src="https://github.com/user-attachments/assets/0426f6a8-c70f-4f68-8e01-188b6cd42055" />
## Author

**Name:** Akshay Sanganagouda Patil

**USN:** 4al24cs021

**Department:** Computer Science and Engineering

**College:** Alva's Institute of Engineering and Technology, Moodbidri.



