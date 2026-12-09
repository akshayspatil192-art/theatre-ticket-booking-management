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


## Project Structure

```text
theatre-ticket-booking/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── theatre/
│       │           ├── controller/
│       │           │   └── TheatreController.java
│       │           │
│       │           ├── dto/
│       │           │   └── TheatreBookingDTO.java
│       │           │
│       │           ├── entity/
│       │           │   └── TheatreBooking.java
│       │           │
│       │           ├── exception/
│       │           ├── repository/
│       │           ├── service/
│       │           │
│       │           └── TheatreApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/
│           │   │   └── style.css
│           │   │
│           │   ├── js/
│           │   │   └── app.js
│           │   │
│           │   └── index.html
│           │
│           └── application.properties
│
├── pom.xml
└── README.md
```

### Package Description

- **controller:** Handles HTTP requests and API endpoints.
- **dto:** Transfers booking data between application layers.
- **entity:** Represents theatre booking data in the database.
- **exception:** Handles application exceptions.
- **repository:** Performs database operations.
- **service:** Contains the business logic.
- **static:** Contains frontend HTML, CSS and JavaScript files.
- **application.properties:** Contains application and database configuration.
- **pom.xml:** Manages Maven dependencies and project build configuration.  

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

Home page
<img width="1882" height="887" alt="Home page" src="https://github.com/user-attachments/assets/c8d42d58-48b2-4026-8b44-982997df031a" />
Booking records
<img width="1816" height="690" alt="Booking records" src="https://github.com/user-attachments/assets/c20381d6-d846-4a16-8c62-408964d095e7" />
Booking reports
<img width="1712" height="741" alt="Booking reports" src="https://github.com/user-attachments/assets/8ec3d130-f5ea-46c9-8a1f-b133289d5192" />
Cancel booking
<img width="1872" height="887" alt="Cancel booking" src="https://github.com/user-attachments/assets/7e4f911c-01a9-4426-94ad-83ee4a9a7550" />

## Author

**Name:** Akshay Sanganagouda Patil

**USN:** 4al24cs021

**Department:** Computer Science and Engineering

**College:** Alva's Institute of Engineering and Technology, Moodbidri.



