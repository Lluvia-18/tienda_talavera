# Tienda Talavera AR - Dolores Hidalgo

Aplicación Flutter de comercio electrónico para artesanías de Dolores Hidalgo. Incluye catálogo, búsqueda y categorías, carrito persistente, cupones, checkout simulado, cuentas locales, favoritos y visualización 3D/AR de productos compatibles.

**Autora:** Lluvia Villanueva - GitHub: [Lluvia-18](https://github.com/Lluvia-18)

> Proyecto académico: los pagos y las cuentas son simulados. No procesa dinero real.

## Aplicación terminada

La pantalla principal presenta el catálogo de productos, filtros por categoría, búsqueda y acceso a carrito y perfil. Los productos con el icono de cubo disponen de visor 3D y, en un teléfono compatible, experiencia AR.

<p align="center">
  <img src="docs/images/tdd/app-final.png" alt="Tienda Talavera ejecutándose en Android" width="360">
</p>

## Funcionalidades

- Catálogo de artesanías con búsqueda, categorías y filtro de productos AR.
- Carrito con límite por existencias, máximo de 10 unidades y persistencia local.
- Envío gratuito desde $800 y cupones `DOLORES10` y `TALAVERA15`.
- Validación de nombre, correo, contraseña, dirección, código postal y teléfono.
- Validación Luhn, detección de marca, vigencia y CVV sin almacenar la tarjeta.
- Pasarela simulada con idempotencia para impedir cobros dobles.
- Revalidación de precio y existencias antes de confirmar una compra.
- Registro, inicio de sesión, bloqueo tras intentos fallidos, favoritos y perfil.
- Visor 3D en emulador y realidad aumentada en teléfonos Android compatibles con ARCore.

## Arquitectura

```text
lib/
├── dominio/       # Reglas puras: dinero, carrito, tarjeta, checkout y contratos
├── datos/         # Catálogo, almacenamiento, autenticación y pasarela simulada
├── presentacion/  # Pantallas y ViewModels
├── dependencias.dart
└── main.dart
```

Las reglas de negocio permanecen separadas de Flutter y de los adaptadores. Esto permite probar dinero, inventario, seguridad, pagos y cuentas sin depender de la interfaz.

## Resultado final

| Grupo | Cobertura principal | Pruebas |
| --- | --- | ---: |
| Dominio | Dinero, producto, carrito, validadores y tarjeta | 24 |
| Servicios | Pasarela, checkout, autenticación y seguridad | 22 |
| ViewModels | Catálogo, carrito, sesión y pago | 14 |
| **Total** |  | **60 aprobadas** |

## Desarrollo dirigido por pruebas

Cada ciclo muestra una fase roja real en una copia aislada de evidencia y una fase verde con la implementación restaurada. El proyecto terminado nunca se dejó en estado de fallo.

### Ciclo 1 - Dinero y producto

Comprueba formato de pesos, IVA incluido, porcentajes redondeados al centavo y que únicamente una URL HTTPS se considere modelo 3D válido.

#### Fase roja

![Dinero y producto en fase roja](docs/images/tdd/01-dinero-producto-roja.png)

#### Fase verde

![Dinero y producto en fase verde](docs/images/tdd/01-dinero-producto-verde.png)

### Ciclo 2 - Carrito e inventario

Verifica subtotal, existencias, límite por producto, envío gratuito, cupones, restauración segura y persistencia mínima de identificador y cantidad.

#### Fase roja

![Carrito en fase roja](docs/images/tdd/02-carrito-roja.png)

#### Fase verde

![Carrito en fase verde](docs/images/tdd/02-carrito-verde.png)

### Ciclo 3 - Validaciones y datos personales

Cubre correo, contraseña, código postal, teléfono y reglas usadas por dirección y usuario.

#### Fase roja

![Validaciones en fase roja](docs/images/tdd/03-validaciones-roja.png)

#### Fase verde

![Validaciones en fase verde](docs/images/tdd/03-validaciones-verde.png)

### Ciclo 4 - Tarjeta y reglas PCI

Prueba Luhn, espacios, marcas, vigencia mensual, CVV de tres o cuatro dígitos y ocultamiento del número en `toString`.

#### Fase roja

![Tarjeta en fase roja](docs/images/tdd/04-tarjeta-roja.png)

#### Fase verde

![Tarjeta en fase verde](docs/images/tdd/04-tarjeta-verde.png)

### Ciclo 5 - Pasarela e idempotencia

Valida pagos aprobados y rechazados, una sola operación para la misma clave y operaciones independientes para claves distintas.

#### Fase roja

![Pasarela en fase roja](docs/images/tdd/05-pasarela-idempotencia-roja.png)

#### Fase verde

![Pasarela en fase verde](docs/images/tdd/05-pasarela-idempotencia-verde.png)

### Ciclo 6 - Checkout y revalidación

Comprueba compra exitosa, rechazo sin alterar inventario, cambio de precio antes del cobro, tarjeta inválida, carrito vacío y dirección incorrecta.

#### Fase roja

![Checkout en fase roja](docs/images/tdd/06-checkout-roja.png)

#### Fase verde

![Checkout en fase verde](docs/images/tdd/06-checkout-verde.png)

### Ciclo 7 - Autenticación y seguridad

Incluye registro, inicio y cierre de sesión, correo duplicado, contraseña débil, errores genéricos, bloqueo tras cinco fallos, token inválido y actualización de perfil.

#### Fase roja

![Autenticación en fase roja](docs/images/tdd/07-autenticacion-roja.png)

#### Fase verde

![Autenticación en fase verde](docs/images/tdd/07-autenticacion-verde.png)

### Ciclo 8 - ViewModels

Verifica filtros combinados, búsqueda sin distinguir mayúsculas, persistencia del carrito, errores de sesión, favoritos, pasos del checkout, reutilización de idempotencia y protección contra doble toque.

#### Fase roja

![ViewModels en fase roja](docs/images/tdd/08-viewmodels-roja.png)

#### Fase verde

![ViewModels en fase verde](docs/images/tdd/08-viewmodels-verde.png)

## Ejecución completa: 60 pruebas

![Ejecución completa de las 60 pruebas](docs/images/tdd/09-pruebas-completas-60.png)

## Ejecutar el proyecto

Con un emulador o teléfono conectado:

```powershell
cd C:\flutter_proyectos\lluvia\tienda_talavera
flutter pub get
flutter analyze
flutter test
flutter run
```

No necesita servidor ni Firebase.

## Datos de demostración

- Tarjeta aprobada: `4242 4242 4242 4242`, cualquier fecha futura y CVV `123`.
- Tarjeta rechazada: `4000 0000 0000 0002`.
- Cupones: `DOLORES10` y `TALAVERA15`.
- El jarrón y el caballito incluyen el botón **Ver en tu espacio**.

## Realidad aumentada

En el emulador se puede utilizar el visor 3D. La experiencia AR real requiere un teléfono físico compatible con ARCore en Android o un iPhone compatible. Los modelos incluidos son recursos de demostración descargados por Internet; una publicación comercial debe utilizar modelos propios y revisar sus licencias.

## Seguridad y límites

- La tarjeta se valida en memoria y nunca se guarda.
- Las contraseñas no se almacenan en texto plano.
- Los mensajes de autenticación evitan revelar si una cuenta existe.
- La pasarela y las cuentas son simulaciones locales para aprendizaje.
- Una versión de producción debe mover autenticación, pagos, órdenes, inventario e idempotencia a servicios backend reales sobre HTTPS.
