package com.krg.library.book.presentation.controller;

import com.krg.library.book.presentation.dto.BookDTO;
import com.krg.library.book.persistence.entity.BookEntity;
import com.krg.library.book.service.implementation.BookService;
import jakarta.validation.Valid;
import lombok.Builder;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@Builder
@Slf4j
@RequestMapping("/book")
@RestController
public class BookRestController {

    private final BookService bookService;

    public BookRestController(BookService bookService) {
        this.bookService = bookService;
    }

    //GET ALL BOOKS
    @GetMapping
    @ResponseStatus(HttpStatus.OK)
    public BookDTO.GetAllOutput getAllBooks() {
        log.info("Received request to get all books");

        List<BookEntity> books = bookService.getAllBooks();

        List<BookDTO.GetOutput> bookOutput = new ArrayList<>();
        for (BookEntity book : books) {
            bookOutput.add(BookDTO.GetOutput.builder()
                    .id(book.getId())
                    .isbn(book.getIsbn())
                    .name(book.getName())
                    .author(book.getAuthor())
                    .pages(book.getPages())
                    .publisher(book.getPublisher())
                    .publicationYear(book.getPublicationYear())
                    .genre(book.getGenre())  // ✅ Changé Genre → genre
                    .description(book.getDescription())
                    .build());
        }

        return BookDTO.GetAllOutput.builder()
                .books(bookOutput)
                .totalBooks(books.size())
                .build();
    }

    //GET BOOK BY ID
    @GetMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public BookDTO.GetOutput getBookByID(@PathVariable Long id) throws Exception {
        log.info("Received request to get book with id: {}", id);

        BookEntity book = bookService.getBookById(id);

        return BookDTO.GetOutput.builder()
                .id(book.getId())
                .isbn(book.getIsbn())
                .name(book.getName())
                .author(book.getAuthor())
                .pages(book.getPages())
                .publisher(book.getPublisher())
                .publicationYear(book.getPublicationYear())
                .genre(book.getGenre())  // ✅ Changé Genre → genre
                .description(book.getDescription())
                .build();
    }

    //CREATE BOOK (POST)
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookDTO.PostOutput postBookById(@Valid @RequestBody BookDTO.PostInput input) throws Exception {
        log.info("Received request to create book: ISBN={}, name={}, author={}",
                input.getIsbn(), input.getName(), input.getAuthor());

        BookEntity newBook = bookService.createBook(
                input.getIsbn(),
                input.getName(),
                input.getAuthor(),
                input.getPages(),
                input.getPublisher(),
                input.getPublicationYear(),
                input.getGenre(),
                input.getDescription()
        );

        return BookDTO.PostOutput.builder()
                .id(newBook.getId())
                .isbn(newBook.getIsbn())
                .name(newBook.getName())
                .author(newBook.getAuthor())
                .pages(newBook.getPages())
                .publisher(newBook.getPublisher())
                .publicationYear(newBook.getPublicationYear())
                .genre(newBook.getGenre())
                .description(newBook.getDescription())
                .build();
    }

    //UPDATE BOOK (PUT)
    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public BookDTO.PutOutput put(@PathVariable Long id, @Valid @RequestBody BookDTO.PutInput input) throws Exception {
        log.info("Received request to update book with id: {}, ISBN={}, name={}",
                id, input.getIsbn(), input.getName());

        BookEntity updatedBook = bookService.updateBook(
                id,
                input.getIsbn(),
                input.getName(),
                input.getAuthor(),
                input.getPages(),
                input.getPublisher(),
                input.getPublicationYear(),
                input.getGenre(),
                input.getDescription()
        );

        return BookDTO.PutOutput.builder()
                .id(updatedBook.getId())
                .isbn(updatedBook.getIsbn())
                .name(updatedBook.getName())
                .author(updatedBook.getAuthor())
                .pages(updatedBook.getPages())
                .publisher(updatedBook.getPublisher())
                .publicationYear(updatedBook.getPublicationYear())
                .genre(updatedBook.getGenre())  // ✅ Changé Genre → genre
                .description(updatedBook.getDescription())
                .build();
    }

    //DELETE BOOK
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public BookDTO.DeleteOutput delete(@PathVariable Long id) throws Exception {
        log.info("Received request to delete book with id: {}", id);

        bookService.deleteBook(id);

        return BookDTO.DeleteOutput.builder()
                .message("Book with id " + id + " has been deleted successfully.")
                .build();
    }
}
