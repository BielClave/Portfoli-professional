# Portfolio personal · Biel Clavé

Lloc web personal fet per a la pràctica **M0373_RA2_P2 – Projecte Web** del mòdul *Llenguatge de marques i sistemes de gestió d'informació* (CFGS ASIX).

El portfolio presenta qui sóc, la meva formació i experiència, una selecció de projectes del cicle, una galeria de captures i un formulari de contacte validat amb JavaScript.

## Enllaç al lloc publicat

🔗 https://USUARI.github.io/NOM-REPOSITORI/ *(substituir per l'adreça de GitHub Pages)*

## Pàgines

| Fitxer | Contingut |
|---|---|
| `index.html` | Inici: presentació breu i accés a les seccions |
| `sobre-mi.html` | Introducció, formació, experiència laboral i taula d'idiomes i certificacions |
| `projectes.html` | Selecció de projectes del cicle |
| `imatges.html` | Galeria de 6 imatges amb efecte en passar el ratolí |
| `contacte.html` | Formulari de contacte (demostratiu) amb validació |

## Estructura

```
portfolio-biel/
├── index.html
├── sobre-mi.html
├── projectes.html
├── imatges.html
├── contacte.html
├── css/
│   └── styles.css        ← full d'estils compartit
├── js/
│   ├── main.js           ← tema clar/fosc i menú mòbil
│   └── contacte.js       ← validació del formulari
├── imatges/
│   ├── perfil-biel.jpg
│   ├── projecte-gelida.jpg
│   └── galeria/          ← captura-1.jpg … captura-6.jpg
├── docs/
│   └── TREC-Biel-Clave.pdf
└── README.md
```

## Tecnologies i tècniques

- **HTML5 semàntic**: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `figcaption`.
- **CSS3** extern amb variables, **Flexbox** (capçalera, inici, projectes, galeria i contacte) i pseudoclasses `:hover`, `:focus`, `:focus-visible` i `:user-invalid`.
- **Responsive design** amb media queries a 768px (tauleta) i 480px (mòbil).
- **JavaScript**: menú desplegable, tema clar/fosc amb `localStorage` i validació del formulari.

## Com veure-ho en local

1. Descarregar o clonar el repositori.
2. Obrir `index.html` amb el navegador (o amb l'extensió *Live Server* de Visual Studio Code).

## Autor

Biel Clavé · CFGS ASIX · 2026
