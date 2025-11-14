package com.krg.library.book.presentation.dto;

import lombok.Builder;
import lombok.Data;
import jakarta.validation.constraints.*;
import java.util.List;

public class BookDTO {

    @Data
    @Builder
    public static class GetOutput {
        private Long id;
        private Long isbn;
        private String name;
        private String author;
        private Integer pages;
        private String publisher;
        private Integer publicationYear;  // ✅ Changé Number → Integer
        private String genre;  // ✅ Changé Genre → genre
        private String description;
    }

    @Data
    @Builder
    public static class GetAllOutput {
        private List<GetOutput> books;
        private Integer totalBooks;
    }

    @Data
    @Builder
    public static class PostInput {
        @NotNull(message = "ISBN is required")
        private Long isbn;  // ✅ Changé Number → Long

        @NotBlank(message = "Name is required")
        private String name;  // ✅ Changé Long → String

        @NotBlank(message = "Author is required")
        private String author;

        @NotNull(message = "Pages is required")
        @Min(value = 1, message = "Pages must be at least 1")
        private Integer pages;

        @NotBlank(message = "Publisher is required")
        private String publisher;

        @NotNull(message = "Publication year is required")
        private Integer publicationYear;  // ✅ Changé Number → Integer

        @NotBlank(message = "Genre is required")
        private String genre;

        @NotBlank(message = "Description is required")
        private String description;
    }

    @Data
    @Builder
    public static class PostOutput {
        private Long id;
        private Long isbn;
        private String name;
        private String author;
        private Integer pages;
        private String publisher;
        private Integer publicationYear;  // ✅ Changé Number → Integer
        private String genre;  // ✅ Changé Genre → genre
        private String description;
    }

    @Data
    @Builder
    public static class PutInput {
        @NotNull(message = "ISBN is required")
        private Long isbn;  // ✅ Changé Number → Long

        @NotBlank(message = "Name is required")
        private String name;

        @NotBlank(message = "Author is required")
        private String author;

        @NotNull(message = "Pages is required")
        @Min(value = 1, message = "Pages must be at least 1")
        private Integer pages;

        @NotBlank(message = "Publisher is required")
        private String publisher;

        @NotNull(message = "Publication year is required")
        private Integer publicationYear;  // ✅ Changé Number → Integer

        @NotBlank(message = "Genre is required")
        private String genre;

        @NotBlank(message = "Description is required")
        private String description;
    }

    @Data
    @Builder
    public static class PutOutput {
        private Long id;
        private Long isbn;
        private String name;
        private String author;
        private Integer pages;
        private String publisher;
        private Integer publicationYear;  // ✅ Changé Number → Integer
        private String genre;  // ✅ Changé Genre → genre
        private String description;
    }

    @Data
    @Builder
    public static class DeleteOutput {
        private String message;
    }
}
