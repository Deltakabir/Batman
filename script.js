// منوی ساده؛ لینک‌ها به بخش‌های صفحه می‌روند.
document.querySelectorAll('nav a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.querySelectorAll('nav a').forEach(function(item) {
      item.style.color = '';
    });
    this.style.color = '#a07832';
  });
});
