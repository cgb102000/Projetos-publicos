# Redimensionar Imagens

Redimensiona e converte várias imagens de uma vez. Tudo acontece no navegador: nenhuma imagem é enviada para servidores.

🌐 [Acessar](https://cgb102000.github.io/Projetos-publicos/Redimensionar%20Imagem/)

## Funcionalidades

- Várias imagens de uma vez, arrastando ou selecionando
- Tamanho em pixels (com atalhos: Full HD, HD, Instagram, Web, Miniatura) ou em porcentagem
- Manter proporção e não aumentar imagens que já são menores
- Saída em JPEG, PNG, WebP ou no mesmo formato da original, com controle de qualidade
- Resumo do antes e depois (tamanho total e % de economia)
- Prévia ampliada, download individual ou de todas em um `.zip`
- Mensagem de erro para arquivos que não são imagens, sem parar as outras

## Tecnologia

- **React 18** e **Ant Design 6** (tema escuro, componentes Upload, Segmented, Slider, Statistic, Image…)
- Sem etapa de build: React, antd e ícones vêm da CDN, e o JSX é escrito com [htm](https://github.com/developit/htm)
- **Canvas** do navegador para redimensionar e converter
- **JSZip** para baixar todas de uma vez

Arquivos:

- `index.html`: carrega as bibliotecas
- `source/scripts/imagem.js`: cálculo de tamanho e conversão (sem React)
- `source/scripts/app.js`: interface com Ant Design

## Versão desktop

O arquivo `index.py` é uma versão para computador feita com Tkinter e Pillow:

```bash
pip install pillow
python index.py
```
