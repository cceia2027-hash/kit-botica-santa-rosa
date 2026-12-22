# Pide tu Kit Verano Protegido

Página de una sola pantalla para que los clientes de Botica Santa Rosa consulten el total de un kit y preparen su pedido por WhatsApp. Funciona en el navegador y no guarda datos.

## Abrir la página

Abre `index.html` en un navegador moderno. No requiere instalación, servidor ni librerías externas.

## Cambiar precios y contenido

Todos los datos editables están al inicio de `script.js`, dentro del objeto `CONFIG`:

- `kitPrice`: precio de cada kit.
- `kitContents`: lista de productos que trae el kit.
- `separatePrice`: precio referencial de los productos por separado; el ahorro se calcula automáticamente.
- `shipping.surco.price` y `shipping.surco.freeFrom`: costo de envío a Santiago de Surco y monto desde el que es gratis.
- `shipping.otherDistricts`: distritos adicionales y su precio de envío.
- `whatsappNumber`: número de WhatsApp en formato internacional, sin `+` ni espacios.

Escribe los precios como números, sin `S/`. Por ejemplo, `kitPrice: 79.90`. Si agregas un distrito a `otherDistricts`, aparecerá automáticamente en la lista de Delivery.
