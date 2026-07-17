import React from 'react';

function ContactList({ contacts, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="list-container">
        <p className="no-data">No se encontraron contactos.</p>
      </div>
    );
  }

  return (
    <div className="list-container">
      <h2>Lista de Contactos</h2>
      <div className="contacts-grid">
        {contacts.map((contact) => (
          <div key={contact.id} className="contact-card">
            <div className="contact-info">
              <h3>{contact.nombre}</h3>
              <p>{contact.correo}</p>
              <p>{contact.telefono}</p>
            </div>
            <div className="contact-actions">
              <button 
                className="btn-edit" 
                onClick={() => onEdit(contact)}
              >
                Editar
              </button>
              <button 
                className="btn-delete" 
                onClick={() => onDelete(contact.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContactList;