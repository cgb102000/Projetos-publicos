// Interface do Redimensionador com Ant Design (React + antd via CDN, sem build).
// htm deixa escrever o JSX como template string direto no navegador.
import {
  calcularTamanho, carregarImagem, escolherFormato, formatarTamanho, nomeArquivo, redimensionar,
} from './imagem.js';

const { useState, useEffect, useMemo } = React;
const {
  App: AntApp, Button, Card, Col, ConfigProvider, Empty, Image, InputNumber, Progress, Row, Segmented,
  Slider, Space, Statistic, Switch, Tag, Tooltip, Typography, Upload, theme,
} = antd;
const {
  InboxOutlined, DownloadOutlined, FileZipOutlined, ClearOutlined, ThunderboltOutlined,
  LockOutlined, GithubOutlined, CheckCircleFilled, CloseCircleFilled,
} = icons;
const html = htm.bind(React.createElement);
const { Title, Text, Paragraph } = Typography;

const PRESETS = [
  { rotulo: 'Full HD', largura: 1920 },
  { rotulo: 'HD', largura: 1280 },
  { rotulo: 'Instagram', largura: 1080 },
  { rotulo: 'Web', largura: 800 },
  { rotulo: 'Miniatura', largura: 320 },
];

const FORMATOS = [
  { label: 'Original', value: 'original' },
  { label: 'JPEG', value: 'image/jpeg' },
  { label: 'PNG', value: 'image/png' },
  { label: 'WebP', value: 'image/webp' },
];

