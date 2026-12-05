# GUIA DO AGONIADO — Landing page

## Rodar
```
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist para publicar
```

## Configurar (src/config.js)
- `CHECKOUT_URL`: cole o link da Kiwify (https://pay.kiwify.com.br/...). Todos os botões de compra usam esse valor.
  Enquanto for o placeholder, os botões rolam até a seção de preço.
- `PRICE`: preço do produto.
- `CONTACT`: e-mail de contato exibido no rodapé.

Textos das seções ficam em `src/data.js`. A capa está em `public/capa.jpg`.
