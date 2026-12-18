// Tesla sends the browser here after a sign-in. This page only passes it on to the house: `state` ends with the
// house's address at home. Only a private address is taken, so the answer can't be sent anywhere on the internet.
(function () {
  var q = new URLSearchParams(location.search), code = q.get('code'), state = q.get('state') || '';
  history.replaceState(null, '', location.pathname); // off the address bar and the history
  var say = function (t) { document.getElementById('say').textContent = t; };
  var home = '';
  try { home = atob((state.split('~')[1] || '').replace(/-/g, '+').replace(/_/g, '/')); } catch (e) { /* not ours */ }
  var part = '(25[0-5]|2[0-4]\\d|1?\\d?\\d)';
  var ok = new RegExp('^(192\\.168|10\\.' + part + '|172\\.(1[6-9]|2\\d|3[01]))\\.' + part + '\\.' + part + ':\\d{2,5}$').test(home);
  if (!code) return say('Tesla gave no sign-in. Ask the house for a new link.');
  if (!ok) return say('This link is not from the house.');
  say('Back to the house…');
  location.replace('http://' + home + '/api/domo/tesla/callback?code=' + encodeURIComponent(code) + '&state=' + encodeURIComponent(state));
})();
