# Cardápio do Zé

Landing page estática de cardápio de pizzaria, feita em React 18 com Vite. Não há backend nem banco de dados: o cardápio, as promoções e as informações da pizzaria ficam em arquivos JSON e em uma configuração central. Os pedidos são feitos por WhatsApp, com mensagem pré-preenchida.

> Este projeto foi gerado por IA (Fábrica de Software) a partir dos requisitos informados e deve ser revisado antes de ir para produção.

## Funcionalidades

- Seção principal (Hero) com a identidade da pizzaria.
- Cardápio por categoria, com preços por tamanho (pequena, média, grande e família).
- Filtro por categoria e busca por nome ou ingrediente. A busca ignora acentos e maiúsculas.
- Selos de destaque e restrição alimentar (mais pedida, nova, vegetariana e picante).
- Seção de promoções e combos. Só aparecem as promoções com `active: true`.
- Botão de pedido por WhatsApp em cada pizza e em cada promoção, mais um botão flutuante.
- Informações da pizzaria: horários, indicador Aberto/Fechado, endereço, telefone, pagamentos e entrega.
- Rodapé com redes sociais e navegação por âncoras.
- CSS mobile-first, com foco em acessibilidade (WCAG 2.1 AA) e SEO (meta tags, Open Graph e JSON-LD).

## Stack

React 18, Vite, JavaScript (ESM/JSX), CSS puro, Vitest, ESLint e Prettier.

## Estrutura de pastas

```
index.html
package.json
vite.config.js
.eslintrc.json
.prettierrc
public/images/          # imagens WebP (não versionadas como binários)
src/
  main.jsx              # ponto de entrada
  App.jsx               # composição da página
  config.js             # configuração central (WhatsApp, marca, horários etc.)
  styles.css            # estilos globais
  data/
    menu.json           # categorias e pizzas
    promotions.json     # promoções e combos
  utils/
    helpers.js          # preço, busca, WhatsApp e horário
    helpers.test.js     # testes Vitest
  components/
    Header.jsx  Hero.jsx  Menu.jsx  CategoryFilter.jsx  PizzaCard.jsx
    Promotions.jsx  InfoSection.jsx  Footer.jsx  WhatsAppButton.jsx
```

## Telas e seções

Página única, com navegação por âncoras:

- `#inicio`: Hero.
- `#cardapio`: busca, filtro de categorias e cards de pizza.
- `#promocoes`: promoções e combos ativos.
- `#contato`: horários, endereço, pagamentos e entrega.

## Instalação e uso

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # gera a pasta dist
npm run preview   # serve o build localmente
npm test          # roda os testes (vitest run)
npm run lint      # verifica o código com ESLint
```

O projeto não usa variáveis de ambiente nem segredos. Toda a configuração fica em `src/config.js`.

## Como atualizar o conteúdo

1. Abra `src/config.js` e altere `WHATSAPP_NUMBER`. Use só dígitos, com código do país e DDD (ex.: `5511999999999`).
2. Ainda em `src/config.js`, ajuste nome, slogan, endereço, telefone, pagamentos, entrega e horários.
3. Abra `src/data/menu.json` e edite, adicione ou remova categorias e pizzas.
4. Em cada pizza, atualize os `prices` (use `null` para tamanho indisponível) e os `badges`.
5. Edite `src/data/promotions.json` e use `active: false` para ocultar uma promoção.

## Imagens

1. Converta a imagem para WebP, em tamanho adequado para a web.
2. Salve o arquivo em `public/images/`.
3. Referencie o arquivo em `menu.json` como `/images/nome.webp`.

Não versione binários grandes no repositório se puder evitar.

## Publicação

- Hospede o conteúdo de `dist/` em qualquer hospedagem estática.
- Ative HTTPS e configure o redirecionamento 301 de HTTP para HTTPS (e, se desejar, de `www` para o domínio principal).
- Rode `npm audit` periodicamente e atualize as dependências com vulnerabilidades.
- Para melhorar o SEO, considere pré-renderizar a página (por exemplo, com uma ferramenta de SSG ou de pré-renderização) além do HTML base com meta tags e JSON-LD.

## Testes

Os testes em `src/utils/helpers.test.js` cobrem `formatPrice`, `normalizeText`, `filterMenu`, `buildWhatsAppUrl` e `isOpenNow`. Rodam sem rede e sem banco de dados.
