'use strict';
// Prepara el proyecto: crea android/ios, agrega el permiso INTERNET (necesario para
// el visor 3D/AR) e instala dependencias. Es seguro repetirlo.
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const win = process.platform === 'win32';
const RAIZ = __dirname;
const correr = (args, fatal = true) => {
  console.log(`\n$ flutter ${args.join(' ')}`);
  const r = spawnSync('flutter', args, { cwd: RAIZ, stdio: 'inherit', shell: win });
  if (r.status !== 0 && fatal) { console.error('Falló: flutter ' + args.join(' ')); process.exit(1); }
};
if (spawnSync('flutter', ['--version'], { shell: win, stdio: 'ignore' }).status !== 0) {
  console.error('No encuentro "flutter" en el PATH. Instálalo: https://docs.flutter.dev/get-started/install');
  process.exit(1);
}
function leer(dir, out = {}) {
  if (!fs.existsSync(dir)) return out;
  for (const n of fs.readdirSync(dir)) {
    const p = path.join(dir, n);
    if (fs.statSync(p).isDirectory()) leer(p, out); else out[path.relative(RAIZ, p)] = fs.readFileSync(p);
  }
  return out;
}
// 1) flutter create sin pisar nuestro código
const respaldo = { ...leer(path.join(RAIZ, 'lib')), ...leer(path.join(RAIZ, 'test')) };
respaldo['pubspec.yaml'] = fs.readFileSync(path.join(RAIZ, 'pubspec.yaml'));
correr(['create', '--project-name', 'tienda_talavera', '--org', 'mx.edu.utng', '--platforms=android,ios', '.']);
for (const [rel, datos] of Object.entries(respaldo)) {
  fs.mkdirSync(path.dirname(path.join(RAIZ, rel)), { recursive: true });
  fs.writeFileSync(path.join(RAIZ, rel), datos);
}
const plantilla = path.join(RAIZ, 'test', 'widget_test.dart'); // prueba de ejemplo que no aplica
if (!respaldo[path.join('test', 'widget_test.dart')] && fs.existsSync(plantilla)) fs.unlinkSync(plantilla);
// 2) Permiso INTERNET en el manifiesto principal (el visor 3D es un WebView)
const man = path.join(RAIZ, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(man)) {
  let x = fs.readFileSync(man, 'utf8');
  if (!x.includes('android.permission.INTERNET')) {
    x = x.replace(/<application/, '<uses-permission android:name="android.permission.INTERNET"/>\n    <application');
    fs.writeFileSync(man, x);
  }
  console.log('AndroidManifest.xml: permiso INTERNET listo.');
}
// 3) Dependencias y pruebas
correr(['pub', 'get']);
console.log('\n== Pruebas (el código Dart del manual no se ejecutó al escribirlo) ==');
correr(['test'], false);
console.log('\nListo. Ejecuta:  flutter run   (AR real: solo en teléfono físico compatible)');
