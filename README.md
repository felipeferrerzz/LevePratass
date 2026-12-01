# Leve Pratas

Vitrine responsiva em React, TypeScript e Vite. Sem login, banco de dados,
carrinho, pagamentos ou painel administrativo.

## Executar

- `npm install`
- `npm run dev`
- `npm run build` gera a versao de producao em `dist/`.

## Configurar o contato

Em `src/data/store.ts`, preencha `whatsappNumber` com o numero real da loja,
incluindo codigo do pais e DDD, apenas com digitos. Todos os botoes de contato
passam a abrir automaticamente o WhatsApp com a mensagem do produto.

O material fornecido nao contem telefone. Por isso, nenhum numero foi inventado.
Enquanto esse campo estiver vazio, os botoes abrem uma janela explicativa com
mensagem pronta para copiar e o link real do Instagram da Leve Pratas.

## Editar o catalogo

Os 30 produtos, categorias e precos estao em `src/data/products.ts`.
As imagens estao em `public/images/`.

Para adicionar uma joia, inclua um objeto em `productData` com um `id` unico,
nome, categoria, preco numerico e descricao. Adicione as imagens
`ID.webp` e `ID-detalhe.webp`, ou edite o campo `images` para informar
quantas fotografias reais desejar. A galeria se adapta ao numero de imagens.

Os nomes, precos e fotografias dos produtos foram extraidos do PDF original
enviado pela loja. As descricoes sao textos editoriais baseados nessas fotos.
O segundo enquadramento de cada joia e uma ampliacao identificada da mesma
fotografia, nao uma foto adicional de outro angulo. O banner e a imagem da
secao sobre sao imagens editoriais geradas para a apresentacao da marca,
nao fotografias de produtos reais da loja.

## Estrutura

- `src/App.tsx`: composicao da pagina, navegacao, busca e filtros.
- `src/components/StoreUI.tsx`: componentes reutilizaveis e janelas acessiveis.
- `src/data/store.ts`: contato, Instagram e informacoes da loja.
- `src/data/products.ts`: catalogo editavel.
- `src/lib/contact.ts`: mensagens e links oficiais `wa.me`.
- `src/index.css`: identidade visual, animacoes e layouts responsivos.

## Acessibilidade

Navegacao por teclado, link para pular ao conteudo, janelas com foco contido,
fechamento com Escape, mensagens de resultados anunciadas, textos alternativos,
fontes locais e respeito a preferencia de movimento reduzido.

## Testes

`npx playwright test` verifica o catalogo, busca, filtros, galeria, contatos,
acessibilidade automatizada e larguras de 320 a 1920 pixels. Ha projetos para
computador, Android, tablet e iPhone com o motor WebKit/Safari.

Na primeira execucao, instale os navegadores com
`npx playwright install --with-deps chromium webkit`.