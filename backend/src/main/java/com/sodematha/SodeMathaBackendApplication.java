package com.sodematha;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * Main application class for Sode Matha Backend
 * 
 * Hybrid architecture:
 * - Firebase: User authentication, room/seva bookings (real-time)
 * - PostgreSQL: Artifacts, panchanga, stotras content (structured data)
 * - Google Cloud Storage: Media files (images, audio, video)
 */
@SpringBootApplication
@EnableScheduling
public class SodeMathaBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(SodeMathaBackendApplication.class, args);
    }
}
