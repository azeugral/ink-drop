# Ink Drop Tattoo & Piercing: prévia LRGZ

Prévia em https://azeugral.github.io/ink-drop/ (noindex).

**v2 (03/12): modelo de estúdio**
- **Hero:** "INK" | "DROP" com a janela de gota da placa, passando por uma peça de cada um dos 9 integrantes. As fichas mostram o artista (com link para a página dele) e um destaque real de cada um. Embaixo vêm o título, os 2 botões e uma faixa correndo com 18 trabalhos da equipe, cada um levando à página do artista.
- **Uma página por integrante:** `botelho.html`, `tchek.html`, `du-bento.html`, `sorriso.html`, `bruno.html`, `rikito.html`, `nicolle.html`, `matias.html` e `aline.html`. Cada página tem:
  - retrato, bio, destaque e contatos;
  - "O que faz" (3 serviços com foto);
  - portfólio de 20 a 65 peças, com lightbox;
  - formulário próprio, que manda o link da foto escolhida como referência;
  - a equipe.

Material: `_ref/artistas/<ig>/` (grade de cada perfil, 1024 px), curadoria em `_ref/equipe.py`.
Gerar: `python tools/paginas.py` (ou `--sem-img` para só refazer o HTML). Imagens da home: `python tools/prep.py`.

## CONFIRMAR
- Botelho: o linktree do estúdio diz (19) 98946-2820, mas a bio dele diz (19) 99374-0218. O site usa o do linktree.
- Matias: está confirmado como residente pela bio, mas não tem WhatsApp. O pedido vai pelo Direct, e a página leva à agenda online dele (Bancada Ink).
- Du Bento: a bio diz "artista premiado", mas não diz qual prêmio. Por isso a página dele está sem destaque de prêmio.
- Tchek: "jurado no Jund-Ink" e "expositor no Tattoo Rock Araras" vêm de cartazes do perfil dele.
- Okarun do Bruno em Santos: 1º ou 2º lugar (Whipshading)?
- Textos de "O que faz" de cada artista: são a leitura do portfólio, não frases deles.
- "Desde 2022" na seção Estúdio.
