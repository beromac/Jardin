/* Ajuste le projet Android généré par « npx cap add android » : permission de notification (Android 13+). */
const fs = require('fs');
const path = require('path');
const manifest = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
let xml = fs.readFileSync(manifest, 'utf8');
if (!xml.includes('android.permission.POST_NOTIFICATIONS')) {
  xml = xml.replace('</manifest>', '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n</manifest>');
  fs.writeFileSync(manifest, xml);
  console.log('POST_NOTIFICATIONS ajouté au manifeste');
}

// Signature stable : toutes les versions de l'APK sont signées avec la même clé (android-overrides/app/potager.keystore),
// ce qui permet à Android d'installer une nouvelle version PAR-DESSUS l'ancienne sans perdre les données.
const gradle = path.join(__dirname, '..', 'android', 'app', 'build.gradle');
let g = fs.readFileSync(gradle, 'utf8');
if (!g.includes('potager.keystore')) {
  g += `
android {
    signingConfigs {
        debug {
            storeFile file('potager.keystore')
            storePassword 'android'
            keyAlias 'potager'
            keyPassword 'android'
        }
    }
}
`;
  fs.writeFileSync(gradle, g);
  console.log('Signature stable configurée');
}
