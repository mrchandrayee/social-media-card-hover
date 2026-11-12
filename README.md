# Social Media Card Hover

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/social-media-card-hover/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 12.4-second screen recording.

## What is visible in the video

The tutorial is titled **Social Media Card Hover — Using HTML CSS JS**. The preview contains three dark cards arranged horizontally:

- Instagram — Followers: 625K — Follow me
- GitHub — Followers: 25K — Follow me
- LinkedIn — Connections: 10K — Connect

The cards use brand-style icons and a dark background. As the pointer moves over each card, a colored glow/highlight appears (Instagram pink/orange/purple, GitHub grey, LinkedIn blue).

The visible HTML code panel includes these exact readable fragments:

```html
<div id="cards">
  <div class="card">
    <div class="card_content">
      <i class="fa-brands fa-instagram"></i>
      <h2>Instagram</h2>
      <p>Followers : <span>625K</span></p>
      <a href="#">
        <i class="fa-solid fa-link"></i>
        <span>Follow me</span>
      </a>
    </div>
  </div>
</div>
```

## Implemented

- Three social profile cards with Instagram, GitHub and LinkedIn vector icons.
- Brand-specific radial glow on hover.
- Lift, scale and shadow hover animation.
- Touch/click selection for mobile.
- Keyboard focus support through card links.
- Like, Save and Share footer actions.
- Responsive layout and reduced-motion support.
- No external dependencies or icon CDN required.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
social-media-card-hover/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The HTML fragment above is transcribed from the readable video frame. The full original CSS and JavaScript are not legible in the recording; their behavior has been recreated as a complete runnable implementation.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
