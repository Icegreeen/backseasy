# Dark Shaders Studio — Guia de Direção Visual & Padrão Técnico

Este documento define o **DNA visual**, o **contrato técnico** e o **checklist** para criar novos backgrounds no módulo `app/components/DarkShaders/`. Sempre leia este guia antes de gerar novos shaders para o Backseasy.

---

## 1. DNA Visual (Obrigatório)

Referência estética: **Apple Pro, Linear, Vercel, Raycast** — luxo escuro, minimalismo óptico e alto contraste.

- **Base preto puro (`#000000`)**: a maior parte da tela deve permanecer genuinamente preta/escura. Nunca lave o fundo inteiro de cinza claro ou névoa opaca.
- **Luz escultórica e alto contraste**: use decaimento exponencial forte (`exp(-dist * k)`), `smoothstep` fechado e vinheta nas bordas (`exp(-dot(uv, uv) * k)`) para a luz emergir do escuro com elegância.
- **Paleta refinada**: preto absoluto + prata/grafite frio (`vec3(0.85, 0.92, 1.0)`) + **no máximo 1 cor de acento sutil** (ex.: âmbar `#ff9d2e`, azul gelo `#0db7ff`, teal `#22d6c6`, violeta profundo `#a78bfa`). Nunca arco-íris/neon genérico.
- **Textura tátil**: sempre aplique `applyGrain(col, gl_FragCoord.xy)` no final do fragment shader para eliminar banding em degradês escuros.
- **Movimento hipnótico e lento**: velocidades suaves (`uTime * uSpeed * 0.15` a `0.35`), nunca frenéticas.
- **Micro-interatividade elegante**: reaja a `uMouse` (já suavizado via lerp `0.04` no `ShaderCanvas`) apenas deslocando sutilmente a fonte de luz, ângulo de refração ou paralaxe — nunca saltos bruscos.

---

## 2. O que EVITAR (Rejeitado)

- Blobs CSS genéricos com opacidade quase invisível (`0.04`).
- Névoas cinzas/esbranquiçadas que lavam o contraste da tela inteira.
- Efeitos arco-íris/RGB saturados demais ou neon "gamer" genérico.
- Grades chapadas, curvas 2D sem profundidade ou constelações clichê.
- Dependências externas pesadas (Three.js, bibliotecas CDN, iframes).

---

## 3. Contrato Técnico (GLSL ES 1.00 · Zero Dependências)

Todos os shaders WebGL rodam em [ShaderCanvas.tsx](./ShaderCanvas.tsx) sobre um fullscreen quad (`VERTEX_SHADER`) com:
- **GLSL ES 1.00 puro** (`precision highp float`), 100% compatível com WebGL 1 e 2 (não usar funções exclusivas de WebGL 2 como `tanh` sem helper próprio).
- **DPR limitado a `1.5`**, `ResizeObserver`, loop `requestAnimationFrame` a 60fps e **cleanup completo** de buffers/shaders/program no unmount.
- **Uniforms obrigatórios** (injetados via `GLSL_HEADER` em [shaders.ts](./shaders.ts)):
  - `uTime` (`float`): tempo em segundos.
  - `uResolution` (`vec2`): resolução física do canvas.
  - `uMouse` (`vec2`): posição normalizada `0..1` suavizada com lerp `0.04`.
  - `uBaseColor` (`vec3`): cor base (default `#000000`).
  - `uAccentColor` (`vec3`): cor de destaque principal.
  - `uSpeed` (`float`): multiplicador de velocidade.
  - `uIntensity` (`float`): brilho/energia geral.
  - `uScale` (`float`): escala/zoom do padrão.
  - `uOffset` (`vec2`): deslocamento X/Y do ponto focal.
  - `uMouseInfluence` (`float`): `1.0` (ligado) ou `0.0` (desligado).
  - `uGrain` (`float`): intensidade do film grain.
- **Exportação standalone automática**: [codeExport.ts](./codeExport.ts) lê `item.fragment` e gera o componente React/Next.js + Tailwind pronto para copiar e colar sem dependências.

---

## 4. Acervo Atual (32 Shaders — Evitar Duplicatas)

