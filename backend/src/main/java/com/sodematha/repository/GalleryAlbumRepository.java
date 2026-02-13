package com.sodematha.repository;

import com.sodematha.entity.GalleryAlbum;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GalleryAlbumRepository extends JpaRepository<GalleryAlbum, Long> {
    
    Page<GalleryAlbum> findByIsActiveTrueOrderByDisplayOrderAscCreatedAtDesc(Pageable pageable);
    
    Page<GalleryAlbum> findByIsActiveTrueOrderByDisplayOrderAsc(Pageable pageable);
    
    List<GalleryAlbum> findByIsActiveTrueOrderByDisplayOrderAsc();
}
