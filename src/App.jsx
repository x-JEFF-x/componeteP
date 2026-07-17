import React, { useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [contactToEdit, setContactToEdit] = useState(null);

  const handleSaveContact = (contactData) => {
    if (contactToEdit) {
      setContacts(contacts.map(c => (c.id === contactData.id ? contactData : c)));
      setContactToEdit(null); 
    } else {
      setContacts([...contacts, { ...contactData, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este contacto?')) {
      setContacts(contacts.filter(c => c.id !== id));
    }
  };

  const handleEdit = (contact) => {
    setContactToEdit(contact);
  };

  const filteredContacts = contacts.filter(contact =>
    contact.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Agenda de Contactos</h1>
      
      <div className="search-container">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="main-content">
        <ContactForm 
          onSave={handleSaveContact} 
          contactToEdit={contactToEdit} 
        />
        <ContactList 
          contacts={filteredContacts} 
          onEdit={handleEdit} 
          onDelete={handleDelete} 
        />
      </div>
    </div>
  );
}

export default App;