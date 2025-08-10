import { useState } from 'react';
import './Contacto.css';


function Contacto() {
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    fetch('https://formspree.io/f/mwpqnqna', {  // URL
      method: 'POST',
      body: new FormData(form),
      headers: {
        'Accept': 'application/json'
      }
    })
      .then((response) => {
        if (response.ok) {
          setEnviado(true);
          form.reset();
        } else {
          alert('Error al enviar, por favor intentá de nuevo.');
        }
      })
      .catch(() => {
        alert('Error al enviar, por favor intentá de nuevo.');
      });
  };

  return (
    <div className="contacto-container">
      <h2>¡¡Suma tu magia a esta experiencia!!</h2>
      {/*enviado && <p className="enviado-msg">¡Gracias por tu mensaje!</p>*/} {/*esta seccion aun esta en proceso*/}
      <form onSubmit={handleSubmit} className="contacto-form">
        <input type="text" name="nombre" placeholder="Tu nombre" required />
        <input type="email" name="email" placeholder="Tu email" required />
        <textarea name="mensaje" placeholder="Tu pelicula/serie favorita!!" required />
           <div className="btn-container">
             <button type="submit" className="btn-enviar" aria-label="Enviar">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                  viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"
                  className="icono-enviar">
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12
                        59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                 </svg>
              </button>
           </div>
      </form>
    </div>
  );
}

export default Contacto;