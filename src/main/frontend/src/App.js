import React, { useState, useEffect } from 'react';
import './App.css';
import bookService from './services/bookService';
import BookEdit from './components/book/edit/BookEdit';
import BookCreate from './components/book/create/BookCreate';
import BookDetails from './components/book/details/BookDetails';

function App() {
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchFilter, setSearchFilter] = useState('all');
    const [selectedBook, setSelectedBook] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const [booksPerPage] = useState(20);

    useEffect(() => {
        loadBooks();
    }, []);

    useEffect(() => {
        filterBooks();
        setCurrentPage(1);
    }, [searchTerm, searchFilter, books]);

    // ========================================
    // CHARGEMENT DES LIVRES
    // ========================================
    const loadBooks = async () => {
        try {
            console.log('🔄 Chargement des livres...');
            const data = await bookService.getAllBooks();
            console.log('📦 Données reçues:', data);

            let booksArray = [];

            if (Array.isArray(data)) {
                booksArray = data;
            } else if (data && Array.isArray(data.books)) {
                booksArray = data.books;
            } else if (data && typeof data === 'object') {
                // Si c'est un objet avec des clés numériques, convertir en tableau
                booksArray = Object.values(data);
            }

            console.log('✅ Livres validés:', booksArray);
            setBooks(booksArray);
            setFilteredBooks(booksArray);
        } catch (err) {
            console.error('❌ Erreur lors du chargement:', err);
            setBooks([]);
            setFilteredBooks([]);
            alert('Erreur lors du chargement des livres');
        }
    };

    // ========================================
    // FILTRAGE DES LIVRES
    // ========================================
    const filterBooks = () => {
        if (!Array.isArray(books)) {
            console.warn('⚠️ books n\'est pas un tableau:', books);
            setFilteredBooks([]);
            return;
        }

        if (!searchTerm.trim()) {
            setFilteredBooks(books);
            return;
        }

        const term = searchTerm.toLowerCase();
        const filtered = books.filter((book) => {
            if (!book) return false;

            switch (searchFilter) {
                case 'name':
                    return book.name?.toLowerCase().includes(term);
                case 'author':
                    return book.author?.toLowerCase().includes(term);
                case 'genre':
                    return book.genre?.toLowerCase().includes(term);
                case 'isbn':
                    return String(book.isbn)?.toLowerCase().includes(term);
                case 'publisher':
                    return book.publisher?.toLowerCase().includes(term);
                case 'all':
                default:
                    return (
                        book.name?.toLowerCase().includes(term) ||
                        book.author?.toLowerCase().includes(term) ||
                        book.genre?.toLowerCase().includes(term) ||
                        String(book.isbn)?.toLowerCase().includes(term) ||
                        book.publisher?.toLowerCase().includes(term)
                    );
            }
        });
        setFilteredBooks(filtered);
    };

    // ========================================
    // NAVIGATION
    // ========================================

    const handleBookClick = (book) => {
        setSelectedBook(book);
        setIsEditing(false);
    };

    const handleBackToLibrary = () => {
        setSelectedBook(null);
        setIsEditing(false);
        setIsCreating(false);
        loadBooks(); // ✅ Recharge les livres pour refléter les changements
    };

    const handleEditFromDetail = (book) => {
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
    };

    const handleCreateClick = () => {
        setIsCreating(true);
    };

    const handleCancelCreate = () => {
        setIsCreating(false);
    };

    // ========================================
    // CRUD OPERATIONS
    // ========================================

    const handleSaveEdit = async (updatedBook) => {
        try {
            await bookService.updateBook(updatedBook.id, updatedBook);

            // ✅ MISE À JOUR DU STATE
            const updatedBooks = books.map((b) => (b.id === updatedBook.id ? updatedBook : b));
            setBooks(updatedBooks);
            setSelectedBook(updatedBook);
            setIsEditing(false);

            alert('✅ Livre modifié avec succès !');
        } catch (err) {
            console.error('❌ Erreur update:', err);
            alert('❌ Erreur lors de la modification du livre');
        }
    };

    const handleSaveCreate = async (newBook) => {
        try {
            const createdBook = await bookService.createBook(newBook);

            // ✅ AJOUT DU NOUVEAU LIVRE
            setBooks([...books, createdBook]);
            setIsCreating(false);

            alert('✅ Livre créé avec succès !');
        } catch (err) {
            console.error('❌ Erreur création:', err);
            alert('❌ Erreur lors de la création du livre');
        }
    };

    const handleDeleteBook = async (bookId) => {
        if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
            return;
        }

        try {
            await bookService.deleteBook(bookId);

            // ✅ SUPPRESSION DU LIVRE
            const updatedBooks = books.filter((b) => b.id !== bookId);
            setBooks(updatedBooks);
            setSelectedBook(null);
            setIsEditing(false);

            alert('✅ Livre supprimé avec succès !');
        } catch (err) {
            console.error('❌ Erreur delete:', err);
            alert('❌ Erreur lors de la suppression du livre');
        }
    };

    // ========================================
    // PAGINATION
    // ========================================

    const safeFilteredBooks = Array.isArray(filteredBooks) ? filteredBooks : [];

    const indexOfLastBook = currentPage * booksPerPage;
    const indexOfFirstBook = indexOfLastBook - booksPerPage;
    const currentBooks = safeFilteredBooks.slice(indexOfFirstBook, indexOfLastBook);
    const totalPages = Math.ceil(safeFilteredBooks.length / booksPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxVisible = 5;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pageNumbers.push(i);
                pageNumbers.push('...');
                pageNumbers.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pageNumbers.push(1);
                pageNumbers.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pageNumbers.push(i);
            } else {
                pageNumbers.push(1);
                pageNumbers.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) pageNumbers.push(i);
                pageNumbers.push('...');
                pageNumbers.push(totalPages);
            }
        }
        return pageNumbers;
    };

    // ========================================
    // RENDER
    // ========================================

    return (
        <div className="App">
            <div className="container">
                {/* SIDEBAR UTILISATEUR */}
                <div className="container-user">
                    <div className="user-information">
                        <div className="user-img">
                            <img src="/user.jpg" alt="Utilisateur" />
                        </div>
                        <div className="user-text">
                            <h1>John Doe</h1>
                            <p>Bibliothèque personnelle</p>
                        </div>
                    </div>
                </div>

                {/* ZONE PRINCIPALE */}
                <div className="container-books">
                    {/* MODE CRÉATION */}
                    {isCreating ? (
                        <BookCreate onSave={handleSaveCreate} onCancel={handleCancelCreate} />
                    ) : selectedBook ? (
                        /* MODE DÉTAIL/ÉDITION */
                        isEditing ? (
                            <BookEdit
                                book={selectedBook}
                                onSave={handleSaveEdit}
                                onCancel={handleCancelEdit}
                                onDelete={handleDeleteBook}
                            />
                        ) : (
                            <BookDetails
                                book={selectedBook}
                                onEdit={handleEditFromDetail}
                                onCancel={handleBackToLibrary}
                                onDelete={handleDeleteBook}
                            />
                        )
                    ) : (
                        /* MODE BIBLIOTHÈQUE */
                        <>
                            <div className="container-header-books">
                                {/* BARRE DE RECHERCHE */}
                                <div className="book-research">
                                    <div className="research-bar">
                                        <span className="search-icon">🔍</span>
                                        <input
                                            type="text"
                                            placeholder={`Rechercher ${
                                                searchFilter === 'all'
                                                    ? 'partout'
                                                    : searchFilter === 'name'
                                                        ? 'par titre'
                                                        : searchFilter === 'author'
                                                            ? 'par auteur'
                                                            : searchFilter === 'genre'
                                                                ? 'par genre'
                                                                : searchFilter === 'isbn'
                                                                    ? 'par ISBN'
                                                                    : 'par éditeur'
                                            }...`}
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                        {searchTerm && (
                                            <button className="btn-clear" onClick={() => setSearchTerm('')}>
                                                ✕
                                            </button>
                                        )}
                                        <select
                                            className="search-filter"
                                            value={searchFilter}
                                            onChange={(e) => setSearchFilter(e.target.value)}
                                        >
                                            <option value="all">Tous les champs</option>
                                            <option value="name">Titre</option>
                                            <option value="author">Auteur</option>
                                            <option value="genre">Genre</option>
                                            <option value="isbn">ISBN</option>
                                            <option value="publisher">Éditeur</option>
                                        </select>
                                    </div>
                                </div>

                                {/* BOUTON CRÉER */}
                                <div className="book-creation">
                                    <button onClick={handleCreateClick}>+ Ajouter un livre</button>
                                </div>
                            </div>

                            {/* RÉSULTATS DE RECHERCHE */}
                            {searchTerm && (
                                <div className="search-results-info">
                                    <p>
                                        {safeFilteredBooks.length} résultat{safeFilteredBooks.length > 1 ? 's' : ''} pour "
                                        {searchTerm}"
                                    </p>
                                </div>
                            )}

                            {/* BIBLIOTHÈQUE */}
                            <div className="books-library">
                                <div className="library-title">
                                    <h2>Ma Bibliothèque</h2>
                                    <p className="books-count">
                                        {safeFilteredBooks.length} livre{safeFilteredBooks.length > 1 ? 's' : ''}
                                    </p>
                                </div>

                                <div className="library-list">
                                    {safeFilteredBooks.length === 0 ? (
                                        <div className="no-books">
                                            <p>
                                                {searchTerm
                                                    ? '📚 Aucun livre trouvé pour cette recherche'
                                                    : '📚 Aucun livre disponible. Commencez par en ajouter un !'}
                                            </p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="books-grid">
                                                {currentBooks.map((book) => (
                                                    <div key={book.id} className="book-card">
                                                        <div className="book-card-info">
                                                            <button
                                                                className="btn-book-title"
                                                                onClick={() => handleBookClick(book)}
                                                            >
                                                                {book.name}
                                                            </button>
                                                            <p>
                                                                <strong>Auteur:</strong> {book.author}
                                                            </p>
                                                            <p>
                                                                <strong>Année:</strong> {book.publicationYear}
                                                            </p>
                                                            <p>
                                                                <strong>Genre:</strong> {book.genre}
                                                            </p>
                                                            <div className="book-card-id">
                                                                <p>
                                                                    <strong>ISBN:</strong> {book.isbn}
                                                                </p>
                                                                <p>
                                                                    <strong>Pages:</strong> {book.pages}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* PAGINATION */}
                                            {totalPages > 1 && (
                                                <div className="pagination">
                                                    <button
                                                        onClick={() => paginate(currentPage - 1)}
                                                        disabled={currentPage === 1}
                                                        className="pagination-btn"
                                                    >
                                                        ← Précédent
                                                    </button>

                                                    <div className="pagination-numbers">
                                                        {getPageNumbers().map((number, index) =>
                                                            number === '...' ? (
                                                                <span key={`dots-${index}`} className="pagination-number dots">
                                                                    ...
                                                                </span>
                                                            ) : (
                                                                <button
                                                                    key={number}
                                                                    onClick={() => paginate(number)}
                                                                    className={`pagination-number ${
                                                                        currentPage === number ? 'active' : ''
                                                                    }`}
                                                                >
                                                                    {number}
                                                                </button>
                                                            )
                                                        )}
                                                    </div>

                                                    <button
                                                        onClick={() => paginate(currentPage + 1)}
                                                        disabled={currentPage === totalPages}
                                                        className="pagination-btn"
                                                    >
                                                        Suivant →
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
