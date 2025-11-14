import axios from 'axios';

const API_URL = 'http://localhost:8080/book';

const bookService = {
    // GET tous les livres
    getAllBooks: async () => {
        try {
            const response = await axios.get(API_URL);
            return response.data;
        } catch (error) {
            console.error('Erreur lors de la récupération des livres:', error);
            throw error;
        }
    },

    // GET un livre par ID
    getBookById: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la récupération du livre ${id}:`, error);
            throw error;
        }
    },

    // POST créer un livre
    createBook: async (bookData) => {
        try {
            const response = await axios.post(API_URL, bookData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            console.error('Erreur lors de la création du livre:', error);
            throw error;
        }
    },


    updateBook: async (id, bookData) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, bookData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la modification du livre ${id}:`, error);
            throw error;
        }
    },

    deleteBook: async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
        } catch (error) {
            console.error(`Erreur lors de la suppression du livre ${id}:`, error);
            throw error;
        }
    }
};

export default bookService;
