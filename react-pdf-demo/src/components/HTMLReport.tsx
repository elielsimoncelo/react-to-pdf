import React from 'react';

// Dados do relatório (mesmos usados no PDF)
const reportData = {
  title: 'Relatório de Performance',
  subtitle: 'Análise Trimestral Q4 2024',
  company: 'TechCorp Solutions',
  author: 'Departamento de Analytics',
  date: 'Janeiro 2025',
  kpis: [
    { label: 'Receita Total', value: 'R$ 2.4M', change: '+18%', positive: true },
    { label: 'Novos Clientes', value: '142', change: '+25%', positive: true },
    { label: 'Ticket Médio', value: 'R$ 16.9K', change: '+8%', positive: true },
    { label: 'Churn Rate', value: '3.2%', change: '-12%', positive: true },
  ],
  chartData: [
    { label: 'Jan', value: 75 },
    { label: 'Fev', value: 82 },
    { label: 'Mar', value: 68 },
    { label: 'Abr', value: 90 },
    { label: 'Mai', value: 85 },
    { label: 'Jun', value: 95 },
  ],
  tableData: [
    { produto: 'Enterprise Suite', vendas: '45', receita: 'R$ 675.000', crescimento: '+22%' },
    { produto: 'Professional', vendas: '128', receita: 'R$ 512.000', crescimento: '+15%' },
    { produto: 'Starter', vendas: '312', receita: 'R$ 156.000', crescimento: '+8%' },
    { produto: 'Consultoria', vendas: '24', receita: 'R$ 480.000', crescimento: '+35%' },
  ],
  highlights: [
    'Crescimento de 35% em consultoria',
    'Redução significativa no churn rate',
    'Aumento do ticket médio em 8%',
    'NPS de 72 pontos (excelente)',
  ],
  concerns: [
    'Tempo médio de onboarding elevado',
    'Capacidade de suporte no limite',
    'Necessidade de mais desenvolvedores',
  ],
};

