import React from 'react';
import './BookDetails.css';

const BookDetails = ({ book, onEdit, onCancel, onDelete }) => {
    const handleDelete = async () => {
        if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${book.name}" ?`)) {
            try {
                await onDelete(book.id);
            } catch (err) {
                console.error('Erreur suppression:', err);
                alert('❌ Erreur lors de la suppression du livre');
            }
        }
    };

    return (
        <div className="book-detail">
            <div className="book-detail-header">
                <button className="btn-back" onClick={onCancel}>
                    ← Retour à la bibliothèque
                </button>
                <div className="book-detail-actions">
                    <button className="btn-edit" onClick={() => onEdit(book)}>
                        Modifier
                    </button>
                    <button className="btn-delete" onClick={handleDelete}>
                        Supprimer
                    </button>
                </div>
            </div>

            <div className="book-detail-content">
                {/* TITRE DU LIVRE */}
                <div className="book-detail-title">
                    <h1>{book.name}</h1>
                </div>

                {/* COUVERTURE + INFOS PRINCIPALES */}
                <div className="book-detail-cover-info">
                    {/* COUVERTURE */}
                    <div className="book-detail-cover">
                        <div className="book-cover-placeholder">
                            <img src="/img.png" alt={book.name} />
                        </div>
                    </div>

                    {/* INFORMATIONS EN GRID */}
                    <div className="book-detail-info">
                        <div className="info-item">
                            <span className="info-label">Auteur</span>
                            <span className="info-value">{book.author}</span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">ISBN</span>
                            <span className="info-value">{book.isbn}</span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">Pages</span>
                            <span className="info-value">{book.pages}</span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">Éditeur</span>
                            <span className="info-value">{book.publisher}</span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">Année de publication</span>
                            <span className="info-value">{book.publicationYear}</span>
                        </div>

                        <div className="info-item">
                            <span className="info-label">Genre</span>
                            <span className="info-value">{book.genre}</span>
                        </div>
                    </div>
                </div>

                {/* DESCRIPTION */}
                <div className="book-detail-description">
                    <h3>Description</h3>
                    <p>{book.description || 'Aucune description disponible.'}</p>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
