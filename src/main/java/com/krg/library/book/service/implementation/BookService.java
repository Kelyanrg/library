package com.krg.library.book.service.implementation;

import com.krg.library.book.persistence.entity.exception.BookCreationException;
import com.krg.library.book.persistence.entity.exception.BookNotFoundException;
import com.krg.library.book.persistence.entity.exception.BookUpdateException;
import com.krg.library.book.persistence.repository.BookRepository;
import com.krg.library.book.persistence.entity.BookEntity;
import io.micrometer.common.util.StringUtils;
import lombok.Getter;
import lombok.Setter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Getter
@Setter
@Slf4j
@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    // GET ALL BOOKS
    public List<BookEntity> getAllBooks() {
        log.info("Fetching all books");
        List<BookEntity> books = bookRepository.findAll();
        log.info("Found {} books", books.size());
        return books;
    }

    // GET BOOK BY ID
    public BookEntity getBookById(Long bookId) throws Exception {
        log.info("Fetching book with ID: {}", bookId);

        BookEntity existingBook = bookRepository.findById(bookId).orElse(null);

        if (existingBook == null) {
            log.error("Book with ID {} not found", bookId);
            throw new BookNotFoundException("Book not found!");
        }

        log.info("Book found: {}", existingBook.getName());
        return existingBook;
    }

    // CREATE BOOK
    public BookEntity createBook(Long bookISBN, String bookName, String bookAuthor, Integer bookPages,
                                 String bookPublisher, Integer bookPublicationYear, String bookGenre,
                                 String bookDescription) throws Exception {

        log.info("Creating new book with ISBN: {}", bookISBN);

        // Validations
        if (bookISBN == null) {
            throw new BookCreationException("Book ISBN is empty");
        }
        if (bookName == null || StringUtils.isBlank(bookName)) {
            throw new BookCreationException("Book name is empty");
        }
        if (bookAuthor == null || StringUtils.isBlank(bookAuthor)) {
            throw new BookCreationException("Book author is empty");
        }
        if (bookPages == null || bookPages <= 0) {
            throw new BookCreationException("Book pages is empty or invalid");
        }
        if (bookPublisher == null || StringUtils.isBlank(bookPublisher)) {
            throw new BookCreationException("Book publisher is empty");
        }
        if (bookPublicationYear == null) {
            throw new BookCreationException("Book publication year is empty");
        }
        if (bookGenre == null || StringUtils.isBlank(bookGenre)) {
            throw new BookCreationException("Book genre is empty");
        }
        if (bookDescription == null || StringUtils.isBlank(bookDescription)) {
            throw new BookCreationException("Book description is empty");
        }

        // ✅ Changé findByISBN → findByIsbn
        BookEntity existingBook = bookRepository.findByIsbn(bookISBN);

        if (existingBook != null) {
            log.error("Book with ISBN {} already exists", bookISBN);
            throw new BookCreationException("Book with this ISBN already exists!");
        }

        // Créer le nouveau livre
        BookEntity newBook = BookEntity.builder()
                .isbn(bookISBN)
                .name(bookName)
                .author(bookAuthor)
                .pages(bookPages)
                .publisher(bookPublisher)
                .publicationYear(bookPublicationYear)
                .genre(bookGenre)
                .description(bookDescription)
                .build();

        bookRepository.save(newBook);
        log.info("Book created successfully: {}", newBook.getName());
        return newBook;
    }

    // UPDATE BOOK
    public BookEntity updateBook(Long bookId, Long bookISBN, String bookName, String bookAuthor,
                                 Integer bookPages, String bookPublisher, Integer bookPublicationYear,
                                 String bookGenre, String bookDescription) throws Exception {

        log.info("Updating book with ID: {}", bookId);

        // Validations
        if (bookISBN == null) {
            throw new BookUpdateException("Book ISBN is empty");
        }
        if (bookName == null || StringUtils.isBlank(bookName)) {
            throw new BookUpdateException("Book name is empty");
        }
        if (bookAuthor == null || StringUtils.isBlank(bookAuthor)) {
            throw new BookUpdateException("Book author is empty");
        }
        if (bookPages == null || bookPages <= 0) {
            throw new BookUpdateException("Book pages is empty or invalid");
        }
        if (bookPublisher == null || StringUtils.isBlank(bookPublisher)) {
            throw new BookUpdateException("Book publisher is empty");
        }
        if (bookPublicationYear == null) {
            throw new BookUpdateException("Book publication year is empty");
        }
        if (bookGenre == null || StringUtils.isBlank(bookGenre)) {
            throw new BookUpdateException("Book genre is empty");
        }
        if (bookDescription == null || StringUtils.isBlank(bookDescription)) {
            throw new BookUpdateException("Book description is empty");
        }

        // Vérifier si le livre existe
        BookEntity existingBook = bookRepository.findById(bookId).orElse(null);

        if (existingBook == null) {
            log.error("Book with ID {} not found", bookId);
            throw new BookNotFoundException("Book not found!");
        }

        // ✅ Changé findByISBNAndIdNot → findByIsbnAndIdNot
        BookEntity duplicateBook = bookRepository.findByIsbnAndIdNot(bookISBN, bookId);

        if (duplicateBook != null) {
            log.error("Another book with ISBN {} already exists", bookISBN);
            throw new BookUpdateException("Another book with this ISBN already exists!");
        }

        // Mettre à jour le livre
        existingBook.setIsbn(bookISBN);
        existingBook.setName(bookName);
        existingBook.setAuthor(bookAuthor);
        existingBook.setPages(bookPages);
        existingBook.setPublisher(bookPublisher);
        existingBook.setPublicationYear(bookPublicationYear);  // ✅ Plus besoin de cast
        existingBook.setGenre(bookGenre);
        existingBook.setDescription(bookDescription);

        bookRepository.save(existingBook);
        log.info("Book updated successfully: {}", existingBook.getName());
        return existingBook;
    }

    // DELETE BOOK
    public void deleteBook(Long bookId) throws Exception {
        log.info("Deleting book with ID: {}", bookId);

        BookEntity existingBook = bookRepository.findById(bookId).orElse(null);

        if (existingBook == null) {
            log.error("Book with ID {} not found", bookId);
            throw new BookNotFoundException("Book not found!");
        }

        bookRepository.deleteById(bookId);
        log.info("Book with ID {} deleted successfully", bookId);
    }
}