function baixar(url, nome) {
  const a = document.createElement('a');
  a.href = url;
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function Redimensionador() {
  const { message } = AntApp.useApp();
  const [arquivos, setArquivos] = useState([]);
  const [modo, setModo] = useState('pixels');
  const [largura, setLargura] = useState(1280);
  const [altura, setAltura] = useState(null);
  const [manterProporcao, setManterProporcao] = useState(true);
  const [naoAumentar, setNaoAumentar] = useState(true);
  const [porcentagem, setPorcentagem] = useState(50);
  const [formato, setFormato] = useState('image/webp');
  const [qualidade, setQualidade] = useState(85);
  const [resultados, setResultados] = useState([]);
  const [processando, setProcessando] = useState(false);
  const [progresso, setProgresso] = useState(0);
  const [zipando, setZipando] = useState(false);

  // Libera a memória das prévias quando os resultados mudam
  useEffect(() => () => resultados.forEach((r) => r.url && URL.revokeObjectURL(r.url)), [resultados]);

  const ok = resultados.filter((r) => !r.erro);
  const totalAntes = ok.reduce((s, r) => s + r.antes, 0);
  const totalDepois = ok.reduce((s, r) => s + r.depois, 0);
  const economia = totalAntes ? Math.round((1 - totalDepois / totalAntes) * 100) : 0;
  const qualidadeIgnorada = formato === 'image/png';

  const podeProcessar = useMemo(() => {
    if (!arquivos.length) return false;
    if (modo === 'porcentagem') return porcentagem > 0;
    return manterProporcao ? Boolean(largura || altura) : Boolean(largura && altura);
  }, [arquivos, modo, porcentagem, manterProporcao, largura, altura]);

  async function processar() {
    setProcessando(true);
    setProgresso(0);
    setResultados([]);
    const novos = [];
    for (let i = 0; i < arquivos.length; i++) {
      const file = arquivos[i].originFileObj;
      try {
        const img = await carregarImagem(file);
        const tamanho = calcularTamanho(img.naturalWidth, img.naturalHeight, {
          largura, altura, manterProporcao, naoAumentar: modo === 'pixels' && naoAumentar, porcentagem: modo === 'porcentagem' ? porcentagem : null,
        });
        const tipo = escolherFormato(formato, file.type);
        const blob = await redimensionar(img, tamanho, tipo, qualidade / 100);
        novos.push({
          id: arquivos[i].uid, nome: nomeArquivo(file.name, tipo), url: URL.createObjectURL(blob), blob,
          original: `${img.naturalWidth} × ${img.naturalHeight}`, final: `${tamanho.width} × ${tamanho.height}`,
          mantida: Boolean(tamanho.mantida),
          antes: file.size, depois: blob.size,
        });
      } catch (erro) {
        novos.push({ id: arquivos[i].uid, nome: file.name, erro: erro.message });
      }
      setProgresso(Math.round(((i + 1) / arquivos.length) * 100));
    }
    setResultados(novos);
    setProcessando(false);
    const certos = novos.filter((r) => !r.erro).length;
    if (certos === novos.length) message.success(`${certos} ${certos === 1 ? 'imagem redimensionada' : 'imagens redimensionadas'}`);
    else message.warning(`${certos} de ${novos.length} imagens redimensionadas`);
  }

  async function baixarZip() {
    setZipando(true);
    try {
      const zip = new JSZip();
      ok.forEach((r) => zip.file(r.nome, r.blob));
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      baixar(url, 'imagens_redimensionadas.zip');
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    } finally {
      setZipando(false);
    }
  }

  function limpar() {
    setArquivos([]);
    setResultados([]);
    setProgresso(0);
  }

  const painelTamanho = modo === 'pixels'
    ? html`
      <${Space} direction="vertical" size=${12} style=${{ width: '100%' }}>
        <${Row} gutter=${12}>
          <${Col} span=${12}>
            <${Text} type="secondary">Largura (px)</${Text}>
            <${InputNumber} min=${1} max=${10000} value=${largura} onChange=${setLargura} placeholder="auto" style=${{ width: '100%' }} />
          </${Col}>
          <${Col} span=${12}>
            <${Text} type="secondary">Altura (px)</${Text}>
            <${InputNumber} min=${1} max=${10000} value=${altura} onChange=${setAltura} placeholder="auto" style=${{ width: '100%' }} />
          </${Col}>
        </${Row}>
        <${Space} wrap size=${6}>
          ${PRESETS.map((p) => html`
            <${Tag.CheckableTag} key=${p.rotulo} checked=${largura === p.largura && !altura}
              onChange=${() => { setLargura(p.largura); setAltura(null); setManterProporcao(true); }}>
              ${p.rotulo} · ${p.largura}px
            </${Tag.CheckableTag}>`)}
        </${Space}>
        <${Space}>
          <${Switch} checked=${manterProporcao} onChange=${setManterProporcao} />
          <${Text}>Manter proporção</${Text}>
          <${Tooltip} title="Com a proporção ligada, preencha só a largura ou só a altura. Se preencher as duas, a imagem cabe dentro desse tamanho sem distorcer.">
            <${Text} type="secondary" style=${{ cursor: 'help' }}>(?)</${Text}>
          </${Tooltip}>
        </${Space}>
        <${Space}>
          <${Switch} checked=${naoAumentar} onChange=${setNaoAumentar} />
          <${Text}>Não aumentar imagens menores</${Text}>
        </${Space}>
      </${Space}>`
    : html`
      <div>
        <${Text} type="secondary">Escala: ${porcentagem}% do tamanho original</${Text}>
        <${Slider} min=${5} max=${200} step=${5} value=${porcentagem} onChange=${setPorcentagem}
          marks=${{ 25: '25%', 50: '50%', 100: '100%', 150: '150%' }} />
      </div>`;

  return html`
    <div className="pagina">
      <header className="topo">
        <${Title} level=${1} className="titulo">Redimensionar <span className="destaque">Imagens</span></${Title}>
        <${Paragraph} type="secondary" className="subtitulo">
          Redimensione e converta várias imagens de uma vez. Tudo acontece no seu navegador.
        </${Paragraph}>
        <${Tag} icon=${html`<${LockOutlined} />`} color="success">Nenhuma imagem é enviada para servidores</${Tag}>
      </header>

      <${Row} gutter=${[20, 20]}>
        <${Col} xs=${24} lg=${14}>
          <${Card} title="1. Escolha as imagens" className="cartao">
            <${Upload.Dragger}
              multiple
              accept="image/*"
              listType="picture"
              fileList=${arquivos}
              beforeUpload=${() => false}
              onChange=${({ fileList }) => { setArquivos(fileList); setResultados([]); }}
            >
              <p className="ant-upload-drag-icon"><${InboxOutlined} /></p>
              <p className="ant-upload-text">Clique ou arraste as imagens para cá</p>
              <p className="ant-upload-hint">JPEG, PNG, WebP, GIF… quantas quiser</p>
            </${Upload.Dragger}>
          </${Card}>
        </${Col}>

        <${Col} xs=${24} lg=${10}>
          <${Card} title="2. Configure" className="cartao">
            <${Space} direction="vertical" size=${20} style=${{ width: '100%' }}>
              <div>
                <${Text} strong>Tamanho</${Text}>
                <${Segmented} block style=${{ margin: '8px 0 12px' }} value=${modo} onChange=${setModo}
                  options=${[{ label: 'Em pixels', value: 'pixels' }, { label: 'Em porcentagem', value: 'porcentagem' }]} />
                ${painelTamanho}
              </div>
              <div>
                <${Text} strong>Formato de saída</${Text}>
                <${Segmented} block style=${{ marginTop: 8 }} value=${formato} onChange=${setFormato} options=${FORMATOS} />
              </div>
              <div>
                <${Text} strong>Qualidade: ${qualidade}%</${Text}>
                ${qualidadeIgnorada && html`<${Text} type="secondary"> (o PNG não usa esse ajuste)</${Text}>`}
                <${Slider} min=${10} max=${100} value=${qualidade} onChange=${setQualidade} disabled=${qualidadeIgnorada} />
              </div>
              <${Space} style=${{ width: '100%' }}>
                <${Button} type="primary" size="large" icon=${html`<${ThunderboltOutlined} />`}
                  loading=${processando} disabled=${!podeProcessar} onClick=${processar}>
                  Redimensionar ${arquivos.length ? `(${arquivos.length})` : ''}
                </${Button}>
                <${Button} size="large" icon=${html`<${ClearOutlined} />`} onClick=${limpar} disabled=${!arquivos.length || processando}>
                  Limpar
                </${Button}>
              </${Space}>
              ${processando && html`<${Progress} percent=${progresso} strokeColor=${{ from: '#ef4444', to: '#f97316' }} />`}
            </${Space}>
          </${Card}>
        </${Col}>
      </${Row}>

      <${Card} title="3. Resultado" className="cartao resultado"
        extra=${ok.length > 0 && html`
          <${Button} type="primary" icon=${html`<${FileZipOutlined} />`} loading=${zipando} onClick=${baixarZip}>
            Baixar todas (.zip)
          </${Button}>`}>
        ${resultados.length === 0
          ? html`<${Empty} description="As imagens redimensionadas aparecem aqui" />`
          : html`
            <${Row} gutter=${[16, 16]} style=${{ marginBottom: 20 }}>
              <${Col} xs=${12} md=${6}><${Statistic} title="Imagens" value=${ok.length} /></${Col}>
              <${Col} xs=${12} md=${6}><${Statistic} title="Antes" value=${formatarTamanho(totalAntes)} /></${Col}>
              <${Col} xs=${12} md=${6}><${Statistic} title="Depois" value=${formatarTamanho(totalDepois)} /></${Col}>
              <${Col} xs=${12} md=${6}>
                <${Statistic} title=${economia >= 0 ? 'Economia' : 'Aumento'} value=${Math.abs(economia)} suffix="%"
                  valueStyle=${{ color: economia >= 0 ? '#22c55e' : '#f97316' }} />
              </${Col}>
            </${Row}>
            <${Image.PreviewGroup}>
              <div className="grade-resultados">
                ${resultados.map((r) => r.erro
                  ? html`
                    <div key=${r.id} className="item item-erro">
                      <${CloseCircleFilled} style=${{ color: '#ef4444', fontSize: 20 }} />
                      <div><${Text} strong>${r.nome}</${Text}><br /><${Text} type="danger">${r.erro}</${Text}></div>
                    </div>`
                  : html`
                    <div key=${r.id} className="item">
                      <${Image} src=${r.url} alt=${r.nome} className="miniatura" />
                      <div className="item-info">
                        <${Text} strong ellipsis=${{ tooltip: r.nome }}>${r.nome}</${Text}>
                        <${Text} type="secondary">
                          ${r.original} → <${Text} style=${{ color: '#f97316' }}>${r.final} px</${Text}>
                          ${r.mantida && html` <${Tooltip} title="Já era menor que o tamanho pedido, então o tamanho original foi mantido"><${Tag} style=${{ marginInlineStart: 4 }}>mantida</${Tag}></${Tooltip}>`}
                        </${Text}>
                        <${Text} type="secondary">
                          ${formatarTamanho(r.antes)} → ${formatarTamanho(r.depois)}
                          ${r.depois <= r.antes && html` <${CheckCircleFilled} style=${{ color: '#22c55e' }} />`}
                        </${Text}>
                      </div>
                      <${Button} icon=${html`<${DownloadOutlined} />`} onClick=${() => baixar(r.url, r.nome)}>Baixar</${Button}>
                    </div>`)}
              </div>
            </${Image.PreviewGroup}>`}
      </${Card}>

      <footer className="rodape">
        <${Text} type="secondary">
          Feito por <a href="https://github.com/cgb102000" target="_blank" rel="noopener">Caio Gabriel</a> com React e Ant Design ·
          <a href="https://github.com/cgb102000/Projetos-publicos/tree/main/Redimensionar%20Imagem" target="_blank" rel="noopener"> <${GithubOutlined} /> código</a>
        </${Text}>
      </footer>
    </div>`;
}

const tema = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: '#ef4444',
    colorLink: '#f97316',
    colorBgBase: '#09090b',
    colorBgContainer: '#141418',
    colorBorderSecondary: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    fontFamily: "'Inter', system-ui, sans-serif",
  },
};

ReactDOM.createRoot(document.getElementById('app')).render(html`
  <${ConfigProvider} theme=${tema} locale=${antd.locales?.pt_BR}>
    <${AntApp}><${Redimensionador} /></${AntApp}>
  </${ConfigProvider}>`);
