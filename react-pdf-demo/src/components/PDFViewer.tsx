import { useState } from 'react';
import { PDFDownloadLink, PDFViewer as ReactPDFViewer, BlobProvider } from '@react-pdf/renderer';
import { InvoiceTemplate, ReportTemplate, ResumeTemplate, ProposalTemplate, templates } from '../templates';
import type { TemplateType } from '../templates';

const PDFViewerPage = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('proposal');

  const getTemplateComponent = () => {
    switch (selectedTemplate) {
      case 'invoice':
        return <InvoiceTemplate />;
      case 'report':
        return <ReportTemplate />;
      case 'resume':
        return <ResumeTemplate />;
      case 'proposal':
      default:
        return <ProposalTemplate />;
    }
  };

  const getFileName = () => {
    const names: Record<TemplateType, string> = {
      proposal: 'proposta-comercial.pdf',
      invoice: 'fatura.pdf',
      report: 'relatorio-executivo.pdf',
      resume: 'curriculo.pdf',
    };
    return names[selectedTemplate];
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={headerContentStyle}>
          <h1 style={titleStyle}>
            <span style={logoIconStyle}>📄</span>
            React PDF Generator
          </h1>
          <p style={subtitleStyle}>
            Geração de PDFs client-side com @react-pdf/renderer
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main style={mainStyle}>
        {/* Template Selector */}
        <div style={templateSelectorContainerStyle}>
          <h2 style={sectionTitleStyle}>Escolha um Template</h2>
          <p style={sectionDescStyle}>
            Selecione um dos templates disponíveis para visualizar e baixar
          </p>
          <div style={templateGridStyle}>
            {(Object.keys(templates) as TemplateType[]).map((key) => (
              <div
                key={key}
                onClick={() => {
                  setSelectedTemplate(key);
                  setShowPreview(false);
                }}
                style={{
                  ...templateCardStyle,
                  ...(selectedTemplate === key ? templateCardSelectedStyle : {}),
                }}
              >
                <div style={templateIconStyle}>
                  {key === 'proposal' && '📋'}
                  {key === 'invoice' && '🧾'}
                  {key === 'report' && '📊'}
                  {key === 'resume' && '👤'}
                </div>
                <h3 style={templateCardTitleStyle}>{templates[key].name}</h3>
                <p style={templateCardDescStyle}>{templates[key].description}</p>
                <span style={templateBadgeStyle}>{templates[key].pages} página{templates[key].pages > 1 ? 's' : ''}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={actionsContainerStyle}>
          <h2 style={sectionTitleStyle}>
            {templates[selectedTemplate].name}
          </h2>
          <p style={sectionDescStyle}>
            {templates[selectedTemplate].description}
          </p>

          <div style={buttonsRowStyle}>
            {/* Preview Button */}
            <button
              onClick={() => setShowPreview(!showPreview)}
              style={{
                ...buttonStyle,
                ...(showPreview ? buttonSecondaryStyle : buttonPrimaryStyle),
              }}
            >
              {showPreview ? '✕ Fechar Preview' : '👁️ Visualizar PDF'}
            </button>

            {/* Download Button */}
            <PDFDownloadLink
              document={getTemplateComponent()}
              fileName={getFileName()}
              style={{ textDecoration: 'none' }}
            >
              {({ loading }) => (
                <button
                  style={{
                    ...buttonStyle,
                    ...buttonSuccessStyle,
                    ...(loading ? buttonDisabledStyle : {}),
                  }}
                  disabled={loading}
                >
                  {loading ? '⏳ Gerando...' : '⬇️ Download PDF'}
                </button>
              )}
            </PDFDownloadLink>

            {/* Open in New Tab */}
            <BlobProvider document={getTemplateComponent()}>
              {({ url, loading }) => (
                <button
                  onClick={() => {
                    if (url) {
                      window.open(url, '_blank');
                    }
                  }}
                  style={{
                    ...buttonStyle,
                    ...buttonOutlineStyle,
                    ...(loading || !url ? buttonDisabledStyle : {}),
                  }}
                  disabled={loading || !url}
                >
                  {loading ? '⏳ Preparando...' : '🔗 Abrir em Nova Aba'}
                </button>
              )}
            </BlobProvider>
          </div>
        </div>

        {/* PDF Preview */}
        {showPreview && (
          <div style={previewContainerStyle}>
            <div style={previewHeaderStyle}>
              <h3 style={previewTitleStyle}>Preview: {templates[selectedTemplate].name}</h3>
              <span style={previewBadgeStyle}>{templates[selectedTemplate].pages} página{templates[selectedTemplate].pages > 1 ? 's' : ''}</span>
            </div>
            <div style={previewFrameStyle}>
              <ReactPDFViewer style={{ width: '100%', height: '700px', border: 'none' }} showToolbar={true}>
                {getTemplateComponent()}
              </ReactPDFViewer>
            </div>
          </div>
        )}

        {/* Info Cards */}
        <div style={cardsGridStyle}>
          <div style={cardStyle}>
            <div style={cardIconStyle}>⚡</div>
            <h3 style={cardTitleStyle}>100% Client-Side</h3>
            <p style={cardTextStyle}>
              Sem necessidade de servidor. Todo o processamento é feito no navegador.
            </p>
          </div>

          <div style={cardStyle}>
            <div style={cardIconStyle}>🎨</div>
            <h3 style={cardTitleStyle}>CSS Inline</h3>
            <p style={cardTextStyle}>
              Estilos definidos com StyleSheet.create() similar ao React Native.
            </p>
          </div>

          <div style={cardStyle}>
            <div style={cardIconStyle}>📊</div>
            <h3 style={cardTitleStyle}>Componentes React</h3>
            <p style={cardTextStyle}>
              Use componentes React para criar layouts complexos e reutilizáveis.
            </p>
          </div>

          <div style={cardStyle}>
            <div style={cardIconStyle}>🔤</div>
            <h3 style={cardTitleStyle}>Fontes Customizadas</h3>
            <p style={cardTextStyle}>
              Suporte a Google Fonts e fontes personalizadas via Font.register().
            </p>
          </div>
        </div>

        {/* Code Example */}
        <div style={codeContainerStyle}>
          <h2 style={sectionTitleStyle}>Exemplo de Código</h2>
          <pre style={codeBlockStyle}>
{`import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Roboto',
    fontSize: 11,
    padding: 35,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
});

const MyDocument = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Meu PDF</Text>
    </Page>
  </Document>
);`}
          </pre>
        </div>
      </main>

      {/* Footer */}
      <footer style={footerStyle}>
        <p>
          Criado com <span style={{ color: '#EF4444' }}>♥</span> usando React +
          @react-pdf/renderer
        </p>
        <p style={footerLinksStyle}>
          <a
            href="https://react-pdf.org/"
            target="_blank"
            rel="noopener noreferrer"
            style={footerLinkStyle}
          >
            Documentação
          </a>
          {' • '}
          <a
            href="https://github.com/diegomura/react-pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={footerLinkStyle}
          >
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
};

// Styles
const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#F8FAFC',
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
};

const headerStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
  padding: '40px 20px',
  color: 'white',
  textAlign: 'center',
};

const headerContentStyle: React.CSSProperties = {
  maxWidth: '800px',
  margin: '0 auto',
};

const titleStyle: React.CSSProperties = {
  fontSize: '2.5rem',
  fontWeight: 700,
  margin: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '12px',
};

const logoIconStyle: React.CSSProperties = {
  fontSize: '2rem',
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  opacity: 0.9,
  marginTop: '8px',
};

const mainStyle: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '40px 20px',
};

