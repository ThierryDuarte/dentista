# Copilot Instructions - Clínica Sorriso Pleno

## Visão Geral do Projeto

Landing page institucional moderna para clínica odontológica, com design dark mode glassmorphism e gradientes radiantes. Projeto single-page vanilla (HTML/CSS/JS puro), sem frameworks ou build tools.

## Arquitetura e Estrutura

- **index.html**: Página única com seções semânticas (#sobre, #servicos, #diferenciais, #contato)
- **estilo.css**: Design system baseado em CSS custom properties + glassmorphism + grid responsivo
- **main.js**: Navegação mobile + smooth scroll para âncoras internas

## Design System e Convenções Visuais

### Paleta de Cores (CSS Variables no `:root`)
- **--primary**: `#6df2d1` (verde água - CTA e acentos principais)
- **--accent**: `#f6c94f` (amarelo dourado - gradientes secundários)
- **--bg**: `#07090f` (background escuro base)
- **--glass**: `rgba(255, 255, 255, 0.12)` (efeito vidro translúcido)

### Componentes Reutilizáveis
- `.badge`: Pills com background translúcido + borda sutil (usado em section headers)
- `.btn.primary`: Gradiente linear primary→accent + `box-shadow: var(--shadow)`
- `.btn.ghost`: Background translúcido `rgba(255, 255, 255, 0.04)`
- `.card`: Grid layout padrão com `border-radius: var(--radius)` (18px)

### Efeitos Visuais Específicos
- **Noise overlay**: `.noise` fixo com SVG grainy-gradients, `mix-blend-mode: soft-light`
- **Radial gradients**: Três círculos sobrepostos no `body` background (10%, 90%, 80% de posição)
- **Glassmorphism**: `backdrop-filter: blur(16px)` na topbar + borders rgba
- **Floating card**: `.card-floating` absolutamente posicionado sobre imagens (bottom:16px, right:16px)

## Padrões de Responsividade

### Breakpoints Críticos
- **768px**: Menu mobile (hamburger toggle + nav dropdown)
- **900px**: Ajustes de grid layout (`.highlight__content` vira 1 coluna)

### Grid Responsivo
- `.grid-3`: `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`
- `.hero`: `repeat(auto-fit, minmax(280px, 1fr))` para layout hero flexível

### Mobile-First Behaviors
- Desktop: `.nav` flex horizontal inline
- Mobile: `.nav` absolute dropdown com `.open` toggle class
- CTA "Agendar agora" escondido em mobile (`display: none`)

## JavaScript - Funcionalidades Core

### Toggle Menu Mobile
```javascript
navToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});
```
Fechar menu ao clicar em links internos:
```javascript
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});
```

### Smooth Scroll Âncoras
Intercepta `a[href^="#"]` e usa `scrollIntoView({ behavior: "smooth", block: "start" })`.

## Integrações Externas

- **Google Fonts**: Space Grotesk (títulos) + Work Sans (corpo)
- **Unsplash Images**: URLs diretas com `auto=format&fit=crop&w=800&q=80`
- **Google Maps Embed**: iframe com loading lazy + `no-referrer-when-downgrade`
- **WhatsApp CTA**: Links `wa.me/5511999999999` com `target="_blank" rel="noopener"`

## Convenções de Código

- **IDs**: Apenas para navegação (âncoras #sobre, #servicos) e JS hooks (#nav, #navToggle)
- **Classes**: BEM-like naming (`.hero__copy`, `.section__header`)
- **CSS Units**: `clamp()` para tipografia responsiva, `rem` para espaçamentos, `px` para borders
- **Acessibilidade**: `aria-label` em botões, `loading="lazy"` em imagens, `alt` descritivo

## Workflow de Desenvolvimento

- **Sem Build Step**: Abrir [index.html](index.html) diretamente no navegador
- **Assets externos**: Todas as imagens via CDN (Unsplash), sem pasta `/assets`
- **Testing**: Testar responsividade com DevTools mobile emulator (768px breakpoint crítico)
- **Validação**: Checar hierarquia semântica HTML5 (header→main→section→footer)

## Melhorias Típicas

Ao adicionar novas seções:
1. Seguir estrutura `.section` + `.section__header` + `.grid`
2. Manter paleta de cores consistente com `var(--primary)` e `var(--accent)`
3. Aplicar `box-shadow: var(--shadow)` em cards para consistência
4. Adicionar link correspondente na `.nav` com href âncora

Ao ajustar estilos:
- Modificar custom properties no `:root` para mudanças globais
- Manter opacidades rgba consistentes (0.04, 0.06, 0.08, 0.12 para overlays)
- Preservar `border-radius: var(--radius)` para elementos arredondados
