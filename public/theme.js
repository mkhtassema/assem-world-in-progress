// Set the theme before the first paint to avoid a flash of the wrong colours.
(function () {
  var theme;
  try { theme = localStorage.getItem('assem.theme'); } catch (e) {}
  if (theme !== 'light' && theme !== 'dark') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
})();
