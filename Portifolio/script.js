// Lista de projetos exibidos na seção "Projetos".
// Para adicionar um novo, basta incluir um objeto aqui.
const BASE = 'https://cgb102000.github.io/Projetos-publicos/';
const REPO = 'https://github.com/cgb102000/Projetos-publicos/tree/main/';

const projetos = [
  {
    nome: 'Faturô',
    descricao: 'Sistema de gestão para pequenos negócios: caixa, mesas com QR Code, estoque, clientes, equipe com permissões, dashboard com DRE e dicas geradas por IA.',
    tags: ['React', 'Node.js', 'MongoDB', 'IA'],
    demo: 'https://faturo-frontend.vercel.app/home',
  },
  {
    nome: 'Bíblia Águas Tranquilas',
    descricao: 'App Android com a Bíblia inteira em português, sem internet e sem cadastro. Versículo do dia com lembrete, letra ajustável, modo escuro, leitura em voz alta, busca e versículos salvos. Em preparação para a Google Play.',
    tags: ['Android', 'Kotlin', 'Jetpack Compose', 'Testes'],
    demo: 'https://cgb102000.github.io/',
  },
  {
    nome: 'Jabuti Apps',
    descricao: 'Minha marca de aplicativos para Android em português: apps simples, com letra que dá para ler e poucos botões.',
    tags: ['Android', 'HTML', 'CSS', 'GitHub Pages'],
    demo: 'https://cgb102000.github.io/',
    codigo: 'https://github.com/cgb102000/cgb102000.github.io',
  },
  {
    nome: 'Gerador de Imagens',
    descricao: 'Gera imagens com IA a partir de uma descrição, grátis e sem cadastro. Estilos, formatos, galeria pública, filtro de conteúdo, denúncias e página de moderação.',
    tags: ['React', 'Ant Design', 'Cloudflare Workers', 'IA', 'Testes'],
    demo: 'https://cgb102000.github.io/gerador-imagens/',
    codigo: 'https://github.com/cgb102000/gerador-imagens',
  },
  {
    nome: 'Risquito',
    descricao: 'Livro de colorir personalizado: você escolhe o tema, a IA desenha e uma pessoa revisa cada página. O site tem um livro de exemplo para pintar na tela e 3 folhas grátis; a venda ainda não abriu.',
    tags: ['JavaScript', 'Cloudflare Workers', 'D1', 'IA', 'Testes'],
    demo: 'https://risquito.caiogabriel10.workers.dev',
  },
  {
    nome: 'NutriVision AI',
    descricao: 'Tire uma foto da refeição e a IA estima calorias e macronutrientes. Diário nutricional, metas diárias, sequência de dias e pontos. Login com Google.',
    tags: ['React', 'Supabase', 'IA', 'Vercel'],
    demo: 'https://nutri-vision-umber.vercel.app',
  },
  {
    nome: 'VOLT Fitness',
    descricao: 'App de treinos com rotina semanal, execução marcando as séries de cada exercício e painel de progresso com sequência de dias e histórico.',
    tags: ['Lovable', 'Login com Google'],
    demo: 'https://voltfitness.lovable.app',
  },
  {
    nome: 'GeekCore',
    descricao: 'Plataforma fullstack para fãs de filmes e animes, com login, perfis, amizades, favoritos, comentários e compartilhamento de vídeos.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: BASE + 'GeekCore/',
    codigo: REPO + 'GeekCore',
  },
  {
    nome: 'GeekHub',
    descricao: 'Catálogo de filmes e animes que consome a API REST do GeekCore (Express + MongoDB), com busca, categorias e detalhes.',
    tags: ['JavaScript', 'REST API', 'MongoDB'],
    demo: BASE + 'GeekHub/',
    codigo: REPO + 'GeekHub',
  },
  {
    nome: 'FarmaUnix',
    descricao: 'Farmácia online com carrinho, taxa de entrega calculada pela distância, mapa da rota e pedido pelo WhatsApp.',
    tags: ['JavaScript', 'Leaflet', 'OpenStreetMap'],
    demo: BASE + 'FarmaUnix/src/',
    codigo: REPO + 'FarmaUnix',
  },
  {
    nome: 'Pokédex',
    descricao: 'Pokédex interativa que consulta os dados de cada Pokémon em tempo real.',
    tags: ['JavaScript', 'PokéAPI'],
    demo: BASE + 'Pokedex/',
    codigo: REPO + 'Pokedex',
  },
  {
    nome: 'Música para Todos',
    descricao: 'Busca de músicas, artistas e álbuns em tempo real usando a Web API do Spotify.',
    tags: ['JavaScript', 'Spotify API'],
    demo: BASE + 'Spotify/',
    codigo: REPO + 'Spotify',
  },
  {
    nome: 'Radar de Issues',
    descricao: 'Encontra issues livres para contribuir em open source: sem dono, sem PR vinculado, com good first issue ou help wanted, filtrando por linguagem e repositório.',
    tags: ['JavaScript', 'GitHub API', 'GitHub Pages', 'Testes'],
    demo: 'https://cgb102000.github.io/radar-issues/',
    codigo: 'https://github.com/cgb102000/radar-issues',
  },
  {
    nome: 'Redimensionar Imagem',
    descricao: 'Redimensiona e converte várias imagens no navegador (JPEG, PNG ou WebP), com tamanhos prontos, porcentagem e download em .zip.',
    tags: ['React', 'Ant Design', 'Canvas', 'JSZip'],
    demo: BASE + 'Redimensionar%20Imagem/',
    codigo: REPO + 'Redimensionar%20Imagem',
  },
  {
    nome: 'Contador de Palavras',
    descricao: 'Conta palavras e caracteres de um texto em tempo real.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: BASE + 'Contador%20de%20caracteres%20e%20palavras/',
    codigo: REPO + 'Contador%20de%20caracteres%20e%20palavras',
  },
  {
    nome: 'Triagem de Issues',
    descricao: 'GitHub Action publicada no Marketplace que faz o primeiro filtro de QA nas issues: pede passos para reproduzir, versão e esperado x obtido quando faltam, e marca com um rótulo que sai sozinho.',
    tags: ['QA', 'GitHub Actions', 'GitHub API', 'Node.js', 'Testes'],
    demo: 'https://github.com/marketplace/actions/triagem-de-issues',
    codigo: 'https://github.com/cgb102000/triagem-issues',
  },
  {
    nome: 'Vigia de PRs',
    descricao: 'Avisa no Telegram quando alguém comenta, revisa, aprova, integra ou fecha os meus PRs em projetos open source. Roda sozinho no GitHub Actions a cada 15 minutos.',
    tags: ['Node.js', 'GitHub API', 'GitHub Actions', 'Telegram', 'Testes'],
    codigo: 'https://github.com/cgb102000/vigia-prs',
  },
  {
    nome: 'Teste automatizado MenuDino',
    descricao: 'Teste exploratório automatizado que valida o fluxo de preenchimento de endereço no site MenuDino.',
    tags: ['QA', 'Robot Framework', 'Playwright'],
    codigo: 'https://github.com/cgb102000/teste-automatizado-menudino',
  },
  {
    nome: 'Audio to Text',
    descricao: 'Transcreve arquivos de áudio para texto usando o modelo Whisper.',
    tags: ['Python', 'Flask', 'Whisper'],
    codigo: REPO + 'Audio%20to%20Text',
  },
  {
    nome: 'Ciclos',
    descricao: 'App para acompanhar ciclos de medicamentos, com calendário, lembretes no Telegram, controle de estoque, histórico e smoke test automatizado da API.',
    tags: ['Node.js', 'PostgreSQL', 'Prisma', 'PWA', 'Testes de API'],
  },
];

