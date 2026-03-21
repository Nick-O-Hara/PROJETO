// Arquivo: script.js - lógica para pré-visualizar imagem e drag/drop
document.addEventListener('DOMContentLoaded', function () {
  const fileInput = document.getElementById('fileInput');
  const preview = document.getElementById('preview');
  const placeholder = document.getElementById('imagePlaceholder');
  const placeholderText = document.getElementById('placeholderText');

  function showImage(src) {
    if (!preview) return;
    preview.src = src;
    preview.hidden = false;
    if (placeholderText) placeholderText.style.display = 'none';
  }

  function handleFile(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      showImage(e.target.result);
    };
    reader.readAsDataURL(file);
  }

  if (fileInput) {
    fileInput.addEventListener('change', function (ev) {
      handleFile(ev.target.files && ev.target.files[0]);
    });
  }

  // brand icon handling
  const brandInput = document.getElementById('brandIconInput');
  const brandImg = document.getElementById('brandIcon');
  const brandPlaceholder = document.getElementById('brandIconPlaceholder');

  function handleBrandFile(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      if (brandImg) {
        brandImg.src = e.target.result;
        brandImg.hidden = false;
        const empty = brandPlaceholder.querySelector('.brand-icon-empty');
        if (empty) empty.style.display = 'none';
      }
    };
    reader.readAsDataURL(file);
  }

  if (brandInput) {
    brandInput.addEventListener('change', function (ev) {
      handleBrandFile(ev.target.files && ev.target.files[0]);
    });
  }

  if (brandPlaceholder) {
    brandPlaceholder.addEventListener('click', function () {
      if (brandInput) brandInput.click();
    });
  }

  // controles de alterar/remover foram removidos - apenas clique no ícone abre o seletor

  if (placeholder) {
    // Drag & drop visual feedback
    ['dragenter', 'dragover'].forEach(evt => {
      placeholder.addEventListener(evt, function (e) {
        e.preventDefault(); e.stopPropagation();
        placeholder.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach(evt => {
      placeholder.addEventListener(evt, function (e) {
        e.preventDefault(); e.stopPropagation();
        placeholder.classList.remove('dragover');
      });
    });

    placeholder.addEventListener('drop', function (e) {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length) {
        handleFile(dt.files[0]);
      }
    });
  }

  // Mini perfil pessoal - avatar, nome e idade com persistência local
  const miniAvatarInput = document.getElementById('miniAvatarInput');
  const miniAvatar = document.getElementById('miniAvatar');
  const miniAvatarWrapper = document.getElementById('miniAvatarWrapper');
  const miniNameDisplay = document.getElementById('miniNameDisplay');
  const miniAgeDisplay = document.getElementById('miniAgeDisplay');
  const miniEditBtn = document.getElementById('miniEditBtn');
  const miniForm = document.getElementById('miniForm');
  const miniNameInput = document.getElementById('miniName');
  const miniAgeInput = document.getElementById('miniAge');
  const miniCancelBtn = document.getElementById('miniCancelBtn');
  const miniRemoveBtn = document.getElementById('miniRemoveBtn');
  const miniBadgeBtn = document.getElementById('miniBadgeBtn');

  const STORAGE_KEY = 'conversaGeek_miniProfile_v1';

  function loadMiniProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.avatar) {
        miniAvatar.src = data.avatar; miniAvatar.hidden = false;
        const empty = miniAvatarWrapper.querySelector('.mini-avatar-empty'); if (empty) empty.style.display = 'none';
      }
      if (data.name) miniNameDisplay.textContent = data.name;
      if (typeof data.age !== 'undefined') miniAgeDisplay.textContent = data.age + ' anos';
    } catch (e) {
      console.warn('Erro ao carregar mini perfil', e);
    }
  }

  function saveMiniProfile(obj) {
    try {
      const curRaw = localStorage.getItem(STORAGE_KEY);
      const cur = curRaw ? JSON.parse(curRaw) : {};
      const next = Object.assign({}, cur, obj);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) { console.warn('Erro ao salvar mini perfil', e); }
  }

  if (miniAvatarWrapper) {
    miniAvatarWrapper.addEventListener('click', function () {
      if (miniAvatarInput) miniAvatarInput.click();
    });
  }

  if (miniAvatarInput) {
    miniAvatarInput.addEventListener('change', function (ev) {
      const f = ev.target.files && ev.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function (e) {
        miniAvatar.src = e.target.result; miniAvatar.hidden = false;
        const empty = miniAvatarWrapper.querySelector('.mini-avatar-empty'); if (empty) empty.style.display = 'none';
        saveMiniProfile({ avatar: e.target.result });
      };
      reader.readAsDataURL(f);
    });
  }

  if (miniEditBtn) {
    miniEditBtn.addEventListener('click', function () {
      if (miniForm) miniForm.hidden = false;
      miniEditBtn.style.display = 'none';
      // populate inputs with existing values
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        try {
          const d = JSON.parse(raw);
          if (d.name) miniNameInput.value = d.name;
          if (typeof d.age !== 'undefined') miniAgeInput.value = d.age;
        } catch (e) { /* ignore */ }
      }
    });
  }

  // auto-save enquanto usuário digita (remove necessidade de botão Salvar)
  if (miniNameInput) {
    miniNameInput.addEventListener('input', function () {
      const name = miniNameInput.value && miniNameInput.value.trim();
      if (name) {
        miniNameDisplay.textContent = name;
        saveMiniProfile({ name });
      }
    });
  }
  if (miniAgeInput) {
    miniAgeInput.addEventListener('input', function () {
      const ageVal = miniAgeInput.value; const age = ageVal ? parseInt(ageVal, 10) : undefined;
      if (!isNaN(age)) {
        miniAgeDisplay.textContent = age + ' anos';
        saveMiniProfile({ age });
      }
    });
  }

  // auto-hide do formulário: fecha quando nenhum dos campos estiver focado
  if (miniForm && miniNameInput && miniAgeInput) {
    let focusCount = 0;
    [miniNameInput, miniAgeInput].forEach((el) => {
      el.addEventListener('focus', function () { focusCount++; });
      el.addEventListener('blur', function () {
        // delay curto para permitir foco em outro campo
        setTimeout(() => {
          // se nenhum campo está focado, fecha o form
          const active = document.activeElement;
          if (active !== miniNameInput && active !== miniAgeInput) {
            if (miniForm) miniForm.hidden = true;
            if (miniEditBtn) miniEditBtn.style.display = '';
          }
        }, 120);
      });
    });
  }

  // inicializa
  loadMiniProfile();

  // remover perfil (limpa localStorage e reseta UI)
  if (miniRemoveBtn) {
    miniRemoveBtn.addEventListener('click', function () {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) { console.warn('Erro ao remover perfil', e); }
      // reset UI
      if (miniAvatar) { miniAvatar.src = ''; miniAvatar.hidden = true; }
      const empty = miniAvatarWrapper.querySelector('.mini-avatar-empty'); if (empty) empty.style.display = '';
      miniNameDisplay.textContent = 'Seu nome';
      miniAgeDisplay.textContent = 'Idade';
      if (miniForm) miniForm.hidden = true;
      if (miniEditBtn) miniEditBtn.style.display = '';
      if (miniNameInput) miniNameInput.value = '';
      if (miniAgeInput) miniAgeInput.value = '';
    });
  }

  // gerar crachá PNG simples a partir das informações salvas
  function drawBadge(data) {
    return new Promise((resolve) => {
      const width = 400, height = 240;
      const canvas = document.createElement('canvas');
      canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext('2d');

      // fundo
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--card') || '#fff';
      ctx.fillRect(0,0,width,height);

      // borda
      ctx.strokeStyle = 'rgba(59,36,20,0.06)'; ctx.lineWidth = 4;
      roundRect(ctx, 8, 8, width-16, height-16, 12, false, true);

      // Avatar
      const avSize = 120; const avX = 24; const avY = (height - avSize)/2 - 8;
      if (data.avatar) {
        const img = new Image();
        img.onload = function () {
          drawRoundedImage(ctx, img, avX, avY, avSize, avSize, 12);
          drawTextAndFinish();
        };
        img.onerror = drawTextAndFinish;
        img.src = data.avatar;
      } else {
        // placeholder
        ctx.fillStyle = '#e7dfd5'; ctx.fillRect(avX, avY, avSize, avSize);
        drawTextAndFinish();
      }

      function drawTextAndFinish() {
        // Nome
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent') || '#333';
        ctx.font = '600 20px Inter, Arial';
        ctx.fillText(data.name || 'Seu nome', avX + avSize + 20, avY + 40);
        // idade
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--muted') || '#666';
        ctx.font = '400 16px Inter, Arial';
        ctx.fillText((typeof data.age !== 'undefined') ? (data.age + ' anos') : 'Idade', avX + avSize + 20, avY + 72);

        resolve(canvas);
      }
    });
  }

  // helpers
  function roundRect(ctx, x, y, w, h, r, fill, stroke) {
    if (typeof r === 'undefined') r = 5;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  function drawRoundedImage(ctx, img, x, y, w, h, r) {
    ctx.save();
    roundRect(ctx, x, y, w, h, r, false, false);
    ctx.clip();
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
    ctx.strokeStyle = 'rgba(59,36,20,0.04)'; ctx.lineWidth = 2; roundRect(ctx, x, y, w, h, r, false, true);
  }

  if (miniBadgeBtn) {
    miniBadgeBtn.addEventListener('click', function () {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) || '{}';
        const data = JSON.parse(raw);
        drawBadge(data).then((canvas) => {
          canvas.toBlob(function (blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a'); a.href = url; a.download = 'crachá_perfil.png'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
          }, 'image/png');
        });
      } catch (e) { console.warn('Erro ao gerar crachá', e); }
    });
  }
});
