
(function(){var b=document.getElementById('p2boot');if(!b)return;b.textContent='Spiel wird geladen …';window.addEventListener('error',function(e){if(!document.getElementById('p2welcome').hidden){b.textContent='Startfehler: '+(e.message||'Browser konnte das Spiel nicht ausführen.');}});})();