const PRS = 'https://github.com/pulls?q=';

// Contribuições em projetos open source de outras pessoas
const contribuicoes = [
  {
    nome: 'AncientBeast',
    descricao: 'Jogo de estratégia por turnos open source. Efeitos visuais, melhorias de interface, sons, controles por mouse e toque, e rótulos automáticos de PR no CI.',
    tags: ['TypeScript', 'Phaser', 'GitHub Actions'],
    busca: 'repo:FreezingMoon/AncientBeast author:cgb102000 is:pr',
    status: 'PRs integrados e em análise',
    repo: 'https://github.com/FreezingMoon/AncientBeast',
  },
  {
    nome: 'Ant Design',
    descricao: 'Biblioteca de componentes React. Tradução pt-BR (textos de acessibilidade que faltavam e correções) e QA de PRs e bugs na versão 6, com medições publicadas nas issues.',
    tags: ['React', 'i18n', 'QA'],
    pr: 'https://github.com/ant-design/ant-design/pull/60002',
    status: 'PR integrado ✅',
    repo: 'https://github.com/ant-design/ant-design',
  },
  {
    nome: 'Bruno',
    descricao: 'Cliente de API open source. Botão de copiar do "Generate Code" aparecendo só ao passar o mouse.',
    tags: ['React', 'Testes de API'],
    pr: 'https://github.com/usebruno/bruno/pull/9959',
    status: 'PR em análise',
    repo: 'https://github.com/usebruno/bruno',
  },
  {
    nome: 'Flowise',
    descricao: 'Construtor visual de agentes de IA. Menu lateral sincronizado com a rota ao clicar no logo.',
    tags: ['React', 'IA'],
    pr: 'https://github.com/FlowiseAI/Flowise/pull/6580',
    status: 'PR em análise',
    repo: 'https://github.com/FlowiseAI/Flowise',
  },
  {
    nome: 'task_manager',
    descricao: 'API de gerenciamento de tarefas. Paginação nos endpoints de tarefas e usuários.',
    tags: ['API', 'Back-end'],
    pr: 'https://github.com/Navashub/task_manager/pull/18',
    status: 'PR integrado',
    repo: 'https://github.com/Navashub/task_manager',
  },
];

