// Edita aquí los precios y el contenido del kit.
const CONFIG = {
  kitPrice: 79.90,
  kitContents: [
    'Bloqueador FPS 50 x 200 ml',
    'Suero de rehidratación oral x 500 ml',
    'Repelente spray x 120 ml',
    'Gel de aloe vera x 200 g'
  ],
  separatePrice: 86.30,
  shipping: {
    surco: { label: 'Santiago de Surco', price: 5, freeFrom: 120 },
    otherDistricts: [
      { label: 'Barranco', price: 8 },
      { label: 'Chorrillos', price: 8 },
      { label: 'San Borja', price: 8 }
    ]
  },
  whatsappNumber: '51999999999'
};

const money = value => `S/ ${value.toFixed(2)}`;
const priceEl = document.querySelector('#kit-price');
const contentsEl = document.querySelector('#kit-contents');
const savingEl = document.querySelector('#saving-copy');
const quantityEl = document.querySelector('#quantity');
const districtEl = document.querySelector('#district');
const districtGroup = document.querySelector('#district-group');
const summaryEl = document.querySelector('#summary');
let currentOrder = null;

priceEl.textContent = money(CONFIG.kitPrice);
contentsEl.replaceChildren(...CONFIG.kitContents.map(item => {
  const li = document.createElement('li');
  li.textContent = item;
  return li;
}));
const savings = CONFIG.separatePrice - CONFIG.kitPrice;
savingEl.textContent = `Por separado: ${money(CONFIG.separatePrice)}. Ahorras: ${money(savings)}.`;

for (let count = 1; count <= 10; count += 1) {
  const option = document.createElement('option');
  option.value = String(count);
  option.textContent = String(count);
  quantityEl.append(option);
}
const districtOptions = [CONFIG.shipping.surco, ...CONFIG.shipping.otherDistricts];
districtEl.add(new Option('Selecciona tu distrito', ''));
districtOptions.forEach(district => districtEl.add(new Option(district.label, district.label)));

function selectedDelivery() {
  return document.querySelector('input[name="delivery"]:checked').value;
}

function updateDeliveryFields() {
  const isDelivery = selectedDelivery() === 'delivery';
  districtGroup.hidden = !isDelivery;
  districtEl.required = isDelivery;
  if (!isDelivery) districtEl.value = '';
  summaryEl.hidden = true;
  currentOrder = null;
}

document.querySelectorAll('input[name="delivery"]').forEach(input => input.addEventListener('change', updateDeliveryFields));
quantityEl.addEventListener('change', () => { summaryEl.hidden = true; currentOrder = null; });
districtEl.addEventListener('change', () => { summaryEl.hidden = true; currentOrder = null; });

document.querySelector('#view-order').addEventListener('click', () => {
  const quantity = Number(quantityEl.value);
  const subtotal = Math.round(quantity * CONFIG.kitPrice * 100) / 100;
  const delivery = selectedDelivery();
  let shipping = 0;
  let deliveryText = 'Recojo en tienda';

  if (delivery === 'delivery') {
    const district = districtEl.value;
    if (!district) {
      districtEl.focus();
      districtEl.reportValidity();
      return;
    }
    deliveryText = `Delivery a ${district}`;
    if (district === CONFIG.shipping.surco.label) {
      shipping = subtotal >= CONFIG.shipping.surco.freeFrom ? 0 : CONFIG.shipping.surco.price;
    } else {
      shipping = CONFIG.shipping.otherDistricts.find(item => item.label === district)?.price ?? 0;
    }
  }

  const total = Math.round((subtotal + shipping) * 100) / 100;
  currentOrder = { quantity, subtotal, shipping, total, deliveryText };
  document.querySelector('#summary-quantity').textContent = `${quantity} ${quantity === 1 ? 'kit' : 'kits'} · ${deliveryText}`;
  document.querySelector('#summary-subtotal').textContent = money(subtotal);
  document.querySelector('#summary-shipping').textContent = shipping === 0 ? 'Gratis' : money(shipping);
  document.querySelector('#summary-total').textContent = money(total);
  summaryEl.hidden = false;
  summaryEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.querySelector('#whatsapp-order').addEventListener('click', () => {
  if (!currentOrder) return;
  const message = `Hola Rosa, quiero pedir ${currentOrder.quantity} Kit Verano Protegido. Entrega: ${currentOrder.deliveryText}. Total referencial: ${money(currentOrder.total)}.`;
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});
