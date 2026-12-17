const prices = { Pizza: 250, Burger: 120 };
const cart = { Pizza: 0, Burger: 0 };
const get = id => document.getElementById(id);
function render() {
  let total = 0;
  get('items').replaceChildren();
  for (const [name, count] of Object.entries(cart)) {
    if (!count) continue;
    total += prices[name] * count;
    const row = document.createElement('div');
    row.textContent = name + ' × ' + count;
    const remove = document.createElement('button');
    remove.textContent = 'Remove one';
    remove.onclick = () => { cart[name]--; render(); };
    row.append(remove);
    get('items').append(row);
  }
  get('total').textContent = total ? 'Total ₹' + total : 'Your cart is empty';
  get('place').disabled = !total;
}
document.querySelectorAll('[data-item]').forEach(button => {
  button.onclick = () => {
    get('message').textContent = '';
    cart[button.dataset.item]++;
    render();
  };
});
get('place').onclick = () => {
  get('message').textContent = 'Order placed successfully! ' + get('total').textContent;
  for (const name in cart) cart[name] = 0;
  render();
};
render();
