// Utilitários puros da landing page: preço, busca, WhatsApp e horário de funcionamento.
import { WHATSAPP_NUMBER, TIMEZONE } from '../config.js';

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

/**
 * Formata um valor numérico como moeda brasileira (ex.: 'R$ 12,50').
 * Valores inválidos são tratados como zero.
 */
export function formatPrice(value) {
  const number = Number(value);
  const safe = Number.isFinite(number) ? number : 0;
  // Troca o espaço não separável gerado pelo Intl por um espaço comum.
  return currencyFormatter.format(safe).replace(/\u00a0/g, ' ');
}

/**
 * Converte o texto para minúsculas e remove acentos.
 */
export function normalizeText(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Filtra o cardápio por texto (nome ou ingredientes) e por categoria.
 * Categorias que ficarem sem pizzas são removidas.
 */
export function filterMenu(categories, query = '', categoryId = 'all') {
  const list = Array.isArray(categories) ? categories : [];
  const term = normalizeText(query).trim();

  return list
    .filter((category) => categoryId === 'all' || category.id === categoryId)
    .map((category) => {
      const pizzas = (category.pizzas || []).filter((pizza) => {
        if (!term) return true;
        const haystack = normalizeText(`${pizza.name} ${pizza.ingredients}`);
        return haystack.includes(term);
      });
      return { ...category, pizzas };
    })
    .filter((category) => category.pizzas.length > 0);
}

/**
 * Monta a URL do WhatsApp com a mensagem pré-preenchida.
 */
export function buildWhatsAppUrl(message = '') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Mensagem padrão de pedido de pizza.
 */
export function buildOrderMessage(pizzaName, sizeLabel) {
  return `Olá! Gostaria de pedir uma pizza ${pizzaName} tamanho ${sizeLabel}.`;
}

// Converte 'HH:MM' em minutos desde a meia-noite.
function toMinutes(time) {
  const [h, m] = String(time).split(':').map(Number);
  return h * 60 + (m || 0);
}

/**
 * Indica se a pizzaria está aberta na data informada, usando o fuso de Brasília.
 * hours: índice 0 = domingo. Suporta horário de fechamento após a meia-noite.
 */
export function isOpenNow(hours, date = new Date()) {
  if (!Array.isArray(hours) || hours.length !== 7) return false;

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);

  const get = (type) => parts.find((p) => p.type === type)?.value;
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayIndex = weekdays.indexOf(get('weekday'));
  if (dayIndex < 0) return false;
  const now = Number(get('hour')) * 60 + Number(get('minute'));

  const today = hours[dayIndex];
  if (today && today.open && today.close) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (close > open) {
      if (now >= open && now < close) return true;
    } else if (now >= open) {
      // Fecha após a meia-noite.
      return true;
    }
  }

  // Turno do dia anterior que atravessa a meia-noite.
  const prev = hours[(dayIndex + 6) % 7];
  if (prev && prev.open && prev.close) {
    const open = toMinutes(prev.open);
    const close = toMinutes(prev.close);
    if (close <= open && now < close) return true;
  }

  return false;
}
