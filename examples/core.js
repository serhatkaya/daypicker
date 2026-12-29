import '@serhatkaya/daypicker-core/sk-daypicker';

const picker = document.querySelector('sk-daypicker');
const select = document.querySelector('select');
const date = new Date();
function show(day) {
  date.setDate(day);
  document.querySelector('output').textContent = date.toLocaleDateString(select.value, { dateStyle: 'long' });
}
picker.addEventListener('selected', event => show(event.detail.day));
select.onchange = () => {
  picker.language = select.value;
  show(1);
};
show(1);
