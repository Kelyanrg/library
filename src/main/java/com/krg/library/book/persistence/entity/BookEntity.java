package com.krg.library.book.persistence.entity;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "books")
public class BookEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long isbn;
    private String name;
    private String author;
    private Integer pages;
    private String publisher;
    private Integer publicationYear;
    private String genre;
    private String description;
}
