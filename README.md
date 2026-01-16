# React PDF Generator

Aplicação React para geração de PDFs **100% client-side** usando `@react-pdf/renderer`. Não utiliza HTML/imagem - renderiza diretamente para PDF usando primitivos próprios.

## Tecnologias

- **React 19** + TypeScript
- **Vite** - Build tool
- **@react-pdf/renderer** - Geração de PDF client-side
- **Node.js v24.7.0** (ver `.nvmrc`)

## Requisitos

- Node.js v24.7.0 ou superior
- npm ou yarn

## Instalação

```bash
# Clone o projeto ou navegue até a pasta
cd react-pdf-demo

# Use a versão correta do Node (se usar nvm)
nvm use

# Instale as dependências
npm install
```

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento na porta **3000** |
| `npm run build` | Compila o projeto para produção |
| `npm run preview` | Visualiza o build de produção na porta **3000** |
| `npm run lint` | Executa o ESLint |

## Executando o Projeto

### Desenvolvimento

```bash
npm run dev
```

A aplicação abrirá automaticamente em: **http://localhost:3000**

### Produção

```bash
npm run build
npm run preview
```

## Estrutura do Projeto

```
react-pdf-demo/
├── src/
│   ├── components/
│   │   ├── PDFDocument.tsx    # Documento PDF com estilos inline
│   │   └── PDFViewer.tsx      # Interface de preview/download
│   ├── App.tsx                # Componente principal
│   ├── main.tsx               # Entry point
│   └── index.css              # Estilos globais
├── .nvmrc                     # Versão do Node.js
├── vite.config.ts             # Configuração do Vite (porta 3000)
└── package.json
```

## Funcionalidades da Interface

A aplicação oferece três formas de interagir com o PDF:

1. **Visualizar PDF** - Preview inline no navegador
2. **Download PDF** - Baixa o arquivo `.pdf` diretamente
3. **Abrir em Nova Aba** - Abre o PDF em uma nova aba do navegador

## Elementos do PDF de Exemplo

O documento de exemplo (4 páginas) demonstra diversos elementos estilizados:

### Página 1 - Capa
- Header com logo e informações da empresa
- Hero section com título destacado
- Cards de estatísticas (números + labels)
- Callout/citação com destaque
- Grid de cards

### Página 2 - Detalhes
- Grid de features (2 colunas)
- Tabela formatada com header colorido
- Badges/tags coloridas (azul, verde, amarelo)
- Lista com bullets

### Página 3 - Timeline e Métricas
- Timeline vertical com dots
- Barras de progresso coloridas
- Cards de pricing (com destaque)
- Box de oferta especial

### Página 4 - Termos e Assinatura
- Bloco de código (estilo terminal)
- Lista numerada
- Informações de contato
- Área de assinatura dupla
- Links clicáveis

## Como Criar seu Próprio PDF

### 1. Estrutura Básica

```tsx
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 35,
    fontFamily: 'Helvetica',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

const MeuPDF = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Meu Documento</Text>
    </Page>
  </Document>
);
```

### 2. Registrar Fontes Customizadas

```tsx
import { Font } from '@react-pdf/renderer';

Font.register({
  family: 'Roboto',
  fonts: [
    { src: 'URL_DA_FONTE.ttf', fontWeight: 400 },
    { src: 'URL_DA_FONTE_BOLD.ttf', fontWeight: 700 },
  ],
});
```

### 3. Usar o Documento

```tsx
import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';

// Para download
<PDFDownloadLink document={<MeuPDF />} fileName="documento.pdf">
  {({ loading }) => (loading ? 'Gerando...' : 'Download')}
</PDFDownloadLink>

// Para preview
<PDFViewer style={{ width: '100%', height: '500px' }}>
  <MeuPDF />
</PDFViewer>
```

## Componentes Disponíveis no @react-pdf/renderer

| Componente | Equivalente HTML | Descrição |
|------------|------------------|-----------|
| `<Document>` | - | Container raiz do PDF |
| `<Page>` | - | Página do documento |
| `<View>` | `<div>` | Container flexbox |
| `<Text>` | `<p>`, `<span>` | Texto |
| `<Link>` | `<a>` | Link clicável |
| `<Image>` | `<img>` | Imagem |
| `<Canvas>` | `<canvas>` | Desenhos customizados |
| `<Svg>` | `<svg>` | Gráficos vetoriais |

## Estilos Suportados

O `@react-pdf/renderer` suporta um subconjunto do CSS, similar ao React Native:

### Layout (Flexbox)
- `flexDirection`, `justifyContent`, `alignItems`
- `flex`, `flexWrap`, `flexGrow`, `flexShrink`
- `width`, `height`, `minWidth`, `maxWidth`
- `margin`, `padding` (e variantes)

### Texto
- `fontFamily`, `fontSize`, `fontWeight`, `fontStyle`
- `color`, `textAlign`, `textDecoration`
- `lineHeight`, `letterSpacing`

### Background e Bordas
- `backgroundColor`
- `borderWidth`, `borderColor`, `borderStyle`
- `borderRadius` (e variantes)

### Posicionamento
- `position` (relative, absolute)
- `top`, `right`, `bottom`, `left`

## Dicas e Boas Práticas

1. **Use `StyleSheet.create()`** - Melhor performance que estilos inline
2. **Fontes**: Registre fontes antes de usar, ou use as built-in (Helvetica, Times-Roman, Courier)
3. **Imagens**: Suporta URLs remotas e base64
4. **Paginação**: Use `render={({ pageNumber, totalPages }) => ...}` para números de página dinâmicos
5. **Debug**: O preview no navegador facilita o desenvolvimento

## Diferenças do CSS Web

- Não suporta `display: grid` (use flexbox)
- Não suporta `float`
- Não suporta pseudo-elementos (`:before`, `:after`)
- Unidades: use números (pixels) ou strings com `pt`, `in`, `mm`, `cm`

## Recursos Adicionais

- [Documentação Oficial](https://react-pdf.org/)
- [GitHub](https://github.com/diegomura/react-pdf)
- [Playground Online](https://react-pdf.org/repl)

## Licença

MIT
