import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer';

// Usando fontes built-in: Helvetica, Times-Roman, Courier

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    padding: 50,
    backgroundColor: '#FFFFFF',
  },
  // Cover page
  coverPage: {
    fontFamily: 'Helvetica',
    padding: 0,
    backgroundColor: '#1E3A8A',
  },
  coverContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 60,
  },
  coverTitle: {
    fontSize: 36,
    fontWeight: 700,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  coverSubtitle: {
    fontSize: 16,
    color: '#93C5FD',
    textAlign: 'center',
    marginBottom: 40,
  },
  coverMeta: {
    marginTop: 60,
    alignItems: 'center',
  },
  coverMetaText: {
    fontSize: 12,
    color: '#BFDBFE',
    marginBottom: 8,
  },
  coverLogo: {
    fontSize: 24,
    fontWeight: 700,
    color: '#FFFFFF',
    marginTop: 40,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#3B82F6',
    borderBottomStyle: 'solid',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1E3A8A',
  },
  headerDate: {
    fontSize: 10,
    color: '#64748B',
  },
  // Section
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#1E40AF',
    marginBottom: 12,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#DBEAFE',
    borderBottomStyle: 'solid',
  },
  sectionContent: {
    fontSize: 10,
    color: '#334155',
    lineHeight: 1.7,
    textAlign: 'justify',
  },
  // Executive Summary
  summaryBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    padding: 20,
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
    borderLeftStyle: 'solid',
  },
  summaryTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: '#1E40AF',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 10,
    color: '#475569',
    lineHeight: 1.6,
  },
  // KPI Cards
  kpiContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'solid',
  },
  kpiValue: {
    fontSize: 24,
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: 4,
  },
  kpiLabel: {
    fontSize: 9,
    color: '#64748B',
    textAlign: 'center',
  },
  kpiChange: {
    fontSize: 9,
    marginTop: 4,
  },
  kpiPositive: {
    color: '#10B981',
  },
  kpiNegative: {
    color: '#EF4444',
  },
  // Chart placeholder
  chartContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'solid',
  },
  chartTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: 15,
  },
  // Bar chart simulation
  barChartContainer: {
    width: '100%',
    gap: 8,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  barLabel: {
    width: 60,
    fontSize: 9,
    color: '#64748B',
  },
  barTrack: {
    flex: 1,
    height: 16,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
  },
  barFill: {
    height: 16,
    backgroundColor: '#3B82F6',
    borderRadius: 4,
  },
  barValue: {
    width: 40,
    fontSize: 9,
    color: '#1E293B',
    textAlign: 'right',
  },
  // Table
  table: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1E40AF',
    padding: 10,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  tableHeaderCell: {
    flex: 1,
    fontSize: 9,
    fontWeight: 700,
    color: '#FFFFFF',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderBottomStyle: 'solid',
  },
  tableRowAlt: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderBottomStyle: 'solid',
  },
  tableCell: {
    flex: 1,
    fontSize: 9,
    color: '#334155',
  },
  // Bullet list
  bulletList: {
    marginLeft: 10,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  bullet: {
    width: 15,
    fontSize: 10,
    color: '#3B82F6',
  },
  bulletText: {
    flex: 1,
    fontSize: 10,
    color: '#475569',
    lineHeight: 1.5,
  },
  // Callout
  callout: {
    backgroundColor: '#FEF3C7',
    borderRadius: 6,
    padding: 15,
    marginVertical: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    borderLeftStyle: 'solid',
  },
  calloutTitle: {
    fontSize: 10,
    fontWeight: 700,
    color: '#92400E',
    marginBottom: 4,
  },
  calloutText: {
    fontSize: 9,
    color: '#92400E',
    lineHeight: 1.5,
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 50,
    right: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    borderTopStyle: 'solid',
  },
  footerText: {
    fontSize: 8,
    color: '#94A3B8',
  },
  pageNumber: {
    fontSize: 8,
    color: '#64748B',
  },
  // Two column
  twoColumn: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
});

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
};