| # | ID | Nome | Família / Conceito |
|---|---|---|---|
| 01 | `light-slit` | Light Slit | Horizonte nítido com névoa subindo |
| 02 | `eclipse` | Eclipse | Arco luminoso inferior com corona |
| 03 | `eclipse-top` | Eclipse Top | Arco luminoso superior invertido |
| 04 | `orbital-ring` | Orbital Ring | Anel 3D inclinado com pulso especular |
| 05 | `fluted-glass` | Fluted Glass | Vidro vertical canelado refratando luz |
| 06 | `liquid-silk` | Liquid Silk | Seda/obsidiana fluida (domain-warped FBM) |
| 07 | `volumetric-rays` | Volumetric Rays | Feixes volumétricos cortando o preto |
| 08 | `waves-3d` | 3D Waves | Malha topográfica 3D (Canvas 2D) |
| 09 | `aurora-curtain` | Aurora Curtain | Cortinas verticais de aurora sedosa |
| 10 | `horizon-grid` | Horizon Grid | Grade arquitetônica infinita em perspectiva |
| 11 | `caustics-pool` | Caustics Pool | Filamentos de cáusticas em água escura |
| 12 | `prism-beam` | Prism Beam | Feixe diagonal com dispersão prismática |
| 13 | `event-vortex` | Event Vortex | Disco de acreção procedural giratório |
| 14 | `sonar-ripples` | Sonar Ripples | Anéis concêntricos pulsando do cursor |
| 15 | `magnetic-field` | Magnetic Field | Linhas de campo magnético dipolar |
| 16 | `starfield-warp` | Starfield Warp | Poeira cósmica e estrelas em paralaxe |
| 17 | `obsidian-caustics` | Obsidian Caustics | Cáusticas ultra-nítidas no preto absoluto |
| 18 | `gravitational-lens` | Gravitational Lens | Lente esférica escura + anel de Einstein |
| 19 | `ferrofluid-chrome` | Ferrofluid Chrome | Ferrofluido metálico em câmera lenta |
| 20 | `monochrome-prism` | Monochrome Prism | Prisma monocromático em 3 planos sutis |
| 21 | `mirror-horizon` | Mirror Horizon | Horizonte líquido espelhado sobre água escura |
| 22 | `carbon-ribbon` | Carbon Ribbon | Fita escultórica de carbono com rim-light |
| 23 | `cathedral-slit` | Cathedral Slit | Fenda vertical arquitetônica em monólito |
| 24 | `lunar-crescent` | Lunar Crescent | Borda crescente iluminada no vazio |
| 25 | `hero-crown` | Hero Crown | Spotlight superior de keynote focado em Hero H1 |
| 26 | `anamorphic-flare` | Anamorphic Flare | Flare horizontal cinematográfico para headers Hero |
| 27 | `dark-water-drops` | Dark Water Drops | Gotas especulares lentas no terço inferior do Hero |
| 28 | `brushed-titanium` | Brushed Titanium | Reflexo metálico anisotrópico estilo Apple Pro |
| 29 | `smoke-veil` | Smoke Veil | Véu laminar de fumaça retroiluminado em `#000000` |
| 30 | `optical-halo` | Optical Halo | Anel cáustico de lente óptica com reflexo duplo |
| 31 | `pulsar-jet` | Pulsar Jet | Jatos bipolares relativísticos + anel equatorial em `#000000` |
| 32 | `silk-moire` | Silk Moiré | Interferência óptica de seda estilo relojoaria de luxo |

---

## 5. Checklist para Adicionar Novos Shaders

1. Em [shaders.ts](./shaders.ts):
   - Adicionar o novo ID ao union `DarkBgId`.
   - Escrever o shader usando `` `${GLSL_HEADER} ...` ``, aplicando `applyGrain` e respeitando todos os uniforms.
   - Registrar o item em `DARK_SHADER_ITEMS` com `baseColor: "#000000"` e defaults calibrados.
2. Atualizar a contagem exibida em:
   - `components/home/CollectionShelves.tsx` (`LIVE_TOOLS` → `Dark Shaders (N)`).
   - `app/dark-shaders/page.tsx` (metadata `title`, `description` e prop `description` do `GeneratorShell`).
   - *(O `DarkShadersStudio.tsx` atualiza o contador e a navegação automaticamente via `DARK_SHADER_ITEMS.length`.)*
3. Rodar `npx tsc --noEmit` e `npm run lint` na pasta `backseasy/`.

---

## 6. Ideias Futuras (Para Próximas Levas)

- **Anamorphic Flare**: flare horizontal cinematográfico sutil cruzando uma fonte pontual no escuro.
- **Brushed Titanium**: reflexo anisotrópico metálico girando lentamente conforme o mouse.
- **Smoke Veil**: véu único de fumaça laminar ultra-fina iluminada por trás em `#000000`.
- **Optical Caustic Ring**: anel de refração de vidro óptico (estilo lupa/lente de câmera Leica).
- **Dark Water Drops**: gotas lentas criando ondas especulares isoladas sobre superfície preta espelhada.
- **Laser Horizon Scan**: varredura única ultrafina de luz prateada/gelo revelando relevo micro-arquitetônico.
