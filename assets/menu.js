// Cierra el menú de idiomas al tocar fuera o con Escape
addEventListener('click', e => document.querySelectorAll('.nav-lang details[open]').forEach(d => d.contains(e.target) || (d.open = false)));
addEventListener('keydown', e => e.key === 'Escape' && document.querySelectorAll('.nav-lang details[open]').forEach(d => d.open = false));
