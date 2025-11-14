package com.krg.library.book.persistence.repository;

import com.krg.library.book.persistence.entity.BookEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookRepository extends JpaRepository<BookEntity, Long> {
    // ✅ Changé : ISBN → Isbn, Number → Long
    BookEntity findByIsbn(Long isbn);
    BookEntity findByIsbnAndIdNot(Long isbn, Long id);
}
