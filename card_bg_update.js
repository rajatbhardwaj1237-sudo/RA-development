const fs = require('fs');
const path = require('path');

const indexFile = 'index.html';
let html = fs.readFileSync(indexFile, 'utf8');

const cardRegex = /<div class="card fade-in">\s*<div class="card-icon" style="padding:0;overflow:hidden"><img src="([^"]+)" style="width:100%;height:100%;object-fit:cover;" \/><\/div>\s*<h3>([^<]+)<\/h3>\s*<p>([^<]+)<\/p>\s*<a href="([^"]+)" style="([^"]+)">([^<]+)<\/a>\s*<\/div>/g;

let matchesCount = 0;
html = html.replace(cardRegex, (match, imgSrc, title, desc, linkHref, linkStyle, linkText) => {
    matchesCount++;
    return `<div class="card fade-in" style="min-height:360px;display:flex;flex-direction:column;justify-content:flex-end;padding:36px 32px;border:none;">
        <div class="card-bg"><img src="${imgSrc}" /></div>
        <div class="card-content">
          <h3 style="font-size:1.45rem;margin-bottom:12px;text-shadow:0 2px 14px rgba(0,0,0,0.9);letter-spacing:-0.5px;color:#fff;">${title}</h3>
          <p style="color:rgba(255,255,255,0.85);text-shadow:0 2px 10px rgba(0,0,0,1);line-height:1.65;margin-bottom:24px;font-size:0.95rem;">${desc}</p>
          <a href="${linkHref}" style="display:inline-flex;align-items:center;padding:10px 24px;background:rgba(255,255,255,0.08);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.15);border-radius:99px;color:#fff;font-size:0.85rem;font-weight:600;transition:all 0.3s ease;" onmouseover="this.style.background='rgba(124,58,237,0.9)';this.style.borderColor='rgba(124,58,237,1)';this.style.transform='translateY(-2px)'" onmouseout="this.style.background='rgba(255,255,255,0.08)';this.style.borderColor='rgba(255,255,255,0.15)';this.style.transform='translateY(0)'">${linkText}</a>
        </div>
      </div>`;
});

console.log(`Replaced ${matchesCount} cards in index.html`);
fs.writeFileSync(indexFile, html, 'utf8');

const cssFile = 'styles/main.css';
let css = fs.readFileSync(cssFile, 'utf8');

const newCSS = `

/* =============================================
   BACKGROUND CARDS
   ============================================= */
.card-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  border-radius: inherit;
}
.card-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}
.card-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, #08090d 15%, rgba(8,9,13,0.7) 45%, rgba(8,9,13,0.1) 100%);
  transition: background 0.5s ease;
}
.card:hover .card-bg img {
  transform: scale(1.12);
}
.card:hover .card-bg::after {
  background: linear-gradient(to top, #08090d 5%, rgba(8,9,13,0.5) 45%, rgba(124,58,237,0.25) 100%);
}
.card-content {
  position: relative;
  z-index: 1;
  transform: translateY(12px);
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.card:hover .card-content {
  transform: translateY(0);
}
`;

if (!css.includes('.card-bg {')) {
    css += newCSS;
    fs.writeFileSync(cssFile, css, 'utf8');
    console.log("Appended new CSS styles for background cards.");
} else {
    console.log("CSS already contains .card-bg styles.");
}
