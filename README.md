# Portfólio — Samuel Lauro Dev

Site estático feito com [Astro](https://astro.build), TypeScript e Tailwind CSS, publicado no GitHub Pages em **https://samuellauro.github.io**.

## Rodar no seu computador

Precisa do [Node.js](https://nodejs.org) 22.23 ou mais novo.

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # abre em http://localhost:4321 e atualiza sozinho ao salvar
npm run build    # gera o site final na pasta dist/
npm run preview  # mostra a versão final (dist/) no navegador
```

## Onde trocar cada coisa

| O quê | Onde |
|---|---|
| Número do WhatsApp e mensagem inicial | `src/config.ts` → `WHATSAPP` e `MENSAGEM_WHATSAPP` |
| Links do GitHub, LinkedIn e currículo | `src/config.ts` → `LINKS` |
| Links dos projetos (cardápio, site da desentupidora) | `src/config.ts` → `DEMOS` (troque o `'#'`) |
| Título e descrição do Google | `src/config.ts` → `SITE` |
| Textos de cada parte da página | no topo de cada arquivo em `src/components/` (entre as linhas `---`) |
| Cores e animações | `src/styles/global.css` |

Componentes, na ordem da página: `Header`, `Hero`, `Faixa`, `Sobre`, `Projetos`, `Tecnologias`, `Processo`, `Servicos`, `Contato`, `Footer`.

### Imagens

Coloque os arquivos em `src/assets/` com estes nomes exatos:

```
foto.jpg
marque-agenda.png          marque-celular.png
portaria-painel.png        portaria-celular.png
lanchonete-lanche.png      lanchonete-checkout.png
desentupidora-desktop.png  desentupidora-celular.png
```

O Astro converte tudo para WebP no tamanho certo. Enquanto uma imagem não existir, aparece um espaço cinza com o nome do arquivo. Para trocar o texto alternativo de um print, edite `alt` em `src/components/Projetos.astro`.

### Outros arquivos em `public/`

- `curriculo-samuel-lauro.pdf`: seu currículo. Os botões de currículo estão escondidos; para mostrá-los, coloque o arquivo aqui e preencha `curriculo` em `src/config.ts`.
- `og.png`: imagem de prévia ao compartilhar o link (1200x630). Para gerar de novo depois de mudar o texto em `scripts/gerar-og.mjs`, rode `npm run og`. Também pode substituir por uma imagem sua do mesmo tamanho.
- `favicon.svg`: ícone da aba.

## Publicar no GitHub Pages

1. Crie no GitHub um repositório público chamado **`SamuelLauro.github.io`** (esse nome faz o site abrir em `https://samuellauro.github.io`).
2. Envie o projeto:
   ```bash
   git init
   git add .
   git commit -m "Primeira versão do portfólio"
   git branch -M main
   git remote add origin https://github.com/SamuelLauro/SamuelLauro.github.io.git
   git push -u origin main
   ```
3. No repositório, vá em **Settings → Pages** e, em **Source**, escolha **GitHub Actions**.
4. Pronto. A cada `git push` na branch `main`, o workflow `.github/workflows/deploy.yml` gera e publica o site sozinho (acompanhe na aba **Actions**).
