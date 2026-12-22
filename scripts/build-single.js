/* Produit potager-autonome.html : toute l'application dans UN seul fichier (aperçu sans APK). */
const fs = require('fs'), path = require('path');
const www = path.join(__dirname, '..', 'www');
let html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(www, 'css', 'style.css'), 'utf8');
html = html.replace(/<link rel="stylesheet" href="css\/style.css">/, () => `<style>\n${css}\n</style>`);
html = html.replace(/<script src="(js\/[^"]+)"><\/script>/g, (m, f) => `<script>\n${fs.readFileSync(path.join(www, f), 'utf8').replace(/<\/script>/g, '<\\/script>')}\n</script>`);
fs.writeFileSync(path.join(__dirname, '..', 'potager-autonome.html'), html);
console.log('potager-autonome.html', Math.round(html.length / 1024) + ' Ko');
