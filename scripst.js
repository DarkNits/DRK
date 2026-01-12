    document.addEventListener('contextmenu', e => e.preventDefault());
    document.querySelectorAll('img').forEach(img => img.setAttribute('draggable', 'false'));

    const container = document.getElementById('mouse-container');
    const MOUSE_COUNT = 20;
    const mice = [];

    for(let i=0;i<MOUSE_COUNT;i++){
      const div = document.createElement('div');
      div.className = 'mouse-icon';
      container.appendChild(div);
      mice.push({el: div, x: 0, y: 0});
    }

    document.addEventListener('mousemove', e => {
      mice[0].x = e.clientX;
      mice[0].y = e.clientY;

      for(let i=1;i<mice.length;i++){
        mice[i].x += (mice[i-1].x - mice[i].x) * 0.6;
        mice[i].y += (mice[i-1].y - mice[i].y) * 0.6;
      }

      mice.forEach(m => {
        m.el.style.left = m.x+'px';
        m.el.style.top = m.y+'px';
      });
    });