package com.sodematha.repository;

import com.sodematha.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    
    List<Room> findByIsAvailableTrueOrderByDisplayOrderAsc();
    
    List<Room> findByRoomTypeAndIsAvailableTrue(Room.RoomType roomType);
    
    List<Room> findByIsAvailableTrue();
}
