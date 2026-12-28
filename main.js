const $ = id => document.getElementById(id);
const rows = Object.entries(CONFIG.availability).filter(([, v]) => v);
for (const [k, v] of rows) {
  const tr = $('availTable').insertRow();
  tr.insertCell().textContent = k;
  tr.insertCell().textContent = v;
}
$('availability').hidden = $('navAvail').hidden = !rows.length;
$('vidHead').hidden = !CONFIG.videos.length;
for (const id of CONFIG.videos) {
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id);
  f.title = 'Video sample';
  f.allowFullscreen = true;
  $('videos').append(f);
}
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = d.get('message') + '\n\n' + d.get('name') + '\n' + d.get('email');
  location.href = 'mailto:stevesantos130@gmail.com?subject=' +
    encodeURIComponent('Work inquiry from ' + d.get('name')) + '&body=' + encodeURIComponent(body);
});