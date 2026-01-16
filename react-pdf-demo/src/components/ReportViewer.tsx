import { useState } from 'react';
import { PDFDownloadLink, PDFViewer as ReactPDFViewer, BlobProvider } from '@react-pdf/renderer';
import { ReportTemplate } from '../templates';
import HTMLReport from './HTMLReport';

type ViewMode = 'html' | 'pdf';

const ReportViewer = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('html');
  const [showPDFPreview, setShowPDFPreview] = useState(false);

  return (
    <div style={containerStyle}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={headerContentStyle}>
          <h1 style={titleStyle}>
            Visualizador de Relatório
          </h1>
          <p style={subtitleStyle}>
            Compare a versão HTML com a versão PDF - Mesmo conteúdo, diferentes formatos
          </p>
        </div>
      </header>

      {/* Toggle Controls */}
      <div style={controlsContainerStyle}>
        <div style={toggleContainerStyle}>
          <button
            onClick={() => setViewMode('html')}
            style={{
              ...toggleButtonStyle,
              ...(viewMode === 'html' ? toggleActiveStyle : {}),
            }}
          >
            📄 Ver em HTML
          </button>
          <button
            onClick={() => setViewMode('pdf')}
            style={{
              ...toggleButtonStyle,
              ...(viewMode === 'pdf' ? toggleActiveStyle : {}),
            }}
          >
            📑 Ver em PDF
          </button>
        </div>

        {viewMode === 'pdf' && (
          <div style={pdfActionsStyle}>
            <button
              onClick={() => setShowPDFPreview(!showPDFPreview)}
              style={actionButtonStyle}
            >
              {showPDFPreview ? '✕ Fechar Preview' : '👁️ Preview Inline'}
            </button>

            <PDFDownloadLink
              document={<ReportTemplate />}
              fileName="relatorio-q4-2024.pdf"
              style={{ textDecoration: 'none' }}
            >
              {({ loading }) => (
                <button
                  style={{
                    ...actionButtonStyle,
                    ...downloadButtonStyle,
                    opacity: loading ? 0.6 : 1,
                  }}
                  disabled={loading}
                >
                  {loading ? '⏳ Gerando...' : '⬇️ Download PDF'}
                </button>
              )}
            </PDFDownloadLink>

            <BlobProvider document={<ReportTemplate />}>
              {({ url, loading }) => (
                <button
                  onClick={() => url && window.open(url, '_blank')}
                  style={{
                    ...actionButtonStyle,
                    ...openButtonStyle,
                    opacity: loading || !url ? 0.6 : 1,
                  }}
                  disabled={loading || !url}
                >
                  {loading ? '⏳...' : '🔗 Nova Aba'}
                </button>
              )}
            </BlobProvider>
          </div>
        )}
      </div>

      {/* Content Area */}
      <main style={mainStyle}>
        {/* Info Badge */}
        <div style={infoBadgeStyle}>
          <span style={infoBadgeIconStyle}>
            {viewMode === 'html' ? '🌐' : '📄'}
          </span>
          <span>
            {viewMode === 'html'
              ? 'Visualização HTML - Renderizado diretamente no navegador'
              : 'Visualização PDF - Gerado com @react-pdf/renderer'}
          </span>
        </div>

        {viewMode === 'html' ? (
          /* HTML Version */
          <div style={htmlContainerStyle}>
            <HTMLReport />
          </div>
        ) : (
          /* PDF Version */
          <div style={pdfContainerStyle}>
            {showPDFPreview ? (
              <div style={pdfPreviewWrapperStyle}>
                <ReactPDFViewer
                  style={{ width: '100%', height: '800px', border: 'none' }}
                  showToolbar={true}
                >
                  <ReportTemplate />
                </ReactPDFViewer>
              </div>
            ) : (
              <div style={pdfPlaceholderStyle}>
                <div style={placeholderIconStyle}>📑</div>
                <h3 style={placeholderTitleStyle}>PDF Pronto para Download</h3>
                <p style={placeholderTextStyle}>
                  Clique em "Preview Inline" para visualizar o PDF aqui, ou use os botões acima para baixar ou abrir em nova aba.
                </p>
                <div style={placeholderFeaturesStyle}>
                  <div style={featureItemStyle}>
                    <span style={featureIconStyle}>✓</span>
                    <span>3 páginas formatadas</span>
                  </div>
                  <div style={featureItemStyle}>
                    <span style={featureIconStyle}>✓</span>
                    <span>Capa profissional</span>
                  </div>
                  <div style={featureItemStyle}>
                    <span style={featureIconStyle}>✓</span>
                    <span>Gráficos e tabelas</span>
                  </div>
                  <div style={featureItemStyle}>
                    <span style={featureIconStyle}>✓</span>
                    <span>Pronto para impressão</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Comparison Info */}
      <section style={comparisonSectionStyle}>
        <h2 style={comparisonTitleStyle}>HTML vs PDF: Comparação</h2>
        <div style={comparisonGridStyle}>
          <div style={comparisonCardStyle}>
            <h3 style={comparisonCardTitleStyle}>🌐 Versão HTML</h3>
            <ul style={comparisonListStyle}>
              <li>Renderização nativa do navegador</li>
              <li>Responsivo e interativo</li>
              <li>Ideal para visualização online</li>
              <li>CSS padrão da web</li>
            </ul>
          </div>
          <div style={comparisonCardStyle}>
            <h3 style={comparisonCardTitleStyle}>📄 Versão PDF</h3>
            <ul style={comparisonListStyle}>
              <li>Gerado com @react-pdf/renderer</li>
              <li>Layout fixo para impressão</li>
              <li>Ideal para download/envio</li>
              <li>CSS adaptado (StyleSheet)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={footerStyle}>
        <p>
          Demonstração de geração de PDF client-side com React
        </p>
      </footer>
    </div>
  );
};

// Styles
const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#F1F5F9',
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
};

const headerStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)',
  padding: '32px 20px',
  color: 'white',
  textAlign: 'center',
};

