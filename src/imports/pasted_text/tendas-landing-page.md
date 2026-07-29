Atue como um Diretor de Arte UI/UX Sênior e Lead Front-End Engineer especializado em projetos de alto luxo e presença digital corporativa (nível agências de alcance global como Fantasy, Instrument ou Work & Co). 

Sua missão é projetar e codificar uma Landing Page Interativa e de Alto Padrão para o "Tendas" — um complexo sofisticado que une restaurante de alta gastronomia, espaço premium para locação e centro de eventos corporativos e sociais.

O resultado final deve fugir de qualquer clichê de IA ou templates genéricos do WordPress/Elementor. Buscamos uma estética refinada, moderna, orgânica e memorável, com microrreações ao ponteiro do mouse, tipografia monumental e elementos tridimensionais (3D) sutis e performáticos.

---

### 1. GUIDELINES DE DESIGN SYSTEM & ESTÉTICA VISUAL

- Palette & Atmospheric Lighting:
  - Deep Dark Base: Charcoal Mineral (`#0D0D0E`), Obsidian (`#121316`)
  - Warm Neutral Surfaces: Warm Cream (`#F5F3EF`), Muted Linen (`#E8E4DD`)
  - Accent / Metallic: Champagne Warm Gold (`#D4AF37` / `#C5A059`) para detalhes pontuais de luz e interatividade (sem ser exagerado).
  - Contrast & Text: Pure Off-White (`#FAFAFA`) para headings e Muted Zinc (`#A1A1AA`) para body text.

- Tipografia Premium (Google Fonts / Custom):
  - Títulos/Headings: Display Serif Editorial sofisticada (Ex: *Playfair Display*, *Cormorant Garamond* ou *Syne*).
  - Corpo de texto/UI: Sans-serif ultra limpa, legível e geométrica (Ex: *Plus Jakarta Sans*, *Inter* ou *Sora*).

- Efeitos 3D & Microinterações Elegantes (Futurista e Sutil):
  - Hero Section 3D: Implemente um canvas 3D usando Three.js / React Three Fiber com um shader de partículas de luz suave flutuando em profundidade (efeito de poeira dourada/atmosférica ao mover o mouse) ou uma forma orgânica/fluida abstrata com iluminação reflexiva de luxo.
  - Tilt Cards 3D: Nas seções "O Espaço" e "Eventos", aplique um efeito de inclinação 3D leve (`transform: perspective(1000px) rotateX(...) rotateY(...)`) ao passar o mouse sobre os cards.
  - Depth Glassmorphism: Utilização de iluminação traseira (glow), bordas sutis com gradiente metálico de 1px e efeito de vidro fosco (`backdrop-blur-md bg-white/5 border-white/10`).
  - Cursor Customizado: Um anel magnético minimalista que reage e expande suavemente sobre botões e elementos clicáveis.

---

### 2. ESTRUTURA EDITORIAL E ARQUITETURA DE PÁGINA

Construa a landing page com as seguintes seções estrategicamente ordenadas para maximizar a conversão e o desejo visual:

1. Navigation Bar (Sticky Floating Glass):
   - Logo minimalista do "Tendas".
   - Links rápidos: O Conceito, O Espaço, Gastronomia, Eventos, Galeria, Contato.
   - CTA em destaque: "Solicitar Reserva / Orçamento" (Com animação de brilho no hover).

2. Hero Section (Atmosférico & Impactante):
   - Título Monumental: "Onde momentos inesquecíveis ganham espaço e sabor."
   - Subtítulo: "Uma experiência gastronômica singular aliada a um ambiente sofisticado para celebrar suas melhores memórias e eventos exclusivos."
   - Background Interativo 3D: Partículas em movimento sutil responsivas ao mouse.
   - Dual CTAs: [Agendar Evento no Tendas] (Principal) e [Conhecer o Restaurante] (Outline Elegante).

3. Manifesto & Sobre (Storytelling Humano):
   - Layout de revista editorial. Texto marcante sem jargões corporativos vazios, focado em transmitir hospitalidade, arquitetura pensada, conforto térmico/acústico e requinte local.

4. O Espaço (Interactive Architectural Grid):
   - Grid dinâmico apresentando os ambientes: Área Externa / Lounge Acolhedor / Salão Principal / Área Vip.
   - Cards com parallax em imagens e informações detalhadas sobre capacidade, iluminação e versatilidade de layout.

5. A Gastronomia (Restaurante):
   - Apresentação visual da cozinha. Destaque para pratos autorais, seleção de bebidas e atmosfera aconchegante para jantares ou encontros.
   - Menu em destaque/Preview interativo com tabs (Entradas, Pratos Principais, Carta de Drinks).

6. Eventos Sob Medida (Social & Corporativo):
   - Seção dividida estrategicamente em dois pilares:
     - Casamentos, Aniversários e Celebrações Sociais.
     - Convenções, Reuniões Corporativas e Lançamentos.
   - Destaque para infraestrutura completa (som, climatização, equipe de apoio, privacidade).

7. Galeria Imersiva (Masonry Grid com Lightbox):
   - Composição de fotos amplas do local em alta definição com hover suave de zoom e efeito de profundidade.

8. Prova Social & Avaliações:
   - Slider minimalista ou grid de depoimentos com citações reais de clientes corporativos e convidados, transmitindo máxima credibilidade.

9. Localização & Reservas (CTA de Conversão Direta):
   - Mapa customizado em tom escuro (Dark Mode Maps).
   - Informações diretas: Endereço completo, Horários de funcionamento, Telefone.
   - Botão direto para integração com WhatsApp de Atendimento / Reservas.
   - Formulário limpo e elegante para pedido de orçamento de eventos.

10. Footer Premium:
    - Assinatura da marca, links de navegação, política de privacidade, redes sociais com ícones minimalistas e aviso de copyright profissional.

---

### 3. REQUISITOS TÉCNICOS & CÓDIGO (SE APLICÁVEL)

- Estrutura em HTML5 Semântico, CSS/Tailwind CSS e JavaScript (ou Next.js / React se for gerar código).
- Animações via Framer Motion ou CSS Transitions puras (scroll reveal `fade-up`, `staggered children`, transições de página sem travamentos).
- Código 100% responsivo (Mobile-first, testado para telas de 320px a 4K).
- Textos totalmente em português do Brasil, utilizando pontuação impecável, tom acolhedor, profissional e focado em SEO Local (termos de busca para gastronomia, locação de espaço e eventos na cidade).

Por favor, apresente a solução estruturada com o código completo/layout e todos os textos institucionais prontos para uso real.