function escapar(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}

function renderizarProjetos() {
  const grade = document.getElementById('grade-projetos');
  grade.innerHTML = projetos.map((p) => {
    const acoes = [
      p.demo && `<a class="principal" href="${p.demo}" target="_blank" rel="noopener">Acessar</a>`,
      p.codigo && `<a href="${p.codigo}" target="_blank" rel="noopener">Código</a>`,
    ].filter(Boolean);

    return `
      <article class="projeto">
        <h3>${escapar(p.nome)}</h3>
        <p>${escapar(p.descricao)}</p>
        <ul class="tags">${p.tags.map((t) => `<li>${escapar(t)}</li>`).join('')}</ul>
        <div class="acoes">${acoes.length ? acoes.join('') : '<span class="privado">Repositório privado</span>'}</div>
      </article>`;
  }).join('');
}

function renderizarContribuicoes() {
  const grade = document.getElementById('grade-contribuicoes');
  grade.innerHTML = contribuicoes.map((c, i) => {
    const linkPr = c.pr || PRS + encodeURIComponent(c.busca);
    return `
      <article class="projeto">
        <h3>${escapar(c.nome)}</h3>
        <p>${escapar(c.descricao)}</p>
        <p class="status" id="status-${i}">${escapar(c.status)}</p>
        <ul class="tags">${c.tags.map((t) => `<li>${escapar(t)}</li>`).join('')}</ul>
        <div class="acoes">
          <a class="principal" href="${linkPr}" target="_blank" rel="noopener">${c.pr ? 'Ver PR' : 'Ver PRs'}</a>
          <a href="${c.repo}" target="_blank" rel="noopener">Repositório</a>
        </div>
      </article>`;
  }).join('');

  // Status ao vivo pela API do GitHub; se falhar (ex.: limite de 60 consultas/hora), fica o texto fixo
  contribuicoes.forEach((c, i) => {
    const alvo = document.getElementById('status-' + i);

    // PR único: integrado, em análise ou fechado
    const pr = c.pr?.match(/github\.com\/([^/]+\/[^/]+)\/pull\/(\d+)/);
    if (pr) {
      fetch(`https://api.github.com/repos/${pr[1]}/pulls/${pr[2]}`)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((d) => {
          alvo.textContent = d.merged ? 'PR integrado ✅' : d.state === 'open' ? 'PR em análise' : 'PR fechado';
        })
        .catch(() => {});
      return;
    }

    // Vários PRs no mesmo projeto: contagem de integrados e em análise
    if (!c.busca) return;
    const contar = (filtro) => fetch('https://api.github.com/search/issues?per_page=1&q=' + encodeURIComponent(c.busca + ' ' + filtro))
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => d.total_count);
    Promise.all([contar('is:merged'), contar('is:open')])
      .then(([integrados, abertos]) => {
        alvo.textContent = `${integrados} PRs integrados · ${abertos} em análise`;
      })
      .catch(() => {});
  });
}

// Menu para celular
function configurarMenu() {
  const botao = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu');

  botao.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', String(aberto));
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
    });
  });
}

// Fundo de partículas (substitui o vídeo de 49 MB)
function iniciarParticulas() {
  const canvas = document.getElementById('particulas');
  const ctx = canvas.getContext('2d');
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let particulas = [];
  let largura = 0;
  let altura = 0;

  function redimensionar() {
    const dpr = window.devicePixelRatio || 1;
    largura = window.innerWidth;
    altura = window.innerHeight;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const quantidade = Math.min(90, Math.floor((largura * altura) / 14000));
    particulas = Array.from({ length: quantidade }, () => ({
      x: Math.random() * largura,
      y: Math.random() * altura,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.6,
    }));
  }

  function desenhar() {
    ctx.clearRect(0, 0, largura, altura);

    for (let i = 0; i < particulas.length; i++) {
      const a = particulas[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > largura) a.vx *= -1;
      if (a.y < 0 || a.y > altura) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particulas.length; j++) {
        const b = particulas[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 120) {
          ctx.strokeStyle = `rgba(239, 68, 68, ${0.22 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    if (!reduzirMovimento) requestAnimationFrame(desenhar);
  }

  redimensionar();
  window.addEventListener('resize', () => {
    redimensionar();
    if (reduzirMovimento) desenhar();
  });
  desenhar();
}

document.getElementById('ano').textContent = new Date().getFullYear();
renderizarProjetos();
renderizarContribuicoes();
configurarMenu();
iniciarParticulas();
