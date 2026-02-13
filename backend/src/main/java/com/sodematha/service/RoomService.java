package com.sodematha.service;

import com.sodematha.controller.RoomController.RoomAvailabilityResponse;
import com.sodematha.controller.admin.AdminRoomController.RoomRequest;
import com.sodematha.entity.Room;
import com.sodematha.entity.RoomBooking;
import com.sodematha.exception.ResourceNotFoundException;
import com.sodematha.repository.RoomBookingRepository;
import com.sodematha.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Service for Room operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class RoomService {

    private final RoomRepository roomRepository;
    private final RoomBookingRepository bookingRepository;

    // Public methods
    @Transactional(readOnly = true)
    public List<Room> getAvailableRooms() {
        return roomRepository.findByIsAvailableTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<Room> getAllRooms() {
        return roomRepository.findByIsAvailableTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found: " + id));
    }

    @Transactional(readOnly = true)
    public List<RoomAvailabilityResponse> checkAvailability(Long roomId, LocalDate checkIn, LocalDate checkOut) {
        Room room = getRoomById(roomId);
        List<RoomAvailabilityResponse> availabilityList = new ArrayList<>();
        
        // Check availability for each day in the range
        LocalDate currentDate = checkIn;
        while (!currentDate.isAfter(checkOut)) {
            int bookedCount = bookingRepository.countOverlappingBookings(roomId, currentDate, currentDate.plusDays(1));
            int availableRooms = room.getTotalRooms() - bookedCount;
            
            availabilityList.add(RoomAvailabilityResponse.builder()
                    .roomId(roomId)
                    .date(currentDate)
                    .isAvailable(availableRooms > 0)
                    .availableRooms(Math.max(0, availableRooms))
                    .build());
            
            currentDate = currentDate.plusDays(1);
        }
        
        return availabilityList;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> checkAvailabilityMap(Long roomId, LocalDate checkIn, LocalDate checkOut) {
        Room room = getRoomById(roomId);
        
        // Count overlapping bookings
        int bookedCount = bookingRepository.countOverlappingBookings(roomId, checkIn, checkOut);
        int availableRooms = room.getTotalRooms() - bookedCount;
        
        Map<String, Object> result = new HashMap<>();
        result.put("roomId", roomId);
        result.put("totalRooms", room.getTotalRooms());
        result.put("bookedRooms", bookedCount);
        result.put("availableRooms", Math.max(0, availableRooms));
        result.put("isAvailable", availableRooms > 0);
        result.put("checkInDate", checkIn);
        result.put("checkOutDate", checkOut);
        
        return result;
    }

    public RoomBooking createBooking(String userUid, Long roomId, LocalDate checkIn, LocalDate checkOut,
            String guestName, String guestPhone, String guestEmail, Integer guestCount, String specialRequests) {
        Room room = getRoomById(roomId);
        
        // Verify availability
        int bookedCount = bookingRepository.countOverlappingBookings(roomId, checkIn, checkOut);
        if (bookedCount >= room.getTotalRooms()) {
            throw new IllegalStateException("No rooms available for the selected dates");
        }
        
        // Calculate total amount
        long nights = checkOut.toEpochDay() - checkIn.toEpochDay();
        var totalAmount = room.getPricePerNight().multiply(java.math.BigDecimal.valueOf(nights));
        
        RoomBooking booking = new RoomBooking();
        booking.setRoom(room);
        booking.setUserUid(userUid);
        booking.setCheckInDate(checkIn);
        booking.setCheckOutDate(checkOut);
        booking.setUserName(guestName);
        booking.setUserPhone(guestPhone);
        booking.setUserEmail(guestEmail);
        booking.setNumberOfGuests(guestCount);
        booking.setSpecialRequests(specialRequests);
        booking.setTotalAmount(totalAmount);
        booking.setStatus(RoomBooking.BookingStatus.PENDING);
        
        // Generate booking ID
        String bookingId = "RB-" + System.currentTimeMillis();
        booking.setBookingId(bookingId);
        
        log.info("Creating room booking {} for user {}", bookingId, userUid);
        return bookingRepository.save(booking);
    }

    @Transactional(readOnly = true)
    public List<RoomBooking> getUserBookings(String userUid) {
        return bookingRepository.findByUserUidOrderByCheckInDateDesc(userUid);
    }

    // Admin methods
    @Transactional(readOnly = true)
    public Page<Room> getAllRoomsAdmin(Pageable pageable) {
        return roomRepository.findAll(pageable);
    }

    public Room createRoom(RoomRequest request) {
        Room room = new Room();
        mapRequestToEntity(request, room);
        
        log.info("Creating room: {}", request.getName());
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, RoomRequest request) {
        Room room = getRoomById(id);
        mapRequestToEntity(request, room);
        
        log.info("Updating room: {}", id);
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        Room room = getRoomById(id);
        roomRepository.delete(room);
        log.info("Deleted room: {}", id);
    }

    public Room toggleAvailable(Long id) {
        Room room = getRoomById(id);
        room.setIsAvailable(!room.getIsAvailable());
        return roomRepository.save(room);
    }

    public void updateDisplayOrder(Long id, Integer displayOrder) {
        Room room = getRoomById(id);
        room.setDisplayOrder(displayOrder);
        roomRepository.save(room);
    }

    private void mapRequestToEntity(RoomRequest request, Room room) {
        if (request.getRoomType() != null) room.setRoomType(request.getRoomType());
        if (request.getName() != null) room.setName(request.getName());
        if (request.getDescription() != null) room.setDescription(request.getDescription());
        if (request.getPricePerNight() != null) room.setPricePerNight(request.getPricePerNight());
        if (request.getCapacity() != null) room.setCapacity(request.getCapacity());
        if (request.getTotalRooms() != null) room.setTotalRooms(request.getTotalRooms());
        if (request.getAmenities() != null) room.setAmenities(request.getAmenities());
        if (request.getImageUrls() != null) room.setImageUrls(request.getImageUrls());
        if (request.getDisplayOrder() != null) room.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsAvailable() != null) room.setIsAvailable(request.getIsAvailable());
    }
}
