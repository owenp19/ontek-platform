/* ONTEK: aplica el tema guardado antes de cargar los estilos para evitar FOUC. */
(function () {
  var valid = ['original', 'emerald', 'black'];
  var theme = 'original';

  try {
    var stored = window.localStorage.getItem('ontek.theme');
    if (valid.indexOf(stored) !== -1) {
      theme = stored;
    }
  } catch (error) {
    theme = 'original';
  }

  document.documentElement.dataset.theme = theme;

  var themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute(
      'content',
      theme === 'emerald' ? '#022c22' : theme === 'black' ? '#05080e' : '#03153d'
    );
  }

  var colorScheme = document.querySelector('meta[name="color-scheme"]');
  if (colorScheme) {
    colorScheme.setAttribute('content', theme === 'black' ? 'dark' : 'light');
  }
})();
