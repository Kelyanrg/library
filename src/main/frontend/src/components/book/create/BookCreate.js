import React, { useState } from 'react';
import './BookCreate.css';

const BookCreate = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        author: '',
        isbn: '',
        pages: '',
        publisher: '',
        publicationYear: '',
        genre: '',
        description: ''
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
        try {
            await onSave(formData);
        } catch (err) {
            console.error('Erreur création:', err);
        }
    };

    return (
        <div className="book-create">
            <div className="book-create-header">
                <button className="btn-back" onClick={onCancel}>
                    ← Retour à la bibliothèque
                </button>
                <div className="book-create-actions">
                    <button type="button" className="btn-cancel" onClick={onCancel}>
                        Annuler
                    </button>
                    <button type="button" className="btn-save" onClick={handleSubmit}>
                        Créer le livre
                    </button>
                </div>
            </div>

            <div className="book-create-content">
                <div className="book-create-title">
                    <h2>Nouveau livre</h2>
                    <p>Remplissez les informations du livre à ajouter</p>
                </div>

                <form onSubmit={handleSubmit} className="book-create-form">
                    {/* TITRE PRINCIPAL */}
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

                    {/* GRID COUVERTURE + INFOS */}
                    <div className="book-create-cover-info">
                        <div className="book-create-cover">
                            <div className="book-cover-placeholder">
                                <div className="upload-placeholder">
                                    <p>Image de couverture</p>
                                    <small>(Prochainement)</small>
                                </div>
                            </div>
                        </div>

                        <div className="book-create-info">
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
                                    placeholder="Ex: 978-3-16-148410-0"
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
                                    placeholder="Ex: 256"
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="publisher">Éditeur *</label>
                                <input
                                    type="text"
                                    id="publisher"
                                    name="publisher"
                                    value={formData.publisher}
                                    onChange={handleChange}
                                    placeholder="Ex: Gallimard"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="publicationYear">Année de publication *</label>
                                <input
                                    type="number"
                                    id="publicationYear"
                                    name="publicationYear"
                                    value={formData.publicationYear}
                                    onChange={handleChange}
                                    placeholder="Ex: 1943"
                                    min="1000"
                                    max={new Date().getFullYear()}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="genre">Genre *</label>
                                <select
                                    id="genre"
                                    name="genre"
                                    value={formData.genre}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Sélectionner un genre</option>
                                    <option value="Fiction">Fiction</option>
                                    <option value="Science-Fiction">Science-Fiction</option>
                                    <option value="Fantasy">Fantasy</option>
                                    <option value="Thriller">Thriller</option>
                                    <option value="Policier">Policier</option>
                                    <option value="Romance">Romance</option>
                                    <option value="Biographie">Biographie</option>
                                    <option value="Histoire">Histoire</option>
                                    <option value="Science">Science</option>
                                    <option value="Philosophie">Philosophie</option>
                                    <option value="Poésie">Poésie</option>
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
                            placeholder="Décrivez le contenu du livre, son intrigue, ses thématiques..."
                            rows="6"
                        />
                        <small className="form-note">Optionnel - Vous pouvez ajouter une description plus tard</small>
                    </div>

                    <div className="form-footer">
                        <p className="required-note">* Champs obligatoires</p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookCreate;
