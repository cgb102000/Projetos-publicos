// Funções puras e de canvas do redimensionador (sem React), para reaproveitar e testar

export const EXTENSOES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

export function calcularTamanho(larguraOriginal, alturaOriginal, opcoes) {
  const tamanho = calcularBruto(larguraOriginal, alturaOriginal, opcoes);
  // Não aumentar: se a imagem ficaria maior que a original, mantém a original
  if (opcoes.naoAumentar && (tamanho.width > larguraOriginal || tamanho.height > alturaOriginal)) {
    return { width: larguraOriginal, height: alturaOriginal, mantida: true };
  }
  return tamanho;
}

function calcularBruto(larguraOriginal, alturaOriginal, { largura, altura, manterProporcao, porcentagem }) {
  if (porcentagem) {
    const escala = porcentagem / 100;
    return {
      width: Math.max(1, Math.round(larguraOriginal * escala)),
      height: Math.max(1, Math.round(alturaOriginal * escala)),
    };
  }
  if (manterProporcao) {
    if (largura && altura) {
      // Cabe dentro da caixa informada sem distorcer
      const escala = Math.min(largura / larguraOriginal, altura / alturaOriginal);
      return {
        width: Math.max(1, Math.round(larguraOriginal * escala)),
        height: Math.max(1, Math.round(alturaOriginal * escala)),
      };
    }
    if (largura) return { width: largura, height: Math.max(1, Math.round(alturaOriginal * (largura / larguraOriginal))) };
    return { width: Math.max(1, Math.round(larguraOriginal * (altura / alturaOriginal))), height: altura };
  }
  return { width: largura, height: altura };
}

export function escolherFormato(formato, tipoOriginal) {
  if (formato !== 'original') return formato;
  return EXTENSOES[tipoOriginal] ? tipoOriginal : 'image/png';
}

export function nomeArquivo(nomeOriginal, tipo) {
  const base = nomeOriginal.replace(/\.[^.]+$/, '');
  return `${base}_redimensionada.${EXTENSOES[tipo]}`;
}

export function formatarTamanho(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function carregarImagem(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('não foi possível abrir este arquivo como imagem'));
    };
    img.src = url;
  });
}

export function redimensionar(imagem, { width, height }, tipo, qualidade) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  if (tipo === 'image/jpeg') {
    // JPEG não tem transparência: usa fundo branco
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(imagem, 0, 0, width, height);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('falha ao gerar a imagem'))), tipo, qualidade);
  });
}
