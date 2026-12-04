import { useEffect, useState } from 'react';
import { INFO } from '../config.js';
import { isOpenNow } from '../utils/helpers.js';

// Seção de contato: horários, status aberto/fechado, endereço, telefone e entrega.
export default function InfoSection() {
  const [open, setOpen] = useState(() => isOpenNow(INFO.hours, new Date()));

  // Atualiza o indicador a cada minuto.
  useEffect(() => {
    const timer = setInterval(() => {
      setOpen(isOpenNow(INFO.hours, new Date()));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="contato" className="section info-section" aria-labelledby="contato-titulo">
      <div className="container">
        <h2 id="contato-titulo" className="section-title">
          Informações e contato
        </h2>

        <p className={`status ${open ? 'status-open' : 'status-closed'}`} role="status">
          {open ? 'Aberto agora' : 'Fechado agora'}
        </p>

        <div className="info-grid">
          <div className="info-block">
            <h3>Horários</h3>
            <ul className="hours-list">
              {INFO.hours.map((item) => (
                <li key={item.day}>
                  <span>{item.day}</span>{' '}
                  <span>
                    {item.open} às {item.close}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="info-block">
            <h3>Endereço</h3>
            <p>
              <a href={INFO.mapsUrl} target="_blank" rel="noopener noreferrer">
                {INFO.address} (abre o Google Maps em nova aba)
              </a>
            </p>

            <h3>Telefone</h3>
            <p>
              <a href={INFO.phoneHref}>{INFO.phone}</a>
            </p>

            <h3>Formas de pagamento</h3>
            <ul className="payments-list">
              {INFO.payments.map((payment) => (
                <li key={payment}>{payment}</li>
              ))}
            </ul>

            <h3>Entrega</h3>
            <p>Áreas atendidas: {INFO.deliveryAreas}</p>
            <p>Taxa de entrega: {INFO.deliveryFee}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
