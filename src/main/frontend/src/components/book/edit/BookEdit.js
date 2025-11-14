import React, { useState } from 'react';
import './BookEdit.css';

const BookEdit = ({ book, onSave, onCancel, onDelete }) => {
    const [formData, setFormData] = useState({
        name: book.name || '',
        author: book.author || '',
        isbn: book.isbn || '',
        pages: book.pages || '',
        publisher: book.publisher || '',
        publicationYear: book.publicationYear || '',
        genre: book.genre || '',
        description: book.description || ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            alert('⚠️ Le titre est requis');
            return;
        }
        if (!formData.author.trim()) {
            alert('⚠️ L\'auteur est requis');
            return;
        }
        if (!formData.isbn || parseInt(formData.isbn) <= 0) {
            alert('⚠️ L\'ISBN doit être valide');
            return;
        }
        if (!formData.pages || parseInt(formData.pages) <= 0) {
            alert('⚠️ Le nombre de pages doit être supérieur à 0');
            return;
        }

        try {
            await onSave({ ...book, ...formData });
        } catch (err) {
            console.error('Erreur sauvegarde:', err);
            alert('❌ Erreur lors de la sauvegarde');
        }
    };

    const handleDelete = async () => {
        if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${book.name}" ?`)) {
            try {
                await onDelete(book.id);
            } catch (err) {
                console.error('Erreur suppression:', err);
                alert('❌ Erreur lors de la suppression');
            }
        }
    };

    return (
        <div className="book-edit">
            <div className="book-edit-header">
                <button type="button" className="btn-cancel-save" onClick={onCancel}>
                    ← Annuler
                </button>
                <div className="book-edit-actions">
                    <button type="button" className="btn-save" onClick={handleSubmit}>
                        Enregistrer
                    </button>
                    <button type="button" className="btn-delete" onClick={handleDelete}>
                        Supprimer
                    </button>
                </div>
            </div>

            <div className="book-edit-content">
                <div className="book-edit-title">
                    <h2>Modifier le livre</h2>
                </div>

                <form className="book-edit-form" onSubmit={handleSubmit}>
                    {/* TITRE DU LIVRE - GRAND CHAMP */}
                    <div className="form-group">
                        <label htmlFor="name">Titre du livre *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Ex: Le Petit Prince"
                            required
                        />
                    </div>

                    {/* COUVERTURE + INFOS */}
                    <div className="book-edit-cover-info">
                        {/* ZONE COUVERTURE */}
                        <div className="book-edit-cover">
                            <div className="book-cover-placeholder">
                                <img src="/img.png" alt="Couverture" />
                            </div>
                            <div className="upload-note">
                                <p className="upload-hint">(JPG, PNG - Max 5MB)</p>
                            </div>
                        </div>

                        {/* INFOS EN GRID */}
                        <div className="book-edit-info">
                            <div className="form-group">
                                <label htmlFor="author">Auteur *</label>
                                <input
                                    type="text"
                                    id="author"
                                    name="author"
                                    value={formData.author}
                                    onChange={handleChange}
                                    placeholder="Ex: Antoine de Saint-Exupéry"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="isbn">ISBN *</label>
                                <input
                                    type="text"
                                    id="isbn"
                                    name="isbn"
                                    value={formData.isbn}
                                    onChange={handleChange}
                                    placeholder="Ex: 9782070612758"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="pages">Nombre de pages *</label>
                                <input
                                    type="number"
                                    id="pages"
                                    name="pages"
                                    value={formData.pages}
                                    onChange={handleChange}
                                    placeholder="Ex: 96"
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="publisher">Éditeur</label>
                                <input
                                    type="text"
                                    id="publisher"
                                    name="publisher"
                                    value={formData.publisher}
                                    onChange={handleChange}
                                    placeholder="Ex: Gallimard"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="publicationYear">Année de publication</label>
                                <input
                                    type="number"
                                    id="publicationYear"
                                    name="publicationYear"
                                    value={formData.publicationYear}
                                    onChange={handleChange}
                                    placeholder="Ex: 1943"
                                    min="1000"
                                    max={new Date().getFullYear()}
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="genre">Genre</label>
                                <select
                                    id="genre"
                                    name="genre"
                                    value={formData.genre}
                                    onChange={handleChange}
                                >
                                    <option value="">-- Choisir un genre --</option>
                                    <option value="Roman">Roman</option>
                                    <option value="Science-Fiction">Science-Fiction</option>
                                    <option value="Fantasy">Fantasy</option>
                                    <option value="Thriller">Thriller</option>
                                    <option value="Policier">Policier</option>
                                    <option value="Biographie">Biographie</option>
                                    <option value="Histoire">Histoire</option>
                                    <option value="Philosophie">Philosophie</option>
                                    <option value="Poésie">Poésie</option>
                                    <option value="Jeunesse">Jeunesse</option>
                                    <option value="BD">BD / Comics</option>
                                    <option value="Essai">Essai</option>
                                    <option value="Autre">Autre</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* DESCRIPTION */}
                    <div className="form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Ex: Un conte poétique et philosophique sur l'amitié, l'amour et la quête de sens..."
                        />
                    </div>

                    <div className="form-note">
                        💡 <strong>Conseil :</strong> Les champs marqués d'un astérisque (*) sont obligatoires.
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookEdit;
