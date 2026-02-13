package com.sodematha.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * App section toggles - enable/disable features in mobile app
 */
@Entity
@Table(name = "app_sections", indexes = {
    @Index(name = "idx_section_name", columnList = "section_name", unique = true)
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AppSection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "section_name", nullable = false, unique = true, length = 50)
    private String sectionName; // gallery, artifacts, panchanga, stotras, sevas, room_booking, etc.

    @Column(name = "is_enabled", nullable = false)
    private Boolean isEnabled = true;

    @Column(length = 200)
    private String description;

    @Column(name = "updated_by", length = 128)
    private String updatedBy;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
