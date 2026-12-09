const RELEASE = 'Release v1';
const services = [
  {name:'Employee Portal', status:'Operational', update:'Sign-in and navigation are working normally.'},
  {name:'Payments API', status:'Degraded', update:'Payment confirmations may take longer than usual.'},
  {name:'Notification Service', status:'Outage', update:'Email notifications are temporarily unavailable.'}
];
const $ = id => document.getElementById(id);
$('release').textContent = RELEASE;

function renderSummary() {
  const n = s => services.filter(x => x.status === s).length;
  $('c-op').textContent = n('Operational') + ' Operational';
  $('c-deg').textContent = n('Degraded') + ' Degraded';
  $('c-out').textContent = n('Outage') + ' Outage';
  const ok = services.every(x => x.status === 'Operational');
  $('banner').textContent = ok ? 'All services operational' : 'Some services are affected';
  $('banner').classList.toggle('ok', ok);
}
function renderList() {
  const f = $('filter').value;
  const items = f === 'all' ? services : services.filter(s => s.status === f);
  $('list').innerHTML = items.map(s =>
    `<tr><td>${s.name}</td><td><span class="badge ${s.status}">${s.status}</span></td><td>${s.update}</td></tr>`).join('');
  $('empty').hidden = items.length > 0;
}
$('filter').addEventListener('change', renderList);

$('incident-form').addEventListener('submit', e => {
  e.preventDefault();
  const svc = $('service').value;
  const sum = $('summary').value.trim();
  const se = svc ? '' : 'Please select a service.';
  const me = (sum.length < 10 || sum.length > 120) ? 'Summary must be 10-120 characters.' : '';
  $('service-err').textContent = se;
  $('summary-err').textContent = me;
  $('msg').textContent = (se || me) ? '' : 'Demo report accepted for ' + svc;
});
renderSummary(); renderList();