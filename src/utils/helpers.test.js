import { describe, it, expect } from 'vitest';
import menu from '../data/menu.json';
import {
  formatPrice,
  normalizeText,
  filterMenu,
  buildWhatsAppUrl,
  buildOrderMessage,
  isOpenNow,
} from './helpers.js';
import { WHATSAPP_NUMBER } from '../config.js';

// Normaliza espaços (Intl usa espaço não separável entre "R$" e o valor)
const normalizeSpaces = (text) => text.replace(/\s/g, ' ');

describe('formatPrice', () => {
  it('formata valores em reais no padrão pt-BR', () => {
    expect(normalizeSpaces(formatPrice(32.9))).toBe('R$ 32,90');
    expect(normalizeSpaces(formatPrice(0))).toBe('R$ 0,00');
  });

  it('usa separador de milhar', () => {
    expect(normalizeSpaces(formatPrice(1234.5))).toBe('R$ 1.234,50');
  });
});

describe('normalizeText', () => {
  it('converte para minúsculas e remove acentos', () => {
    expect(normalizeText('CALÁBRESA')).toBe('calabresa');
    expect(normalizeText('Rúcula com Orégano')).toBe('rucula com oregano');
  });

  it('retorna string vazia para entrada vazia', () => {
    expect(normalizeText('')).toBe('');
  });
});

describe('filterMenu', () => {
  const { categories } = menu;

  it('retorna tudo quando não há busca e categoria é all', () => {
    expect(filterMenu(categories, '', 'all')).toHaveLength(categories.length);
  });

  it('calabresa e CALÁBRESA dão o mesmo resultado', () => {
    const a = filterMenu(categories, 'calabresa', 'all');
    const b = filterMenu(categories, 'CALÁBRESA', 'all');
    expect(a).toEqual(b);
    expect(a.length).toBeGreaterThan(0);
  });

  it('busca também por ingredientes e remove categorias vazias', () => {
    const result = filterMenu(categories, 'gorgonzola', 'all');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('especiais');
    expect(result[0].pizzas.map((p) => p.id)).toEqual(['quatro-queijos']);
  });

  it('filtra por categoria', () => {
    const result = filterMenu(categories, '', 'doces');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('doces');
  });

  it('retorna lista vazia quando nada corresponde', () => {
    expect(filterMenu(categories, 'xyzinexistente', 'all')).toEqual([]);
  });
});

describe('buildWhatsAppUrl', () => {
  it('monta a URL com a mensagem codificada', () => {
    const url = buildWhatsAppUrl('Olá, quero uma pizza!');
    expect(url).toBe(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, quero uma pizza!')}`
    );
  });
});

describe('buildOrderMessage', () => {
  it('cita o nome da pizza e o tamanho', () => {
    const message = buildOrderMessage('Calabresa', 'Grande');
    expect(message).toContain('Calabresa');
    expect(message).toContain('Grande');
  });
});

describe('isOpenNow', () => {
  // Todos os dias abertos das 18:00 às 23:00 (horário de Brasília, UTC-3)
  const hours = Array.from({ length: 7 }, (_, i) => ({
    day: String(i),
    open: '18:00',
    close: '23:00',
  }));

  it('retorna true dentro do horário de funcionamento', () => {
    // 2024-06-05 22:00 UTC = 19:00 em Brasília
    expect(isOpenNow(hours, new Date('2024-06-05T22:00:00Z'))).toBe(true);
  });

  it('retorna false antes da abertura', () => {
    // 2024-06-05 15:00 UTC = 12:00 em Brasília
    expect(isOpenNow(hours, new Date('2024-06-05T15:00:00Z'))).toBe(false);
  });

  it('usa o fuso de Brasília, não o UTC', () => {
    // 2024-06-05 21:30 UTC = 18:30 em Brasília (aberto); em UTC seria 21:30 também,
    // então usamos 03:00 UTC = 00:00 em Brasília (fechado), embora UTC seja madrugada
    expect(isOpenNow(hours, new Date('2024-06-06T03:00:00Z'))).toBe(false);
    // 2024-06-06 01:00 UTC = 22:00 do dia anterior em Brasília (aberto)
    expect(isOpenNow(hours, new Date('2024-06-06T01:00:00Z'))).toBe(true);
  });
});
