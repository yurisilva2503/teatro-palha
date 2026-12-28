<p align="center">
  <img src="assets/images/logo.png" alt="Logotipo do Grupo de Teatro Palha" width="148" height="148">
</p>

<h1 align="center">Grupo de Teatro Palha</h1>

<p align="center">
  Arte, cultura e formação na Amazônia desde 1980.<br>
  Portal institucional do grupo, em HTML, CSS e JavaScript.
</p>

<p align="center">
  <a href="https://www.grupodeteatropalha.com.br">Portal oficial</a>
  ·
  <a href="https://www.instagram.com/teatropalha/">Instagram</a>
  ·
  <a href="https://www.youtube.com/@grupodeteatropalhagtpa8956">YouTube</a>
</p>

<p align="center">
  <img src="assets/images/readme/inicio.png" alt="Página inicial do site do Grupo de Teatro Palha" width="920">
</p>

---

O **Grupo de Teatro Palha** nasceu em Belém, em 9 de setembro de 1980. É uma Organização da Sociedade Civil e Escola Livre de Formação em Arte e Cultura do Ministério da Cultura, integrante da Rede Nacional de Escolas Livres.

Este repositório guarda a versão estática do portal: história, repertório, agenda, registros do Tecendo Sonhos, acervo e transparência pública. As páginas abrem direto no navegador, sem build e sem banco de dados.

## O que tem no site

| Página | Arquivo | Conteúdo |
| --- | --- | --- |
| Início | [`index.html`](index.html) | Capa, história, projetos e destaques |
| Quem somos | [`quem-somos.html`](quem-somos.html) | Trajetória do grupo desde 1980 |
| Escola Livre | [`escola-livre.html`](escola-livre.html) | Formação em arte e cultura |
| Tecendo Sonhos | [`tecendo-sonhos.html`](tecendo-sonhos.html) | Projeto nas escolas do Pará |
| Tortura que ela não atura | [`tortura.html`](tortura.html) | Projeto sobre violência contra a mulher |
| Espetáculos | [`espetaculos.html`](espetaculos.html) | Repertório de mais de 40 anos |
| Agenda cultural | [`agenda.html`](agenda.html) | Próximos encontros e lançamentos |
| Em cena | [`em-cena.html`](em-cena.html) | Relatos dos dias nas escolas |
| Acervo | [`acervo.html`](acervo.html) | Entrada para clipagem, vídeos e fotos |
| Clipagem | [`clipagem.html`](clipagem.html) | Matérias e recortes de imprensa |
| Vídeos | [`videos.html`](videos.html) | Registros em movimento |
| Fotografias | [`fotografias.html`](fotografias.html) | Galeria do grupo |
| Contato | [`contato.html`](contato.html) | WhatsApp, e-mail e redes |
| Transparência | [`transparencia.html`](transparencia.html) | Termos e editais |
| Termos | [`termos.html`](termos.html) | Documentos do Termo de Colaboração |
| Editais | [`editais.html`](editais.html) | Chamadas e credenciamento |

Os registros de cada escola ficam em páginas próprias: [Placidia Cardoso](em-cena-placidia.html), [Augusto Montenegro](em-cena-augusto-montenegro.html), [Mário Barbosa](em-cena-mario-barbosa.html) e [Mestra Idalina](em-cena-idalina.html).

[`projetos.html`](projetos.html) redireciona para o Tecendo Sonhos.

## Como abrir

Na pasta do site:

```bash
python3 -m http.server 4173
```

Depois acesse [http://127.0.0.1:4173/](http://127.0.0.1:4173/).

As fontes ARP Display e Poppins ficam em `assets/fonts/`. O layout usa Tailwind e DaisyUI via CDN, então a primeira abertura pede conexão com a internet.

## Onde editar o conteúdo

| O quê | Onde |
| --- | --- |
| Eventos da agenda | [`js/agenda-data.js`](js/agenda-data.js) |
| Cards de Em cena | [`js/posts-data.js`](js/posts-data.js) |
| PDFs de termos e editais | [`assets/docs/`](assets/docs/) |
| Fotos locais | [`assets/images/`](assets/images/) |
| Clipagem | [`assets/images/clipagem/`](assets/images/clipagem/) |
| Galeria | [`assets/images/fotos/`](assets/images/fotos/) |

A agenda lê a lista de eventos, monta o calendário e liga cada escola ao relato correspondente. Para incluir um lançamento, acrescente um item em `events` com data, horário, local e cidade.

## Estrutura

```text
site/
├── index.html              página inicial
├── *.html                  páginas internas
├── js/
│   ├── agenda-data.js      eventos da agenda
│   ├── agenda.js           calendário
│   ├── posts-data.js       relatos de Em cena
│   ├── posts.js            listagem dos relatos
│   ├── nav.js              menu e cabeçalho
│   ├── team.js             faixa da equipe
│   └── reveal.js           entrada suave das seções
└── assets/
    ├── fonts/              ARP Display e Poppins
    ├── images/             logo, fotos e galerias
    ├── svg/                ondas e ornamentos
    └── docs/               PDFs de transparência
```

## Direção de arte

- Fundo `#FFF7EC`, texto `#111111`, ação `#FFA948`, profundidade `#3E2924`
- Títulos em ARP Display, texto e interface em Poppins
- Fotografias reais do grupo e das ações nas escolas

A logo circular do palhaço fica em [`assets/images/logo.png`](assets/images/logo.png).

## Contato

- WhatsApp: [(91) 98415-5202](https://wa.me/5591984155202) · [(91) 98941-9117](https://wa.me/5591989419117)
- E-mail: [gtpagrupodeteatropalha@gmail.com](mailto:gtpagrupodeteatropalha@gmail.com)
- Cidade: Belém-PA
- Instagram: [@teatropalha](https://www.instagram.com/teatropalha/)

<p align="center">
  <img src="assets/images/logo.png" alt="" width="56" height="56"><br>
  <sub>© 2026 Grupo de Teatro Palha · Belém-PA</sub>
</p>
