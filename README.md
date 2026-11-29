# Portfólio — Victor Henrique

Portfólio pessoal estático de Victor Henrique, construído com HTML5, CSS3 e JavaScript moderno, sem frameworks ou dependências.

## Direção visual

O projeto usa Soft Dark Mode: `#14161B` no canvas, `#1D2027` nas superfícies, `#F1F3F5` no texto principal e `#4F8CFF` como destaque. A interface usa tipografia do sistema para carregar rápido e permanecer legível em qualquer dispositivo.

## Estrutura

```text
.
├── index.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── projects.js
└── assets/
    └── images/
        └── og-image.svg
```

## Executar localmente

Como o site usa módulos JavaScript, abra-o com um servidor local em vez de clicar diretamente em `index.html`.

No VS Code, use a extensão **Live Server**, ou execute na pasta do projeto:

```powershell
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Atualizar projetos

Edite `js/projects.js`. Cada item possui `title`, `type`, `description`, `technologies`, `github`, `demo` e `accent`.

- Use `null` em `github` ou `demo` quando o link não existir.
- Use URLs completas e reais para os links publicados.
- Os dois cards atuais são placeholders identificados; substitua-os antes de publicar o portfólio.
- Troque `image` pela captura de tela do projeto e atualize `imageAlt` descrevendo-a. Use imagens WebP ou AVIF quando possível.

## Atualizar imagem de perfil e ícones

A composição de perfil usa `assets/images/profile-placeholder.svg`. Quando tiver uma fotografia profissional, adicione-a em `assets/images/` e altere o `src` da imagem na seção **Sobre mim** de `index.html`.

A imagem de perfil usa `width: 100%` e `height: auto` para preservar a proporção natural em qualquer tela. O enquadramento de segurança usa `object-position: center 20%`; se uma foto específica pedir outro ajuste, altere apenas esse valor no seletor `.profile-placeholder img`.

Os ícones de tecnologia estão em `assets/icons/`. Eles são SVGs locais e podem ser trocados por versões oficiais sem modificar o layout.

## Atualizar contatos

No mesmo arquivo, preencha `contactLinks` com os dados reais. Exemplos seguros estão comentados no arquivo.

- E-mail: `mailto:voce@dominio.com`
- Telefone: `tel:+5531999999999`
- WhatsApp: `https://wa.me/5531999999999`

Links não preenchidos não aparecem — isso evita destinos fictícios ou quebrados.

## Cores e tipografia

Os tokens visuais ficam no começo de `css/style.css`, dentro de `:root`. Altere ali cores, espaçamentos, raios e tipografia para manter a consistência do site.

## Publicação

Este site é estático e pode ser publicado no GitHub Pages, Netlify, Vercel ou qualquer hospedagem de arquivos estáticos. Antes de publicar:

1. Substitua os placeholders de projetos e contatos.
2. Adicione a URL final no `canonical` do `index.html`.
3. Atualize `og:image` para uma URL absoluta da imagem social depois da publicação.
4. Faça testes manuais de teclado, leitor de tela e contraste após qualquer alteração de conteúdo.

## Verificações de acessibilidade recomendadas

O projeto inclui estrutura semântica, foco visível, link para pular ao conteúdo, menu acessível, suporte a movimento reduzido e navegação por teclado. Antes de afirmar conformidade, valide manualmente a navegação por teclado, os textos alternativos de imagens reais que forem adicionadas e a leitura com um leitor de tela.

## Interações visuais

Os CTAs principais têm uma borda SVG animada acionada por hover ou foco de teclado. O cursor Aura é uma implementação original em `js/main.js`: é carregado apenas para dispositivos com mouse fino, não substitui o cursor em campos editáveis e é desativado quando `prefers-reduced-motion` está ativo.

O botão **Voltar ao topo** inclui um anel SVG de progresso, calculado com a altura rolável da página e atualizado por `requestAnimationFrame`. Os projetos continuam usando placeholders identificados porque o repositório não possui capturas reais; para substituí-los, atualize `image` e `imageAlt` em `js/projects.js`.