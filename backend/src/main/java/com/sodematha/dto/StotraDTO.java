package com.sodematha.dto;

import com.sodematha.entity.Stotra;
import com.sodematha.entity.StotraVerse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

/**
 * DTO for Stotra API responses - matches mobile app structure
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StotraDTO {

    private String id; // stotraId for mobile compatibility
    private String title;
    private String titleKannada;
    private String titleSanskrit;
    private String author;
    private String category;
    private String subcategory;
    private String duration;
    private String audioUrl;
    private String source;
    private String audioSource;
    private Boolean isDownloaded;
    private Boolean featured;
    private String description;
    private String benefits;
    private List<VerseDTO> verses;
    private Long playCount;
    private Long downloadCount;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class VerseDTO {
        private Integer number;
        private String kannada;
        private String english;
        private String sanskrit;
        private Double startTime;
        private Double endTime;

        public static VerseDTO fromEntity(StotraVerse verse) {
            return VerseDTO.builder()
                    .number(verse.getVerseNumber())
                    .kannada(verse.getKannadaText())
                    .english(verse.getEnglishText())
                    .sanskrit(verse.getSanskritText())
                    .startTime(verse.getStartTimeSeconds())
                    .endTime(verse.getEndTimeSeconds())
                    .build();
        }
    }

    public static StotraDTO fromEntity(Stotra stotra) {
        return StotraDTO.builder()
                .id(stotra.getStotraId())
                .title(stotra.getTitle())
                .titleKannada(stotra.getTitleKannada())
                .titleSanskrit(stotra.getTitleSanskrit())
                .author(stotra.getAuthor())
                .category(stotra.getCategory())
                .subcategory(stotra.getSubcategory())
                .duration(stotra.getDuration())
                .audioUrl(stotra.getAudioUrl())
                .source(stotra.getSource())
                .audioSource(stotra.getAudioSource())
                .isDownloaded(stotra.getSource() != null && stotra.getSource().equals("local"))
                .featured(stotra.getFeatured())
                .description(stotra.getDescription())
                .benefits(stotra.getBenefits())
                .verses(stotra.getVerses() != null 
                    ? stotra.getVerses().stream()
                        .map(VerseDTO::fromEntity)
                        .collect(Collectors.toList())
                    : List.of())
                .playCount(stotra.getPlayCount())
                .downloadCount(stotra.getDownloadCount())
                .updatedAt(stotra.getUpdatedAt())
                .build();
    }
}
