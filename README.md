# VIP Guard + Tienda

**Un bot que gestiona tu canal VIP y tu tienda de Telegram, con un panel para llevarlo todo.**

![Resumen del canal VIP con miembros, ingresos y próximos vencimientos](docs/capturas/panel.webp)

| Estado | Dónde funciona | Hecho con |
| --- | --- | --- |
| 👌🏼 Hecho y funcionando | Telegram (bot y MiniApp) y panel web en móvil y escritorio | Next.js, TypeScript, PostgreSQL, Supabase y Tailwind CSS |

La idea de este proyecto es quitar de en medio el trabajo repetitivo de gestionar un canal VIP y una tienda en Telegram. En vez de estar mirando quién ha pagado, a quién le caduca el acceso y qué productos quedan, tienes un bot y un panel donde centralizarlo todo.

El bot se encarga de los accesos, las renovaciones y los avisos; desde el panel puedes gestionar miembros, planes, productos y ventas. Los pagos se siguen registrando manualmente, no hay una pasarela que cobre sola.

Gestión de un canal VIP de pago y una tienda dentro de Telegram. El bot coordina accesos y avisos; el panel reúne miembros, planes, productos, ventas y clientes.

Los pagos se registran manualmente. Para configurar la primera publicación, consulta [la guía de puesta en marcha](docs/PUESTA_EN_MARCHA.md).

[Así se ve](#así-se-ve) · [Por dónde empezaría](#por-dónde-empezaría) · [Cómo funciona](#cómo-funciona) · [Arrancarlo y hacer las comprobaciones](#arrancarlo-y-hacer-las-comprobaciones) · [Cómo está organizado](#cómo-está-organizado)

## Así se ve

**La tienda en Telegram**

<img src="docs/capturas/mini-tienda.webp" alt="MiniApp con el catálogo, ofertas y precios VIP" width="300">

**El acceso VIP**

<img src="docs/capturas/mini-vip.webp" alt="MiniApp con los días que quedan y los planes" width="300">

**Productos**

![Productos con su estado editable desde la lista](docs/capturas/productos.webp)

**Ventas**

![Registro de una venta y resumen del mes](docs/capturas/ventas.webp)

**Planes**

![Planes con precio de alta y de renovación](docs/capturas/planes.webp)

**Informes**

![Informe mensual con métodos de pago y mejores clientes](docs/capturas/informes.webp)

*Capturas en local con Telegram simulado y una tienda de ejemplo; ni los clientes ni los cobros son reales.*

## Por dónde empezaría

Para entender el panel, yo haría el ciclo entero con un miembro de prueba: revisar su acceso, apuntar una renovación ficticia y comprobar qué queda reflejado. La tienda tiene su propio recorrido para consultar productos y organizar las ventas.

## Cómo funciona

### Un cliente entra al VIP
1. Abre el bot y pulsa **Iniciar**. Ve la bienvenida y los botones **🛍️ Ver tienda**, **👑 VIP** y **ℹ️ Ayuda**.
2. En **VIP** ve los planes con su precio: de **alta** si es su primera vez y de **renovación** si ya fue VIP.
3. Elige uno y se abre **tu chat** con un mensaje ya escrito, del tipo *«¡Hola! Quiero el plan VIP 1 mes (25 €)»*. A ti te llega además un aviso del bot.
4. Te paga por Bizum o PayPal. Abres su ficha en el panel y pulsas **Registrar pago**: eliges plan y método, y el importe se rellena solo.
5. El bot le manda al momento **«✅ ¡Ya eres VIP!»** con el botón **Entrar al canal**.
6. El enlace del canal pide **solicitar unirse**, y el bot solo acepta a quien tiene VIP activo. Aunque el enlace se comparta, no sirve a quien no ha pagado.
7. Recibe un aviso antes de caducar, con la antelación que elijas, con botones para renovar.
8. **A la hora exacta** en que termina, el bot le saca del canal (con un margen de 1 minuto) y le manda la oferta para volver.

Renovar **suma los días** a los que le quedan. Si ya había caducado, cuentan desde ese momento.

### Un cliente quiere algo de la tienda
1. Abre la tienda desde el botón del bot.
2. Ve los productos por categorías, con ofertas (precio tachado y «Termina en…»), etiquetas como RESERVADO, VENDIDO o Pieza única, y su **precio VIP** si lo es. Si no es VIP ve *«👑 VIP: 18 € · Hazte VIP»*.
3. Pulsa **Me interesa** y se abre tu chat con el mensaje ya escrito **con los datos de ese producto**: *«¡Hola! 😊 Me interesa tu Camiseta pintada a mano (talla S) en Coral de 19 €. ¿Sigue disponible?»*. Nunca puede salir otro producto.
4. A ti te llega un aviso del bot con quién es, si es VIP y cuántas compras lleva. El interés queda guardado en **Tienda → Intereses**.
5. Cuando cerráis la venta, la registras en **Ventas**. Si es pieza única, pasa sola a **VENDIDO**, se ve así unos días y luego desaparece.

### Todo es editable desde el panel
- **Textos del bot** y **Textos de la tienda**: cada mensaje con variables (`{nombre}`, `{dias_restantes}`, `{producto}`…), vista previa y botón para restaurar el original.
- **Planes**: duración, precio de alta y precio de renovación.
- **Descuento VIP general**, precio VIP por producto y días que se ve el sello VENDIDO.
- **Canal y bot**: conectar el bot, elegir el canal, autoexpulsión, avisos, tu Telegram para recibir avisos y el programador.

### Clientes (CRM)
Cada persona tiene una ficha con su VIP (días restantes e historial), pagos, compras, total gastado, intereses, notas y etiquetas. Hay un ranking por gasto y exportación a **Excel**. En **Informes** tienes el resumen del mes, que se puede guardar como **PDF**.

---

## Arrancarlo y hacer las comprobaciones

```bash
npm ci                 # instalar
npm run check          # lint + tipos + tests + pruebas SQL + build (todo)
npm test               # tests unitarios
npm run test:sql       # prueba la base de datos en un Postgres temporal
npm run local:stack    # entorno local completo (Postgres + Supabase y Telegram simulados)
npm run local:dev      # la app contra ese entorno → http://localhost:3000
npm run zip:clean      # ZIP limpio para compartir (solo archivos de git)
```

Para el entorno local hacen falta Node 22, `postgresql@16` y `postgrest` de Homebrew. La contraseña del panel local es `local-admin-1234`, y la tienda se abre en el navegador con una usuaria de prueba.

## Cómo está organizado

```
app/                    Páginas y API (Next.js 15, App Router)
  (miniapp)/            La tienda que se abre dentro de Telegram
  admin/(panel)/vip     Panel VIP Guard
  admin/(panel)/tienda  Panel Tienda
  admin/(panel)/clientes, informes
  api/telegram/webhook  Bot
  api/cron/tick         Programador (cada minuto)
  api/shop/*            API de la MiniApp (autenticada con initData de Telegram)
  api/admin/*           Subida de fotos, buscador de clientes, exportaciones
modules/                Lógica de negocio, separada por dominio
  core/ auth/ texts/ settings/ telegram/ customers/ vip/ shop/ admin/ exports/
components/             Interfaz (ui/, admin/, miniapp/)
supabase/migrations/    Esquema de base de datos
supabase/tests/         Pruebas SQL
scripts/                Entorno local, pruebas SQL, ZIP limpio
```

Más detalle en [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md). Las decisiones de producto están en [docs/REWORK_PLAN.md](docs/REWORK_PLAN.md).
