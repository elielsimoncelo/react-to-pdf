import { useState, useCallback } from 'react'
import { pdf } from '@react-pdf/renderer'
import { InvoiceTemplate, ReportTemplate, ResumeTemplate, ProposalTemplate, templates } from './templates'
import type { TemplateType } from './templates'
import HTMLReport from './components/HTMLReport'

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('report')
  const [viewMode, setViewMode] = useState<'html' | 'pdf' | null>(null)
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  // Retorna o componente PDF do template selecionado
  const getTemplateComponent = useCallback(() => {
    switch (selectedTemplate) {
      case 'invoice':
        return <InvoiceTemplate />
      case 'report':
        return <ReportTemplate />
      case 'resume':
        return <ResumeTemplate />
      case 'proposal':
      default:
        return <ProposalTemplate />
    }
  }, [selectedTemplate])

  // Retorna o componente HTML do template (por enquanto só temos o Report)
  const getHTMLComponent = useCallback(() => {
    switch (selectedTemplate) {
      case 'report':
      default:
        return <HTMLReport />
    }
  }, [selectedTemplate])

  // Gera o PDF sob demanda (no clique)
  const generatePDF = useCallback(async () => {
    setIsGenerating(true)
    setPdfUrl(null)

    try {
      const blob = await pdf(getTemplateComponent()).toBlob()
      const url = URL.createObjectURL(blob)
      setPdfUrl(url)
      setViewMode('pdf')
    } catch (error) {
      console.error('Erro ao gerar PDF:', error)
      alert('Erro ao gerar PDF. Verifique o console.')
    } finally {
      setIsGenerating(false)
    }
  }, [getTemplateComponent])

  // Abre o PDF em nova aba (gera sob demanda)
  const openPDFInNewTab = useCallback(async () => {
    setIsGenerating(true)

    try {
      const blob = await pdf(getTemplateComponent()).toBlob()
      const url = URL.createObjectURL(blob)
      window.open(url, '_blank')
    } catch (error) {
      console.error('Erro ao gerar PDF:', error)
      alert('Erro ao gerar PDF. Verifique o console.')
    } finally {
      setIsGenerating(false)
    }
  }, [getTemplateComponent])

  // Download do PDF (gera sob demanda)
  const downloadPDF = useCallback(async () => {
    setIsGenerating(true)

    try {
      const blob = await pdf(getTemplateComponent()).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${selectedTemplate}-${Date.now()}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Erro ao gerar PDF:', error)
      alert('Erro ao gerar PDF. Verifique o console.')
    } finally {
      setIsGenerating(false)
    }
  }, [getTemplateComponent, selectedTemplate])

  // Mostra o HTML inline
  const showHTML = useCallback(() => {
    setPdfUrl(null)
    setViewMode('html')
  }, [])

  // Abre o HTML em nova aba usando Blob
  const openHTMLInNewTab = useCallback(() => {
    const htmlContent = generateHTMLContent()
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    window.open(url, '_blank')
  }, [])

  // Gera o conteúdo HTML como string
  const generateHTMLContent = () => {
    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Relatório de Performance - Q4 2024</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 14px; color: #334155; background: #F8FAFC; }
    .cover { background: #1E3A8A; padding: 80px 40px; text-align: center; margin-bottom: 40px; }
    .cover h1 { font-size: 48px; font-weight: 700; color: #FFF; margin-bottom: 16px; }
    .cover p { font-size: 20px; color: #93C5FD; margin-bottom: 40px; }
    .cover .meta { margin-top: 60px; color: #BFDBFE; font-size: 14px; }
    .cover .logo { font-size: 28px; font-weight: 700; color: #FFF; margin-top: 40px; }
    .main { max-width: 900px; margin: 0 auto; padding: 0 40px 40px; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; padding-bottom: 15px; border-bottom: 2px solid #3B82F6; }
    .header h2 { font-size: 24px; font-weight: 700; color: #1E3A8A; }
    .header span { font-size: 14px; color: #64748B; }
    .summary { background: #EFF6FF; border-radius: 8px; padding: 24px; margin-bottom: 32px; border-left: 4px solid #3B82F6; }
    .summary h3 { font-size: 16px; font-weight: 700; color: #1E40AF; margin-bottom: 12px; }
    .summary p { font-size: 14px; color: #475569; line-height: 1.7; }
    .section { margin-bottom: 32px; }
    .section h3 { font-size: 18px; font-weight: 700; color: #1E40AF; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 1px solid #DBEAFE; }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
    .kpi-card { background: #FFF; border-radius: 8px; padding: 20px; text-align: center; border: 1px solid #E2E8F0; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .kpi-card .value { font-size: 32px; font-weight: 700; color: #1E293B; }
    .kpi-card .label { font-size: 12px; color: #64748B; margin: 4px 0 8px; }
    .kpi-card .change { font-size: 14px; font-weight: 600; }
    .kpi-card .change.positive { color: #10B981; }
    .chart { background: #FFF; border-radius: 8px; padding: 24px; border: 1px solid #E2E8F0; }
    .bar-row { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
    .bar-row .label { width: 50px; font-size: 13px; color: #64748B; }
    .bar-row .track { flex: 1; height: 20px; background: #E2E8F0; border-radius: 4px; overflow: hidden; }
    .bar-row .fill { height: 20px; background: #3B82F6; border-radius: 4px; }
    .bar-row .value { width: 50px; font-size: 13px; color: #1E293B; text-align: right; }
    table { width: 100%; border-collapse: collapse; border-radius: 8px; overflow: hidden; }
    th { background: #1E40AF; padding: 14px 16px; font-size: 13px; font-weight: 700; color: #FFF; text-align: left; }
    td { padding: 14px 16px; font-size: 14px; color: #334155; border-bottom: 1px solid #E2E8F0; }
    tr:nth-child(even) { background: #F8FAFC; }
    .two-col { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-bottom: 32px; }
    .bullet-list { list-style: none; }
    .bullet-list li { display: flex; align-items: flex-start; margin-bottom: 10px; }
    .bullet-list li span.dot { color: #3B82F6; margin-right: 10px; font-size: 10px; line-height: 1.8; }
    .callout { background: #FEF3C7; border-radius: 8px; padding: 20px; margin-bottom: 32px; border-left: 4px solid #F59E0B; }
    .callout h4 { font-size: 14px; font-weight: 700; color: #92400E; margin-bottom: 8px; }
    .callout p { font-size: 14px; color: #92400E; line-height: 1.5; }
    .footer { text-align: center; padding-top: 20px; border-top: 1px solid #E2E8F0; font-size: 12px; color: #94A3B8; }
  </style>
</head>
<body>
  <div class="cover">
    <h1>Relatório de Performance</h1>
    <p>Análise Trimestral Q4 2024</p>
    <div class="meta">
      <p>Preparado por: Departamento de Analytics</p>
      <p>Janeiro 2025</p>
    </div>
    <p class="logo">TechCorp Solutions</p>
  </div>

  <div class="main">
    <div class="header">
      <h2>Relatório de Performance</h2>
      <span>Janeiro 2025</span>
    </div>

    <div class="summary">
      <h3>Resumo Executivo</h3>
      <p>O quarto trimestre de 2024 apresentou resultados excepcionais, com crescimento de 18% na receita total comparado ao trimestre anterior. A aquisição de 142 novos clientes e a redução do churn rate para 3.2% demonstram a solidez da nossa estratégia de mercado e a qualidade dos nossos serviços.</p>
    </div>

    <div class="section">
      <h3>Indicadores Chave de Performance</h3>
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="value">R$ 2.4M</div>
          <div class="label">Receita Total</div>
          <div class="change positive">+18%</div>
        </div>
        <div class="kpi-card">
          <div class="value">142</div>
          <div class="label">Novos Clientes</div>
          <div class="change positive">+25%</div>
        </div>
        <div class="kpi-card">
          <div class="value">R$ 16.9K</div>
          <div class="label">Ticket Médio</div>
          <div class="change positive">+8%</div>
        </div>
        <div class="kpi-card">
          <div class="value">3.2%</div>
          <div class="label">Churn Rate</div>
          <div class="change positive">-12%</div>
        </div>
      </div>
    </div>

    <div class="section">
      <h3>Evolução Mensal de Vendas</h3>
      <div class="chart">
        <div class="bar-row"><span class="label">Jan</span><div class="track"><div class="fill" style="width: 75%"></div></div><span class="value">75%</span></div>
        <div class="bar-row"><span class="label">Fev</span><div class="track"><div class="fill" style="width: 82%"></div></div><span class="value">82%</span></div>
        <div class="bar-row"><span class="label">Mar</span><div class="track"><div class="fill" style="width: 68%"></div></div><span class="value">68%</span></div>
        <div class="bar-row"><span class="label">Abr</span><div class="track"><div class="fill" style="width: 90%"></div></div><span class="value">90%</span></div>
        <div class="bar-row"><span class="label">Mai</span><div class="track"><div class="fill" style="width: 85%"></div></div><span class="value">85%</span></div>
        <div class="bar-row"><span class="label">Jun</span><div class="track"><div class="fill" style="width: 95%"></div></div><span class="value">95%</span></div>
      </div>
    </div>

    <div class="section">
      <h3>Performance por Produto</h3>
      <table>
        <thead>
          <tr>
            <th>Produto</th>
            <th>Vendas</th>
            <th>Receita</th>
            <th>Crescimento</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Enterprise Suite</td><td>45</td><td>R$ 675.000</td><td style="color: #10B981; font-weight: 600">+22%</td></tr>
          <tr><td>Professional</td><td>128</td><td>R$ 512.000</td><td style="color: #10B981; font-weight: 600">+15%</td></tr>
          <tr><td>Starter</td><td>312</td><td>R$ 156.000</td><td style="color: #10B981; font-weight: 600">+8%</td></tr>
          <tr><td>Consultoria</td><td>24</td><td>R$ 480.000</td><td style="color: #10B981; font-weight: 600">+35%</td></tr>
        </tbody>
      </table>
    </div>

    <div class="two-col">
      <div>
        <h3 style="font-size: 18px; font-weight: 700; color: #1E40AF; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 1px solid #DBEAFE;">Destaques Positivos</h3>
        <ul class="bullet-list">
          <li><span class="dot">●</span> Crescimento de 35% em consultoria</li>
          <li><span class="dot">●</span> Redução significativa no churn rate</li>
          <li><span class="dot">●</span> Aumento do ticket médio em 8%</li>
          <li><span class="dot">●</span> NPS de 72 pontos (excelente)</li>
        </ul>
      </div>
      <div>
        <h3 style="font-size: 18px; font-weight: 700; color: #1E40AF; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 1px solid #DBEAFE;">Pontos de Atenção</h3>
        <ul class="bullet-list">
          <li><span class="dot">●</span> Tempo médio de onboarding elevado</li>
          <li><span class="dot">●</span> Capacidade de suporte no limite</li>
          <li><span class="dot">●</span> Necessidade de mais desenvolvedores</li>
        </ul>
      </div>
    </div>

    <div class="callout">
      <h4>Recomendação</h4>
      <p>Com base nos dados analisados, recomendamos investimento em expansão da equipe de suporte e desenvolvimento para suportar o crescimento projetado de 25% para o próximo trimestre.</p>
    </div>

    <div class="footer">
      TechCorp Solutions - Confidencial
    </div>
  </div>
</body>
</html>`
  }

  // Limpa a visualização
  const clearView = useCallback(() => {
    setViewMode(null)
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl)
      setPdfUrl(null)
    }
  }, [pdfUrl])

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>React PDF Generator</h1>
        <p style={styles.subtitle}>Geração de PDF 100% client-side - Sob demanda, no clique do botão</p>
      </header>

      {/* Template Selector */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>1. Escolha o Template</h2>
        <div style={styles.templateGrid}>
          {(Object.keys(templates) as TemplateType[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setSelectedTemplate(key)
                clearView()
              }}
              style={{
                ...styles.templateCard,
                ...(selectedTemplate === key ? styles.templateCardSelected : {}),
              }}
            >
              <span style={styles.templateIcon}>
                {key === 'proposal' && '📋'}
                {key === 'invoice' && '🧾'}
                {key === 'report' && '📊'}
                {key === 'resume' && '👤'}
              </span>
              <span style={styles.templateName}>{templates[key].name}</span>
              <span style={styles.templatePages}>{templates[key].pages} pág.</span>
            </button>
          ))}
        </div>
      </section>

      {/* Action Buttons */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>2. Visualizar / Gerar</h2>
        <p style={styles.sectionDesc}>
          Template selecionado: <strong>{templates[selectedTemplate].name}</strong>
        </p>

        <div style={styles.buttonGrid}>
          {/* HTML Actions */}
          <div style={styles.buttonGroup}>
            <h3 style={styles.buttonGroupTitle}>HTML</h3>
            <button
              type="button"
              onClick={showHTML}
              style={{ ...styles.button, ...styles.buttonPrimary }}
              disabled={isGenerating}
            >
              👁️ Ver HTML Inline
            </button>
            <button
              type="button"
              onClick={openHTMLInNewTab}
              style={{ ...styles.button, ...styles.buttonOutline }}
              disabled={isGenerating}
            >
              🔗 Abrir HTML Nova Aba
            </button>
          </div>

          {/* PDF Actions */}
          <div style={styles.buttonGroup}>
            <h3 style={styles.buttonGroupTitle}>PDF (Gerado no Clique)</h3>
            <button
              type="button"
              onClick={generatePDF}
              style={{ ...styles.button, ...styles.buttonSuccess }}
              disabled={isGenerating}
            >
              {isGenerating ? '⏳ Gerando...' : '📄 Gerar PDF Inline'}
            </button>
            <button
              type="button"
              onClick={openPDFInNewTab}
              style={{ ...styles.button, ...styles.buttonPurple }}
              disabled={isGenerating}
            >
              {isGenerating ? '⏳...' : '🔗 Abrir PDF Nova Aba'}
            </button>
            <button
              type="button"
              onClick={downloadPDF}
              style={{ ...styles.button, ...styles.buttonOrange }}
              disabled={isGenerating}
            >
              {isGenerating ? '⏳...' : '⬇️ Download PDF'}
            </button>
          </div>
        </div>

        {viewMode && (
          <button
            type="button"
            onClick={clearView}
            style={{ ...styles.button, ...styles.buttonGray, marginTop: '16px' }}
          >
            ✕ Fechar Visualização
          </button>
        )}
      </section>

      {/* Preview Area */}
      {viewMode && (
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            3. Visualização: {viewMode === 'html' ? 'HTML' : 'PDF'}
          </h2>

          <div style={styles.previewBadge}>
            {viewMode === 'html' ? '🌐 HTML renderizado no navegador' : '📄 PDF gerado via @react-pdf/renderer'}
          </div>

          <div style={styles.previewContainer}>
            {viewMode === 'html' ? (
              <div style={styles.htmlPreview}>
                {getHTMLComponent()}
              </div>
            ) : pdfUrl ? (
              <iframe
                src={pdfUrl}
                style={styles.pdfFrame}
                title="PDF Preview"
              />
            ) : (
              <div style={styles.loading}>Gerando PDF...</div>
            )}
          </div>
        </section>
      )}

      {/* Info Section */}
      <section style={styles.infoSection}>
        <h2 style={styles.sectionTitle}>Como Funciona</h2>
        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <span style={styles.infoIcon}>⚡</span>
            <h3>Sob Demanda</h3>
            <p>PDF é gerado apenas quando você clica no botão, não na subida da aplicação</p>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoIcon}>💻</span>
            <h3>100% Client-Side</h3>
            <p>Todo processamento acontece no navegador do cliente, sem servidor</p>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoIcon}>🔄</span>
            <h3>Dados Dinâmicos</h3>
            <p>Os dados podem vir de API, formulário, ou qualquer fonte - nada é fixo</p>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoIcon}>📱</span>
            <h3>Temporário</h3>
            <p>PDF é armazenado em blob URL temporário na memória do navegador</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>React + @react-pdf/renderer | Geração de PDF 100% client-side</p>
      </footer>
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#F1F5F9',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  header: {
    background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)',
    padding: '40px 20px',
    textAlign: 'center',
    color: '#FFF',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 700,
    margin: 0,
  },
  subtitle: {
    fontSize: '1rem',
    opacity: 0.8,
    marginTop: '8px',
  },
  section: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '32px 20px',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: '16px',
  },
  sectionDesc: {
    color: '#64748B',
    marginBottom: '20px',
  },
  templateGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '12px',
  },
  templateCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: '#FFF',
    border: '2px solid #E2E8F0',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  templateCardSelected: {
    borderColor: '#3B82F6',
    backgroundColor: '#EFF6FF',
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)',
  },
  templateIcon: {
    fontSize: '2rem',
    marginBottom: '8px',
  },
  templateName: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#1E293B',
    marginBottom: '4px',
  },
  templatePages: {
    fontSize: '0.75rem',
    color: '#64748B',
  },
  buttonGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  buttonGroup: {
    backgroundColor: '#FFF',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  buttonGroupTitle: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#64748B',
    marginBottom: '12px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  button: {
    width: '100%',
    padding: '12px 20px',
    fontSize: '0.95rem',
    fontWeight: 600,
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginBottom: '8px',
    transition: 'all 0.2s',
  },
  buttonPrimary: {
    backgroundColor: '#3B82F6',
    color: '#FFF',
  },
  buttonOutline: {
    backgroundColor: '#FFF',
    color: '#3B82F6',
    border: '2px solid #3B82F6',
  },
  buttonSuccess: {
    backgroundColor: '#10B981',
    color: '#FFF',
  },
  buttonPurple: {
    backgroundColor: '#8B5CF6',
    color: '#FFF',
  },
  buttonOrange: {
    backgroundColor: '#F59E0B',
    color: '#FFF',
  },
  buttonGray: {
    backgroundColor: '#64748B',
    color: '#FFF',
    width: 'auto',
    display: 'block',
    margin: '16px auto 0',
  },
  previewBadge: {
    display: 'inline-block',
    backgroundColor: '#DBEAFE',
    color: '#1E40AF',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: 500,
    marginBottom: '16px',
  },
  previewContainer: {
    backgroundColor: '#FFF',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
    border: '1px solid #E2E8F0',
  },
  htmlPreview: {
    maxHeight: '800px',
    overflow: 'auto',
  },
  pdfFrame: {
    width: '100%',
    height: '800px',
    border: 'none',
  },
  loading: {
    padding: '60px',
    textAlign: 'center',
    color: '#64748B',
    fontSize: '1.1rem',
  },
  infoSection: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '32px 20px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },
  infoCard: {
    backgroundColor: '#FFF',
    padding: '20px',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  infoIcon: {
    fontSize: '2rem',
    display: 'block',
    marginBottom: '12px',
  },
  footer: {
    textAlign: 'center',
    padding: '24px',
    backgroundColor: '#1E293B',
    color: '#94A3B8',
    fontSize: '0.9rem',
  },
}

export default App
