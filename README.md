# CSR AudioVisual

## Editar o conteúdo

Abra [`dist/conteudo.js`](dist/conteudo.js) no Bloco de Notas ou no VS Code. Salve em UTF-8 e atualize `dist/index.html` no navegador para conferir. Alterações de conteúdo funcionam sem instalar ferramentas ou compilar o site.

- **Textos e links** ficam nas seções `site`, `capa`, `apresentacao`, `portfolio`, `planos` e `contato`. O aviso e o texto integral das páginas legais ficam em `aviso` e `documentos`.
- **Fotos** ficam em `dist/assets`. Use o caminho relativo, como `assets/meu-ensaio/foto-01.jpg`. O nome, a extensão e as maiúsculas precisam corresponder ao arquivo. Também é possível usar um link HTTPS direto para a imagem.
- **Categorias e galerias** ficam em `portfolio`. Adicione um nome em `categorias` e use esse mesmo nome no campo `categoria` de uma galeria. Copie um bloco da lista `galerias` para criar outro. A primeira entrada de `fotos` vira a capa.
- **Planos** ficam em `planos.lista`. Copie um bloco para criar outro. Em `preco`, use um número em reais como `590` ou `590.50`. Para exibir um texto, escreva entre aspas, como `'Sob consulta'`.

### Exemplo de galeria

```js
{
  titulo: 'Ensaio no Centro',
  categoria: 'Eventos',
  fotos: [
    { arquivo: 'assets/centro/foto-01.jpg', descricao: 'Fachada à noite', legenda: 'A chegada' },
    { arquivo: 'assets/centro/foto-02.jpg', descricao: 'Pessoas na calçada' },
  ],
},
```

Adicione `'Eventos'` na lista `categorias` e cole o exemplo dentro de `galerias`. Para incluir mais fotos, acrescente linhas em `fotos`. O campo `descricao` descreve a imagem para leitores de tela. `legenda` é opcional. Para galerias grandes, informe `largura` e `altura` em pixels quando souber as medidas.

Para fotos mais leves, exporte `arquivo` em WebP com até 1920 pixels no lado maior. Você pode informar também `miniatura: 'assets/centro/foto-01-mini.webp'` com uma cópia da mesma foto de até 720 pixels no lado maior. A grade usa a miniatura e a ampliação usa o arquivo maior.

### Atualizar o site publicado

No GitHub, selecione a branch `gh-pages` e edite `conteudo.js` na raiz. Para novas fotos, envie os arquivos para a pasta `assets` dessa mesma branch. O GitHub Pages publica os commits dessa branch. A versão do projeto na branch `main` usa `dist/conteudo.js`, por isso atualize também esse arquivo se você trabalha nas duas versões.

Deixe os textos entre aspas e uma vírgula entre os itens das listas. Nos blocos `html` dos documentos, edite os textos e os endereços de `href`, mantendo as tags que estruturam o documento.