const ReportTemplate = () => (
  <Document>
    {/* Cover Page */}
    <Page size="A4" style={styles.coverPage}>
      <View style={styles.coverContent}>
        <Text style={styles.coverTitle}>{reportData.title}</Text>
        <Text style={styles.coverSubtitle}>{reportData.subtitle}</Text>
        <View style={styles.coverMeta}>
          <Text style={styles.coverMetaText}>Preparado por: {reportData.author}</Text>
          <Text style={styles.coverMetaText}>{reportData.date}</Text>
        </View>
        <Text style={styles.coverLogo}>{reportData.company}</Text>
      </View>
    </Page>

    {/* Content Page 1 */}
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{reportData.title}</Text>
        <Text style={styles.headerDate}>{reportData.date}</Text>
      </View>

      {/* Executive Summary */}
      <View style={styles.summaryBox}>
        <Text style={styles.summaryTitle}>Resumo Executivo</Text>
        <Text style={styles.summaryText}>
          O quarto trimestre de 2024 apresentou resultados excepcionais, com crescimento
          de 18% na receita total comparado ao trimestre anterior. A aquisição de 142 novos
          clientes e a redução do churn rate para 3.2% demonstram a solidez da nossa
          estratégia de mercado e a qualidade dos nossos serviços.
        </Text>
      </View>

      {/* KPI Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Indicadores Chave de Performance</Text>
        <View style={styles.kpiContainer}>
          {reportData.kpis.map((kpi, index) => (
            <View key={index} style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{kpi.value}</Text>
              <Text style={styles.kpiLabel}>{kpi.label}</Text>
              <Text style={[styles.kpiChange, kpi.positive ? styles.kpiPositive : styles.kpiNegative]}>
                {kpi.change}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Chart */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Evolução Mensal de Vendas</Text>
        <View style={styles.chartContainer}>
          <View style={styles.barChartContainer}>
            {reportData.chartData.map((item, index) => (
              <View key={index} style={styles.barRow}>
                <Text style={styles.barLabel}>{item.label}</Text>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: `${item.value}%` }]} />
                </View>
                <Text style={styles.barValue}>{item.value}%</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>{reportData.company} - Confidencial</Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
        />
      </View>
    </Page>

    {/* Content Page 2 */}
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Análise Detalhada</Text>
        <Text style={styles.headerDate}>{reportData.date}</Text>
      </View>

      {/* Table */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Performance por Produto</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderCell}>Produto</Text>
            <Text style={styles.tableHeaderCell}>Vendas</Text>
            <Text style={styles.tableHeaderCell}>Receita</Text>
            <Text style={styles.tableHeaderCell}>Crescimento</Text>
          </View>
          {reportData.tableData.map((row, index) => (
            <View key={index} style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlt}>
              <Text style={styles.tableCell}>{row.produto}</Text>
              <Text style={styles.tableCell}>{row.vendas}</Text>
              <Text style={styles.tableCell}>{row.receita}</Text>
              <Text style={[styles.tableCell, { color: '#10B981' }]}>{row.crescimento}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Two columns */}
      <View style={styles.twoColumn}>
        <View style={styles.column}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Destaques Positivos</Text>
            <View style={styles.bulletList}>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>●</Text>
                <Text style={styles.bulletText}>Crescimento de 35% em consultoria</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>●</Text>
                <Text style={styles.bulletText}>Redução significativa no churn rate</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>●</Text>
                <Text style={styles.bulletText}>Aumento do ticket médio em 8%</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>●</Text>
                <Text style={styles.bulletText}>NPS de 72 pontos (excelente)</Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.column}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pontos de Atenção</Text>
            <View style={styles.bulletList}>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>●</Text>
                <Text style={styles.bulletText}>Tempo médio de onboarding elevado</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>●</Text>
                <Text style={styles.bulletText}>Capacidade de suporte no limite</Text>
              </View>
              <View style={styles.bulletItem}>
                <Text style={styles.bullet}>●</Text>
                <Text style={styles.bulletText}>Necessidade de mais desenvolvedores</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Callout */}
      <View style={styles.callout}>
        <Text style={styles.calloutTitle}>Recomendação</Text>
        <Text style={styles.calloutText}>
          Com base nos dados analisados, recomendamos investimento em expansão da equipe
          de suporte e desenvolvimento para suportar o crescimento projetado de 25% para
          o próximo trimestre.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>{reportData.company} - Confidencial</Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
        />
      </View>
    </Page>
  </Document>
);

export default ReportTemplate;
