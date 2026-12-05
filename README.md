
Theatre Ticket Booking Management System

A web-based Theatre Ticket Booking Management System developed using Java, Spring Boot, MySQL, HTML5, CSS3, JavaScript and Bootstrap 5.

The Theatre Ticket Booking Management System allows users to manage theatre ticket bookings, maintain customer details, calculate ticket amounts and generate booking reports.

 1. Key Features

- Add new theatre bookings.
- View all theatre bookings.
- Search and view bookings by Booking ID.
- Update existing booking details.
- Cancel theatre bookings.
- Enter customer name and movie name.
- Select movie show date and show time.
- Enter the number of seats booked.
- Automatically calculate the total ticket amount.
- Display total number of bookings.
- Display total seats booked.
- Display total booking revenue.
- Filter bookings by show date.
- Filter bookings by movie name.
- Filter bookings by customer name.
- Custom Bootstrap confirmation popup before cancelling a booking.
- Display success and error messages.
- Responsive user interface.

2. Technologies Used

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| UI Framework | Bootstrap 5 |
| Backend | Java 21, Spring Boot 4.1.1 |
| REST API | Spring Web |
| ORM | Spring Data JPA / Hibernate |
| Database | MySQL 8.0 |
| Build Tool | Maven |
| IDE | Eclipse IDE / Spring Tools |
| Version Control | Git and GitHub |

## 3. Project Architecture

The application follows a layered architecture:

- **Presentation Layer:** Displays the application interface using HTML, CSS, Bootstrap and JavaScript.
- **Controller Layer:** Handles incoming REST API requests.
- **Service Layer:** Processes booking operations and business logic.
- **Repository Layer:** Communicates with the MySQL database using Spring Data JPA.
- **Entity Layer:** Represents theatre booking information.
- **DTO Layer:** Transfers booking information between frontend and backend.
- **Database Layer:** MySQL stores theatre booking records.

### Project Structure

```text
theatre-ticket-booking/
|
|-- src/main/java/com/theatre/
|   |
|   |-- controller/
|   |   |-- TheatreController.java
|   |
|   |-- dto/
|   |   |-- TheatreBookingDTO.java
|   |
|   |-- entity/
|   |   |-- TheatreBooking.java
|   |
|   |-- exception/
|   |   |-- GlobalExceptionHandler.java
|   |   |-- ResourceNotFoundException.java
|   |
|   |-- repository/
|   |   |-- TheatreRepository.java
|   |
|   |-- service/
|       |-- TheatreService.java
|       |-- TheatreServiceImpl.java
|
|-- src/main/resources/
|   |
|   |-- static/
|   |   |-- index.html
|   |   |-- css/
|   |   |   |-- style.css
|   |   |-- js/
|   |       |-- app.js
|   |
|   |-- application.properties
|
|-- pom.xml
|-- README.md
```

## 4. Booking Details

The system manages the following information:

- Booking ID
- Customer Name
- Movie Name
- Show Date
- Show Time
- Seats Booked
- Price Per Seat
- Total Amount

### Booking Amount Calculation

Total Amount = Seats Booked × Price Per Seat

Example:

- Seats Booked: 2
- Price Per Seat: ₹250
- Total Amount: ₹500

## 5. Validation Rules

- Customer name is required.
- Movie name is required.
- Show date is required.
- Show time is required.
- Seats booked must be at least 1.
- Ticket price must be greater than 0.
- Total ticket amount is calculated automatically.
- Existing bookings can be updated.
- A booking is cancelled only after user confirmation through the Bootstrap popup.

The frontend performs input validation, and backend validation should also be enforced through the DTO and Service layers.

## 6. Database Setup

### Prerequisites

- JDK 21 or later
- MySQL 8.0 or later
- Eclipse IDE or Spring Tools
- Maven
- Git

### Create the Database

Start MySQL and execute:

```sql
CREATE DATABASE theatre_db;
```

Select the database:

```sql
USE theatre_db;
```

### Configure Database Connection

Configure your `src/main/resources/application.properties` file:

```properties
spring.application.name=theatre-ticket-booking

spring.datasource.url=jdbc:mysql://localhost:3306/theatre_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC

spring.datasource.username=${DB_USERNAME:theatre_app}
spring.datasource.password=${DB_PASSWORD}

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=${PORT:8080}
```

Set the database username and password using environment variables.

Security: Never upload actual database passwords or other sensitive credentials to GitHub.

Hibernate JPA can create or update the required entity tables when the application starts.

## 7. How to Run the Project Locally

1. Install JDK 21 and MySQL.
2. Clone this GitHub repository:

```bash
git clone https://github.com/akshayspatil192-art/theatre-ticket-booking-management.git
```

3. Open Eclipse IDE.
4. Select File → Import → Maven → Existing Maven Projects.
5. Select the project folder and click Finish.
6. Create the MySQL database named `theatre_db`.
7. Configure the database username and password.
8. Make sure MySQL is running.
9. Locate `TheatreApplication.java`.
10. Right-click and select Run As → Spring Boot App.
11. Open your browser and visit:

```text
http://localhost:8080
```

## 8. REST API Endpoints

The application provides the following backend operations:

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/v1/theatre-bookings | Get all bookings |
| GET | /api/v1/theatre-bookings/{id} | Get booking by ID |
| POST | /api/v1/theatre-bookings | Create a new booking |
| PUT | /api/v1/theatre-bookings/{id} | Update a booking |
| DELETE | /api/v1/theatre-bookings/{id} | Cancel a booking |
| GET | /api/v1/theatre-bookings/reports/date?showDate=YYYY-MM-DD | Filter bookings by show date |
| GET | /api/v1/theatre-bookings/reports/movie?movieName=VALUE | Filter bookings by movie |
| GET | /api/v1/theatre-bookings/reports/customer?customerName=VALUE | Filter bookings by customer |

## 9. Live Demo

Deployed Website: Not deployed yet.

GitHub Repository:

https://github.com/akshayspatil192-art/theatre-ticket-booking-management

## 10. Screenshots

### Home Page

![Theatre Booking Dashboard](screenshots/dashboard.webp)

### Additional Screenshots

Add screenshots of the following application pages to the `screenshots/` folder:

1. Home Page / Dashboard
2. Add New Booking Form
3. All Theatre Booking Records
4. Update Booking
5. Booking Cancellation Confirmation Popup
6. Booking Reports
7. Report Results

## 11. Project Resources

- **Frontend Files:** HTML5, CSS3, JavaScript and Bootstrap 5.
- **Backend Files:** Java and Spring Boot.
- **Database Configuration:** `src/main/resources/application.properties`
- **Maven Configuration:** `pom.xml`
- **REST API Controller:** `TheatreController.java`
- **Service Layer:** `TheatreService.java` and `TheatreServiceImpl.java`
- **Repository Layer:** `TheatreRepository.java`
- **Entity:** `TheatreBooking.java`
- **Screenshots:** `screenshots/`

## 12. Author Details

**Name:** Akshay Sanganagouda Patil

**USN / Roll Number:** YOUR_USN

**Department:** Computer Science and Engineering

**College:** Alva's Institute of Engineering and Technology, Moodbidri


