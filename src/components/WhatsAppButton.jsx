// Botão flutuante fixo que abre o WhatsApp com uma mensagem pré-preenchida.
import { buildWhatsAppUrl } from '../utils/helpers.js';

const DEFAULT_MESSAGE = 'Olá! Gostaria de fazer um pedido.';

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={buildWhatsAppUrl(DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir pelo WhatsApp (abre em nova aba)"
    >
      <svg
        className="whatsapp-float-icon"
        viewBox="0 0 32 32"
        width="28"
        height="28"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M16 3C9.4 3 4 8.3 4 14.9c0 2.3.7 4.5 1.9 6.3L4 29l8-1.8c1.2.6 2.600.9 4 .9 6.600 0 12-5.300 12-11.900S22.600 3 16 3zm0 21.800c-1.300 0-2.500-.3-3.600-.9l-.5-.3-4.700 1 1-4.600-.3-.5a9.700 9.700 0 0 1-1.500-5.200C6.400 9.700 10.700 5.400 16 5.400s9.600 4.300 9.600 9.500-4.300 9.900-9.600 9.900zm5.300-7.300c-.3-.1-1.700-.8-2-.9-.3-.1-.5-.1-.7.100-.2.300-.8.900-.9 1.100-.2.200-.3.200-.6.100-1.600-.8-2.700-1.400-3.700-3.200-.3-.5.300-.5.800-1.500.1-.2 0-.4 0-.5l-.9-2.100c-.2-.5-.4-.5-.6-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.300 5.200 4.600 1.900.8 2.700.9 3.600.8.600-.1 1.700-.7 2-1.400.2-.7.200-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"
        />
      </svg>
    </a>
  );
}
