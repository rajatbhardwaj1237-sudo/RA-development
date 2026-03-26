const fs = require('fs');
const path = require('path');

const baseDir = `c:\\Users\\acer pc\\OneDrive\\Desktop\\RA development`;

const img_web = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80';
const img_auto = 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80';
const img_shop = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80';
const img_dash = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80';
const img_api = 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80';
const img_seo = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80';
const img_prop = 'https://images.unsplash.com/photo-1560518883-ce09059eeefa?auto=format&fit=crop&w=600&q=80';
const img_rest = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80';
const img_lead = 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80';
const img_ayur = 'https://images.unsplash.com/photo-1545243424-0ce743321e11?auto=format&fit=crop&w=600&q=80';
const img_shoe = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80';
const img_speed = 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80';
const img_secure = 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=400&q=80';
const img_mobile = 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80';
const img_support = 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=80';

// 1. INDEX.HTML
let indexFile = path.join(baseDir, 'index.html');
let indexHtml = fs.readFileSync(indexFile, 'utf8');

indexHtml = indexHtml.replace('<div class="card-icon">🌐</div>', `<div class="card-icon" style="padding:0;overflow:hidden"><img src="${img_web}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
indexHtml = indexHtml.replace('<div class="card-icon">⚙️</div>', `<div class="card-icon" style="padding:0;overflow:hidden"><img src="${img_auto}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
indexHtml = indexHtml.replace('<div class="card-icon">🛒</div>', `<div class="card-icon" style="padding:0;overflow:hidden"><img src="${img_shop}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
indexHtml = indexHtml.replace('<div class="card-icon">📊</div>', `<div class="card-icon" style="padding:0;overflow:hidden"><img src="${img_dash}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
indexHtml = indexHtml.replace('<div class="card-icon">🔗</div>', `<div class="card-icon" style="padding:0;overflow:hidden"><img src="${img_api}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
indexHtml = indexHtml.replace('<div class="card-icon">🚀</div>', `<div class="card-icon" style="padding:0;overflow:hidden"><img src="${img_seo}" style="width:100%;height:100%;object-fit:cover;" /></div>`);

indexHtml = indexHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#1e1b4b,#312e81);">🛍️</div>', `<img class="project-thumb" src="${img_shop}" />`);
indexHtml = indexHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#0c1445,#1e3a5f);">📊</div>', `<img class="project-thumb" src="${img_dash}" />`);
indexHtml = indexHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#1a0533,#3b0764);">⚡</div>', `<img class="project-thumb" src="${img_prop}" />`);

fs.writeFileSync(indexFile, indexHtml, 'utf8');

// 2. SERVICES.HTML
let servicesFile = path.join(baseDir, 'services.html');
let servicesHtml = fs.readFileSync(servicesFile, 'utf8');

servicesHtml = servicesHtml.replace('style="background:linear-gradient(135deg,#0f1117,#1e1b4b);">🌐', `style="background:linear-gradient(135deg,#0f1117,#1e1b4b);">\n        <img src="${img_web}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;opacity:0.6;" />`);
servicesHtml = servicesHtml.replace('>⚙️</div>', `><img src="${img_auto}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" /></div>`);
servicesHtml = servicesHtml.replace('>🛒</div>', `><img src="${img_shop}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" /></div>`);
servicesHtml = servicesHtml.replace('>📊</div>', `><img src="${img_dash}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" /></div>`);
servicesHtml = servicesHtml.replace('>🔗</div>', `><img src="${img_api}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" /></div>`);

servicesHtml = servicesHtml.replace('<div class="card-icon" style="margin:0 auto 16px;">⚡</div>', `<div class="card-icon" style="margin:0 auto 16px;padding:0;overflow:hidden;"><img src="${img_speed}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
servicesHtml = servicesHtml.replace('<div class="card-icon" style="margin:0 auto 16px;">🔒</div>', `<div class="card-icon" style="margin:0 auto 16px;padding:0;overflow:hidden;"><img src="${img_secure}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
servicesHtml = servicesHtml.replace('<div class="card-icon" style="margin:0 auto 16px;">📱</div>', `<div class="card-icon" style="margin:0 auto 16px;padding:0;overflow:hidden;"><img src="${img_mobile}" style="width:100%;height:100%;object-fit:cover;" /></div>`);
servicesHtml = servicesHtml.replace('<div class="card-icon" style="margin:0 auto 16px;">🤝</div>', `<div class="card-icon" style="margin:0 auto 16px;padding:0;overflow:hidden;"><img src="${img_support}" style="width:100%;height:100%;object-fit:cover;" /></div>`);

fs.writeFileSync(servicesFile, servicesHtml, 'utf8');

// 3. PROJECTS.HTML
let projectsFile = path.join(baseDir, 'projects.html');
let projectsHtml = fs.readFileSync(projectsFile, 'utf8');

projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#0c1445,#1e3a5f);">📊</div>', `<img class="project-thumb" src="${img_dash}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#1a0533,#3b0764);">🏠</div>', `<img class="project-thumb" src="${img_prop}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#0d1f0d,#1a3d1a);">⚙️</div>', `<img class="project-thumb" src="${img_auto}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#1e1b4b,#312e81);">🛍️</div>', `<img class="project-thumb" src="${img_shop}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#1a0a0e,#3b0d1e);">🍽️</div>', `<img class="project-thumb" src="${img_rest}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#0a1520,#0d2840);">📧</div>', `<img class="project-thumb" src="${img_lead}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#0d1a0a,#1f3d14);">🌱</div>', `<img class="project-thumb" src="${img_ayur}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#0d0d1a,#1a1a3d);">📈</div>', `<img class="project-thumb" src="${img_seo}" />`);
projectsHtml = projectsHtml.replace('<div class="project-thumb-placeholder" style="background:linear-gradient(135deg,#1a0a00,#3d1f00);">👟</div>', `<img class="project-thumb" src="${img_shoe}" />`);

fs.writeFileSync(projectsFile, projectsHtml, 'utf8');
console.log("Image replacement successful!");