// Template Selector Styles
const templateSelectorContainerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '16px',
  padding: '32px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  marginBottom: '40px',
  textAlign: 'center',
};

const templateGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '20px',
  marginTop: '24px',
};

const templateCardStyle: React.CSSProperties = {
  backgroundColor: '#F8FAFC',
  borderRadius: '12px',
  padding: '24px',
  cursor: 'pointer',
  transition: 'all 0.2s',
  border: '2px solid transparent',
  textAlign: 'center',
};

const templateCardSelectedStyle: React.CSSProperties = {
  backgroundColor: '#EFF6FF',
  borderColor: '#3B82F6',
  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)',
};

const templateIconStyle: React.CSSProperties = {
  fontSize: '3rem',
  marginBottom: '12px',
};

const templateCardTitleStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  fontWeight: 600,
  color: '#1E293B',
  marginBottom: '8px',
};

const templateCardDescStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: '#64748B',
  lineHeight: 1.5,
  marginBottom: '12px',
};

const templateBadgeStyle: React.CSSProperties = {
  display: 'inline-block',
  backgroundColor: '#DBEAFE',
  color: '#1E40AF',
  padding: '4px 12px',
  borderRadius: '20px',
  fontSize: '0.75rem',
  fontWeight: 500,
};

const cardsGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '20px',
  marginBottom: '40px',
};

const cardStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  transition: 'transform 0.2s, box-shadow 0.2s',
};

const cardIconStyle: React.CSSProperties = {
  fontSize: '2.5rem',
  marginBottom: '12px',
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  fontWeight: 600,
  color: '#1E293B',
  marginBottom: '8px',
};

const cardTextStyle: React.CSSProperties = {
  fontSize: '0.9rem',
  color: '#64748B',
  lineHeight: 1.6,
};

const actionsContainerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '16px',
  padding: '32px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  marginBottom: '40px',
  textAlign: 'center',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#1E293B',
  marginBottom: '12px',
};

const sectionDescStyle: React.CSSProperties = {
  color: '#64748B',
  marginBottom: '24px',
  maxWidth: '600px',
  margin: '0 auto 24px',
};

const buttonsRowStyle: React.CSSProperties = {
  display: 'flex',
  gap: '16px',
  justifyContent: 'center',
  flexWrap: 'wrap',
};

const buttonStyle: React.CSSProperties = {
  padding: '14px 28px',
  fontSize: '1rem',
  fontWeight: 600,
  borderRadius: '10px',
  border: 'none',
  cursor: 'pointer',
  transition: 'all 0.2s',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
};

const buttonPrimaryStyle: React.CSSProperties = {
  backgroundColor: '#3B82F6',
  color: 'white',
};

const buttonSecondaryStyle: React.CSSProperties = {
  backgroundColor: '#64748B',
  color: 'white',
};

const buttonSuccessStyle: React.CSSProperties = {
  backgroundColor: '#10B981',
  color: 'white',
};

const buttonOutlineStyle: React.CSSProperties = {
  backgroundColor: 'transparent',
  color: '#3B82F6',
  border: '2px solid #3B82F6',
};

const buttonDisabledStyle: React.CSSProperties = {
  opacity: 0.6,
  cursor: 'not-allowed',
};

const previewContainerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '16px',
  padding: '24px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  marginBottom: '40px',
};

const previewHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '16px',
};

const previewTitleStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  fontWeight: 600,
  color: '#1E293B',
  margin: 0,
};

const previewBadgeStyle: React.CSSProperties = {
  backgroundColor: '#DBEAFE',
  color: '#1E40AF',
  padding: '4px 12px',
  borderRadius: '20px',
  fontSize: '0.85rem',
  fontWeight: 500,
};

const previewFrameStyle: React.CSSProperties = {
  border: '1px solid #E2E8F0',
  borderRadius: '8px',
  overflow: 'hidden',
};

const codeContainerStyle: React.CSSProperties = {
  backgroundColor: 'white',
  borderRadius: '16px',
  padding: '32px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  marginBottom: '40px',
};

const codeBlockStyle: React.CSSProperties = {
  backgroundColor: '#1E293B',
  color: '#E2E8F0',
  padding: '24px',
  borderRadius: '12px',
  fontSize: '0.85rem',
  lineHeight: 1.6,
  overflow: 'auto',
  fontFamily: "'Fira Code', 'Consolas', monospace",
};

const footerStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '32px 20px',
  backgroundColor: '#1E293B',
  color: '#94A3B8',
};

const footerLinksStyle: React.CSSProperties = {
  marginTop: '8px',
};

const footerLinkStyle: React.CSSProperties = {
  color: '#60A5FA',
  textDecoration: 'none',
};

export default PDFViewerPage;