const headerContentStyle: React.CSSProperties = {
  maxWidth: '800px',
  margin: '0 auto',
};

const titleStyle: React.CSSProperties = {
  fontSize: '2rem',
  fontWeight: 700,
  margin: 0,
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '1rem',
  opacity: 0.8,
  marginTop: '8px',
};

const controlsContainerStyle: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  padding: '20px',
  borderBottom: '1px solid #E2E8F0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '16px',
  position: 'sticky',
  top: 0,
  zIndex: 100,
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
};

const toggleContainerStyle: React.CSSProperties = {
  display: 'flex',
  gap: '4px',
  backgroundColor: '#F1F5F9',
  padding: '4px',
  borderRadius: '12px',
};

const toggleButtonStyle: React.CSSProperties = {
  padding: '12px 24px',
  fontSize: '1rem',
  fontWeight: 600,
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  color: '#64748B',
  transition: 'all 0.2s',
};

const toggleActiveStyle: React.CSSProperties = {
  backgroundColor: '#3B82F6',
  color: '#FFFFFF',
  boxShadow: '0 2px 8px rgba(59, 130, 246, 0.3)',
};

const pdfActionsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '12px',
  flexWrap: 'wrap',
  justifyContent: 'center',
};

const actionButtonStyle: React.CSSProperties = {
  padding: '10px 20px',
  fontSize: '0.9rem',
  fontWeight: 600,
  border: '2px solid #3B82F6',
  borderRadius: '8px',
  cursor: 'pointer',
  backgroundColor: '#FFFFFF',
  color: '#3B82F6',
  transition: 'all 0.2s',
};

const downloadButtonStyle: React.CSSProperties = {
  backgroundColor: '#10B981',
  borderColor: '#10B981',
  color: '#FFFFFF',
};

const openButtonStyle: React.CSSProperties = {
  backgroundColor: '#8B5CF6',
  borderColor: '#8B5CF6',
  color: '#FFFFFF',
};

const mainStyle: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '24px 20px',
};

const infoBadgeStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  backgroundColor: '#DBEAFE',
  color: '#1E40AF',
  padding: '8px 16px',
  borderRadius: '20px',
  fontSize: '0.9rem',
  fontWeight: 500,
  marginBottom: '20px',
};

const infoBadgeIconStyle: React.CSSProperties = {
  fontSize: '1.2rem',
};

const htmlContainerStyle: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
};

const pdfContainerStyle: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
};

const pdfPreviewWrapperStyle: React.CSSProperties = {
  padding: '0',
};

const pdfPlaceholderStyle: React.CSSProperties = {
  padding: '60px 40px',
  textAlign: 'center',
  backgroundColor: '#F8FAFC',
};

const placeholderIconStyle: React.CSSProperties = {
  fontSize: '4rem',
  marginBottom: '20px',
};

const placeholderTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#1E293B',
  marginBottom: '12px',
};

const placeholderTextStyle: React.CSSProperties = {
  fontSize: '1rem',
  color: '#64748B',
  marginBottom: '32px',
  maxWidth: '500px',
  margin: '0 auto 32px',
};

const placeholderFeaturesStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  gap: '24px',
  flexWrap: 'wrap',
};

const featureItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontSize: '0.9rem',
  color: '#475569',
};

const featureIconStyle: React.CSSProperties = {
  color: '#10B981',
  fontWeight: 700,
};

const comparisonSectionStyle: React.CSSProperties = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '40px 20px',
};

const comparisonTitleStyle: React.CSSProperties = {
  fontSize: '1.5rem',
  fontWeight: 700,
  color: '#1E293B',
  textAlign: 'center',
  marginBottom: '24px',
};

const comparisonGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '20px',
};

const comparisonCardStyle: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
};

const comparisonCardTitleStyle: React.CSSProperties = {
  fontSize: '1.1rem',
  fontWeight: 600,
  color: '#1E293B',
  marginBottom: '16px',
};

const comparisonListStyle: React.CSSProperties = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  color: '#64748B',
  lineHeight: 2,
};

const footerStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '24px 20px',
  backgroundColor: '#1E293B',
  color: '#94A3B8',
  fontSize: '0.9rem',
};

export default ReportViewer;
