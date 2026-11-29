package com.theatre.service;

import com.theatre.dto.TheatreBookingDTO;
import com.theatre.entity.TheatreBooking;
import com.theatre.exception.ResourceNotFoundException;
import com.theatre.repository.TheatreRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class TheatreServiceImpl implements TheatreService {

    private final TheatreRepository repository;

    public TheatreServiceImpl(TheatreRepository repository) {
        this.repository = repository;
    }

    @Override
    public TheatreBookingDTO addBooking(TheatreBookingDTO dto) {
        TheatreBooking booking = toEntity(dto);
        calculateTotal(booking);
        return toDto(repository.save(booking));
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getAllBookings() {
        return repository.findAll().stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public TheatreBookingDTO getBookingById(Integer id) {
        return toDto(findBooking(id));
    }

    @Override
    public TheatreBookingDTO updateBooking(Integer id, TheatreBookingDTO dto) {
        TheatreBooking booking = findBooking(id);
        booking.setCustomerName(dto.getCustomerName().trim());
        booking.setMovieName(dto.getMovieName().trim());
        booking.setShowDate(dto.getShowDate());
        booking.setShowTime(dto.getShowTime());
        booking.setSeatsBooked(dto.getSeatsBooked());
        booking.setUnitPrice(dto.getUnitPrice());
        calculateTotal(booking);
        return toDto(repository.save(booking));
    }

    @Override
    public void cancelBooking(Integer id) {
        repository.delete(findBooking(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getBookingsByDate(LocalDate showDate) {
        return repository.findByShowDate(showDate).stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getBookingsByMovie(String movieName) {
        return repository.findByMovieNameIgnoreCase(movieName.trim()).stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<TheatreBookingDTO> getBookingsByCustomer(String customerName) {
        return repository.findByCustomerNameIgnoreCase(customerName.trim()).stream().map(this::toDto).toList();
    }

    private TheatreBooking findBooking(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with ID: " + id));
    }

    private void calculateTotal(TheatreBooking booking) {
        BigDecimal total = booking.getUnitPrice()
                .multiply(BigDecimal.valueOf(booking.getSeatsBooked()));
        booking.setTotalAmount(total);
    }

    private TheatreBooking toEntity(TheatreBookingDTO dto) {
        TheatreBooking booking = new TheatreBooking();
        booking.setCustomerName(dto.getCustomerName().trim());
        booking.setMovieName(dto.getMovieName().trim());
        booking.setShowDate(dto.getShowDate());
        booking.setShowTime(dto.getShowTime());
        booking.setSeatsBooked(dto.getSeatsBooked());
        booking.setUnitPrice(dto.getUnitPrice());
        return booking;
    }

    private TheatreBookingDTO toDto(TheatreBooking booking) {
        TheatreBookingDTO dto = new TheatreBookingDTO();
        dto.setBookingId(booking.getBookingId());
        dto.setCustomerName(booking.getCustomerName());
        dto.setMovieName(booking.getMovieName());
        dto.setShowDate(booking.getShowDate());
        dto.setShowTime(booking.getShowTime());
        dto.setSeatsBooked(booking.getSeatsBooked());
        dto.setUnitPrice(booking.getUnitPrice());
        dto.setTotalAmount(booking.getTotalAmount());
        return dto;
    }
}
