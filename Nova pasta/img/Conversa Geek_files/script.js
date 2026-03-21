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

  const brandChangeBtn = document.getElementById('brandChangeBtn');
  const brandRemoveBtn = document.getElementById('brandRemoveBtn');

  if (brandChangeBtn) {
    brandChangeBtn.addEventListener('click', function () {
      if (brandInput) brandInput.click();
    });
  }

  if (brandRemoveBtn) {
    brandRemoveBtn.addEventListener('click', function () {
      if (brandImg) {
        brandImg.src = '';
        brandImg.hidden = true;
      }
      const empty = brandPlaceholder.querySelector('.brand-icon-empty');
      if (empty) empty.style.display = 'flex';
    });
  }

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
});
