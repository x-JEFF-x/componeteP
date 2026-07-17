import React, { useState, useEffect } from 'react';

function ContactForm({ onSave, contactToEdit }) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (contactToEdit) {
      setNombre(contactToEdit.nombre);
      setCorreo(contactToEdit.correo);
      setTelefono(contactToEdit.telefono);
      setError('');
    } else {
      resetForm();
    }
  }, [contactToEdit]);

  const resetForm = () => {
    setNombre('');
    setCorreo('');
    setTelefono('');
    setError('');
  };

  const validate = () => {
    if (!nombre.trim() || !correo.trim() || !telefono.trim()) {
      return 'Todos los campos son obligatorios.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      return 'Por favor, ingrese un correo electrónico válido.';
    }
    const phoneRegex = /^[0-9]+$/;
    if (!phoneRegex.test(telefono)) {
      return 'El número telefónico solo debe contener números.';
    }
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    onSave({
      id: contactToEdit ? contactToEdit.id : null,
      nombre,
      correo,
      telefono
    });

    if (!contactToEdit) {
      resetForm();
    }
  };

  return (
    <div className="form-container">
      <h2>{contactToEdit ? 'Editar Contacto' : 'Registrar Contacto'}</h2>
      <form onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}
        
        <div className="input-group">
          <label>Nombre Completo</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Correo Electrónico</label>
          <input
            type="text"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Número Telefónico</label>
          <input
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-submit">
          {contactToEdit ? 'Actualizar' : 'Guardar'}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;