const HTMLReport: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Cover Section */}
      <section style={styles.coverSection}>
        <div style={styles.coverContent}>
          <h1 style={styles.coverTitle}>{reportData.title}</h1>
          <p style={styles.coverSubtitle}>{reportData.subtitle}</p>
          <div style={styles.coverMeta}>
            <p style={styles.coverMetaText}>Preparado por: {reportData.author}</p>
            <p style={styles.coverMetaText}>{reportData.date}</p>
          </div>
          <p style={styles.coverLogo}>{reportData.company}</p>
        </div>
      </section>

      {/* Main Content */}
      <section style={styles.mainSection}>
        {/* Header */}
        <header style={styles.header}>
          <h2 style={styles.headerTitle}>{reportData.title}</h2>
          <span style={styles.headerDate}>{reportData.date}</span>
        </header>

        {/* Executive Summary */}
        <div style={styles.summaryBox}>
          <h3 style={styles.summaryTitle}>Resumo Executivo</h3>
          <p style={styles.summaryText}>
            O quarto trimestre de 2024 apresentou resultados excepcionais, com crescimento
            de 18% na receita total comparado ao trimestre anterior. A aquisição de 142 novos
            clientes e a redução do churn rate para 3.2% demonstram a solidez da nossa
            estratégia de mercado e a qualidade dos nossos serviços.
          </p>
        </div>

        {/* KPI Cards */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Indicadores Chave de Performance</h3>
          <div style={styles.kpiContainer}>
            {reportData.kpis.map((kpi, index) => (
              <div key={index} style={styles.kpiCard}>
                <span style={styles.kpiValue}>{kpi.value}</span>
                <span style={styles.kpiLabel}>{kpi.label}</span>
                <span style={{
                  ...styles.kpiChange,
                  color: kpi.positive ? '#10B981' : '#EF4444'
                }}>
                  {kpi.change}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Evolução Mensal de Vendas</h3>
          <div style={styles.chartContainer}>
            {reportData.chartData.map((item, index) => (
              <div key={index} style={styles.barRow}>
                <span style={styles.barLabel}>{item.label}</span>
                <div style={styles.barTrack}>
                  <div style={{
                    ...styles.barFill,
                    width: `${item.value}%`
                  }} />
                </div>
                <span style={styles.barValue}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Table */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Performance por Produto</h3>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.tableHeaderCell}>Produto</th>
                <th style={styles.tableHeaderCell}>Vendas</th>
                <th style={styles.tableHeaderCell}>Receita</th>
                <th style={styles.tableHeaderCell}>Crescimento</th>
              </tr>
            </thead>
            <tbody>
              {reportData.tableData.map((row, index) => (
                <tr key={index} style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlt}>
                  <td style={styles.tableCell}>{row.produto}</td>
                  <td style={styles.tableCell}>{row.vendas}</td>
                  <td style={styles.tableCell}>{row.receita}</td>
                  <td style={{ ...styles.tableCell, color: '#10B981', fontWeight: 600 }}>{row.crescimento}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Two Columns */}
        <div style={styles.twoColumn}>
          <div style={styles.column}>
            <h3 style={styles.sectionTitle}>Destaques Positivos</h3>
            <ul style={styles.bulletList}>
              {reportData.highlights.map((item, index) => (
                <li key={index} style={styles.bulletItem}>
                  <span style={styles.bullet}>●</span>
                  <span style={styles.bulletText}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div style={styles.column}>
            <h3 style={styles.sectionTitle}>Pontos de Atenção</h3>
            <ul style={styles.bulletList}>
              {reportData.concerns.map((item, index) => (
                <li key={index} style={styles.bulletItem}>
                  <span style={styles.bullet}>●</span>
                  <span style={styles.bulletText}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Callout */}
        <div style={styles.callout}>
          <h4 style={styles.calloutTitle}>Recomendação</h4>
          <p style={styles.calloutText}>
            Com base nos dados analisados, recomendamos investimento em expansão da equipe
            de suporte e desenvolvimento para suportar o crescimento projetado de 25% para
            o próximo trimestre.
          </p>
        </div>

        {/* Footer */}
        <footer style={styles.footer}>
          <span>{reportData.company} - Confidencial</span>
        </footer>
      </section>
    </div>
  );
};

// Estilos inline (mesmo design do PDF)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    fontSize: '14px',
    color: '#334155',
    backgroundColor: '#F8FAFC',
    minHeight: '100vh',
  },
  // Cover Section
  coverSection: {
    backgroundColor: '#1E3A8A',
    padding: '80px 40px',
    textAlign: 'center',
    marginBottom: '40px',
  },
  coverContent: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  coverTitle: {
    fontSize: '48px',
    fontWeight: 700,
    color: '#FFFFFF',
    marginBottom: '16px',
  },
  coverSubtitle: {
    fontSize: '20px',
    color: '#93C5FD',
    marginBottom: '40px',
  },
  coverMeta: {
    marginTop: '60px',
  },
  coverMetaText: {
    fontSize: '14px',
    color: '#BFDBFE',
    marginBottom: '8px',
  },
  coverLogo: {
    fontSize: '28px',
    fontWeight: 700,
    color: '#FFFFFF',
    marginTop: '40px',
  },
  // Main Section
  mainSection: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0 40px 40px',
  },
  // Header
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    paddingBottom: '15px',
    borderBottom: '2px solid #3B82F6',
  },
  headerTitle: {
    fontSize: '24px',
    fontWeight: 700,
    color: '#1E3A8A',
    margin: 0,
  },
  headerDate: {
    fontSize: '14px',
    color: '#64748B',
  },
  // Section
  section: {
    marginBottom: '32px',
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#1E40AF',
    marginBottom: '16px',
    paddingBottom: '8px',
    borderBottom: '1px solid #DBEAFE',
  },
  // Summary Box
  summaryBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: '8px',
    padding: '24px',
    marginBottom: '32px',
    borderLeft: '4px solid #3B82F6',
  },
  summaryTitle: {
    fontSize: '16px',
    fontWeight: 700,
    color: '#1E40AF',
    marginBottom: '12px',
    marginTop: 0,
  },
  summaryText: {
    fontSize: '14px',
    color: '#475569',
    lineHeight: 1.7,
    margin: 0,
  },
  // KPI Cards
  kpiContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
  },
  kpiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center',
    border: '1px solid #E2E8F0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  },
  kpiValue: {
    fontSize: '32px',
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: '4px',
  },
  kpiLabel: {
    fontSize: '12px',
    color: '#64748B',
    marginBottom: '8px',
  },
  kpiChange: {
    fontSize: '14px',
    fontWeight: 600,
  },
  // Chart
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: '8px',
    padding: '24px',
    border: '1px solid #E2E8F0',
  },
  barRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
  },
  barLabel: {
    width: '50px',
    fontSize: '13px',
    color: '#64748B',
  },
  barTrack: {
    flex: 1,
    height: '20px',
    backgroundColor: '#E2E8F0',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  barFill: {
    height: '20px',
    backgroundColor: '#3B82F6',
    borderRadius: '4px',
    transition: 'width 0.3s ease',
  },
  barValue: {
    width: '50px',
    fontSize: '13px',
    color: '#1E293B',
    textAlign: 'right',
  },
  // Table
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  tableHeader: {
    backgroundColor: '#1E40AF',
  },
  tableHeaderCell: {
    padding: '14px 16px',
    fontSize: '13px',
    fontWeight: 700,
    color: '#FFFFFF',
    textAlign: 'left',
  },
  tableRow: {
    backgroundColor: '#FFFFFF',
  },
  tableRowAlt: {
    backgroundColor: '#F8FAFC',
  },
  tableCell: {
    padding: '14px 16px',
    fontSize: '14px',
    color: '#334155',
    borderBottom: '1px solid #E2E8F0',
  },
  // Two Columns
  twoColumn: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
    marginBottom: '32px',
  },
  column: {},
  // Bullet List
  bulletList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  bulletItem: {
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: '10px',
  },
  bullet: {
    color: '#3B82F6',
    marginRight: '10px',
    fontSize: '10px',
    lineHeight: '1.8',
  },
  bulletText: {
    fontSize: '14px',
    color: '#475569',
    lineHeight: 1.5,
  },
  // Callout
  callout: {
    backgroundColor: '#FEF3C7',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '32px',
    borderLeft: '4px solid #F59E0B',
  },
  calloutTitle: {
    fontSize: '14px',
    fontWeight: 700,
    color: '#92400E',
    marginBottom: '8px',
    marginTop: 0,
  },
  calloutText: {
    fontSize: '14px',
    color: '#92400E',
    lineHeight: 1.5,
    margin: 0,
  },
  // Footer
  footer: {
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #E2E8F0',
    fontSize: '12px',
    color: '#94A3B8',
  },
};

export default HTMLReport;
