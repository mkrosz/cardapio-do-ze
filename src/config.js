// Configuração central da landing page do Cardápio do Zé.
// Todos os dados editáveis (contato, horários, redes sociais) ficam aqui.
// Não há segredos neste arquivo: tudo é informação pública.

// Número do WhatsApp no formato internacional, somente dígitos (DDI + DDD + número).
export const WHATSAPP_NUMBER = '5511999999999';

export const BRAND_NAME = 'Cardápio do Zé';

export const SLOGAN = 'Pizza artesanal, feita na hora e entregue quentinha na sua casa.';

// Fuso horário usado para calcular se a pizzaria está aberta.
export const TIMEZONE = 'America/Sao_Paulo';

// Tamanhos disponíveis; as chaves correspondem a "prices" em menu.json.
export const SIZES = [
  { key: 'pequena', label: 'Pequena' },
  { key: 'media', label: 'Média' },
  { key: 'grande', label: 'Grande' },
  { key: 'familia', label: 'Família' },
];

// Itens de navegação; "id" é o id da seção usada como âncora.
export const NAV_ITEMS = [
  { id: 'inicio', label: 'Início' },
  { id: 'cardapio', label: 'Cardápio' },
  { id: 'promocoes', label: 'Promoções' },
  { id: 'contato', label: 'Contato' },
];

export const SOCIAL_LINKS = [
  { label: 'Instagram', url: 'https://www.instagram.com/cardapiodoze' },
  { label: 'Facebook', url: 'https://www.facebook.com/cardapiodoze' },
  { label: 'WhatsApp', url: `https://wa.me/${WHATSAPP_NUMBER}` },
];

// Informações da pizzaria. hours: índice 0 = domingo ... 6 = sábado.
export const INFO = {
  address: 'Rua das Pizzas, 123 - Centro, São Paulo - SP',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rua+das+Pizzas+123+Centro+S%C3%A3o+Paulo',
  phone: '(11) 99999-9999',
  phoneHref: 'tel:+5511999999999',
  payments: ['Dinheiro', 'Pix', 'Cartão de crédito', 'Cartão de débito'],
  deliveryAreas: 'Centro, Vila Nova, Jardim das Flores e Bairro Alto',
  deliveryFee: 'R$ 6,00',
  hours: [
    { day: 'Domingo', open: '18:00', close: '23:00' },
    { day: 'Segunda-feira', open: '18:00', close: '23:00' },
    { day: 'Terça-feira', open: '18:00', close: '23:00' },
    { day: 'Quarta-feira', open: '18:00', close: '23:00' },
    { day: 'Quinta-feira', open: '18:00', close: '23:00' },
    { day: 'Sexta-feira', open: '18:00', close: '23:59' },
    { day: 'Sábado', open: '18:00', close: '23:59' },
  ],
};
