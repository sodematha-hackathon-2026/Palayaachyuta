/**
 * Gallery Service
 * API service for photo albums and gallery
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';
import type { ApiResponse, PageResponse, GalleryAlbumDTO, GalleryPhotoDTO } from './types';

export const galleryService = {
  /**
   * Get all albums
   */
  getAlbums: async (page = 0, size = 20): Promise<PageResponse<GalleryAlbumDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<GalleryAlbumDTO>>>(
      `${ENDPOINTS.gallery.albums}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get album details
   */
  getAlbum: async (id: number): Promise<GalleryAlbumDTO> => {
    const response = await apiClient.get<ApiResponse<GalleryAlbumDTO>>(
      ENDPOINTS.gallery.albumDetail(id),
      false
    );
    return response.data;
  },

  /**
   * Get photos in an album
   */
  getPhotos: async (
    albumId: number,
    page = 0,
    size = 20
  ): Promise<PageResponse<GalleryPhotoDTO>> => {
    const response = await apiClient.get<ApiResponse<PageResponse<GalleryPhotoDTO>>>(
      `${ENDPOINTS.gallery.photos(albumId)}?page=${page}&size=${size}`,
      false
    );
    return response.data;
  },

  /**
   * Get all photos across albums (latest photos)
   */
  getLatestPhotos: async (limit = 20): Promise<GalleryPhotoDTO[]> => {
    const response = await apiClient.get<ApiResponse<GalleryPhotoDTO[]>>(
      `${ENDPOINTS.gallery.albums}/latest?limit=${limit}`,
      false
    );
    return response.data;
  },
};

export default galleryService;
