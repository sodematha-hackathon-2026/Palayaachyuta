package com.sodematha.repository;

import com.sodematha.entity.GalleryPhoto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GalleryPhotoRepository extends JpaRepository<GalleryPhoto, Long> {
    
    Page<GalleryPhoto> findByAlbumIdAndIsActiveTrueOrderByDisplayOrderAsc(Long albumId, Pageable pageable);
    
    List<GalleryPhoto> findByAlbumIdAndIsActiveTrueOrderByDisplayOrderAsc(Long albumId);
    
    @Query("SELECT p FROM GalleryPhoto p WHERE p.isActive = true ORDER BY p.createdAt DESC")
    List<GalleryPhoto> findLatestPhotos(Pageable pageable);
    
    long countByAlbumIdAndIsActiveTrue(Long albumId);
    
    @Modifying
    @Query("DELETE FROM GalleryPhoto p WHERE p.album.id = :albumId")
    void deleteByAlbumId(@Param("albumId") Long albumId);
}
