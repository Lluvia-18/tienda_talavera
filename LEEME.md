# Talavera Dolores – tienda móvil con AR (Manual TDD, Desarrollo Móvil Integral UTNG)

Código del manual `Manual_TDD_TiendaTalaveraAR_Dolores`, sin servidor ni Firebase: funciona solo con Flutter.

1. Instala Flutter y conecta un emulador o teléfono.
2. Windows: doble clic a `preparar.bat` · Mac/Linux: `./preparar.sh`
   (crea android/ios, agrega permiso INTERNET, `flutter pub get` y `flutter test`).
3. `flutter run`

Probar: tarjeta 4242 4242 4242 4242 (aprobada), 4000 0000 0000 0002 (rechazada), cualquier fecha futura, CVV 123.
Cupones: DOLORES10, TALAVERA15. El jarrón y el caballo tienen modelo 3D (botón "Ver en tu espacio").

Notas: la AR real requiere teléfono físico con ARCore/iPhone; el emulador solo muestra el visor 3D.
Pasarela y cuentas son SIMULADAS (no procesan dinero). Los modelos 3D de ejemplo son de práctica y necesitan internet.
El manual no ejecutó este código Dart; si `flutter test` marca algo, habrá que corregirlo.
