import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from '@react-pdf/renderer';

// Usando fontes built-in: Helvetica, Times-Roman, Courier
// Estas fontes são sempre disponíveis sem necessidade de download

// Estilos inline completos
const styles = StyleSheet.create({
  // Page styles
  page: {
    fontFamily: 'Helvetica',
    fontSize: 11,
    paddingTop: 35,
    paddingBottom: 65,
    paddingHorizontal: 35,
    backgroundColor: '#FFFFFF',
  },

  // Header styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 3,
    borderBottomColor: '#3B82F6',
    borderBottomStyle: 'solid',
  },
  logo: {
    width: 120,
    height: 40,
  },
  headerRight: {
    textAlign: 'right',
  },
  companyName: {
    fontFamily: 'Times-Roman',
    fontSize: 24,
    color: '#1E3A8A',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: 300,
  },

  // Hero section
  hero: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 30,
    marginBottom: 25,
    alignItems: 'center',
  },
  heroTitle: {
    fontFamily: 'Times-Roman',
    fontSize: 28,
    color: '#1E40AF',
    marginBottom: 10,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    maxWidth: 400,
    lineHeight: 1.6,
  },

  // Section styles
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1E3A8A',
    marginBottom: 12,
    paddingBottom: 6,
    borderBottomWidth: 2,
    borderBottomColor: '#DBEAFE',
    borderBottomStyle: 'solid',
  },
  sectionContent: {
    fontSize: 11,
    color: '#334155',
    lineHeight: 1.7,
  },

  // Grid layout (2 columns)
  grid: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 25,
  },
  gridItem: {
    flex: 1,
  },

  // Card styles
  card: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'solid',
  },
  cardHighlight: {
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    padding: 16,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: 8,
  },
  cardTitleLight: {
    fontSize: 13,
    fontWeight: 700,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 10,
    color: '#64748B',
    lineHeight: 1.5,
  },
  cardTextLight: {
    fontSize: 10,
    color: '#DBEAFE',
    lineHeight: 1.5,
  },

  // Stats row
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1E3A8A',
    borderRadius: 10,
    padding: 20,
    marginBottom: 25,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 700,
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 10,
    color: '#93C5FD',
    marginTop: 4,
  },

  // Table styles
  table: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#3B82F6',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  tableHeaderCell: {
    flex: 1,
    padding: 10,
    fontSize: 10,
    fontWeight: 700,
    color: '#FFFFFF',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderBottomStyle: 'solid',
  },
  tableRowAlt: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderBottomStyle: 'solid',
  },
  tableCell: {
    flex: 1,
    padding: 10,
    fontSize: 10,
    color: '#334155',
  },

  // List styles
  list: {
    marginLeft: 10,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  listBullet: {
    width: 20,
    fontSize: 10,
    color: '#3B82F6',
  },
  listText: {
    flex: 1,
    fontSize: 10,
    color: '#475569',
    lineHeight: 1.5,
  },

  // Badge/Tag styles
  badgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  badge: {
    backgroundColor: '#DBEAFE',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeText: {
    fontSize: 9,
    color: '#1E40AF',
    fontWeight: 700,
  },
  badgeSuccess: {
    backgroundColor: '#D1FAE5',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeSuccessText: {
    fontSize: 9,
    color: '#065F46',
    fontWeight: 700,
  },
  badgeWarning: {
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeWarningText: {
    fontSize: 9,
    color: '#92400E',
    fontWeight: 700,
  },

  // Quote/Callout styles
  callout: {
    backgroundColor: '#FEF3C7',
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    borderLeftStyle: 'solid',
    borderRadius: 4,
    padding: 15,
    marginBottom: 20,
  },
  calloutText: {
    fontSize: 11,
    color: '#92400E',
    lineHeight: 1.6,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 20,
  },

  // Progress bar
  progressContainer: {
    marginBottom: 15,
  },
  progressLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  progressLabelText: {
    fontSize: 10,
    color: '#475569',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#3B82F6',
    borderRadius: 4,
  },

  // Timeline styles
  timeline: {
    marginLeft: 10,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3B82F6',
    marginRight: 12,
    marginTop: 2,
  },
  timelineContent: {
    flex: 1,
  },
  timelineDate: {
    fontSize: 9,
    color: '#94A3B8',
    marginBottom: 2,
  },
  timelineTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: 3,
  },
  timelineDesc: {
    fontSize: 10,
    color: '#64748B',
    lineHeight: 1.4,
  },

  // Footer styles
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 35,
    right: 35,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    borderTopStyle: 'solid',
  },
  footerText: {
    fontSize: 9,
    color: '#94A3B8',
  },
  pageNumber: {
    fontSize: 9,
    color: '#64748B',
  },

  // Contact info
  contactGrid: {
    flexDirection: 'row',
    gap: 30,
    marginTop: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactIcon: {
    width: 16,
    height: 16,
    backgroundColor: '#3B82F6',
    borderRadius: 8,
  },
  contactText: {
    fontSize: 10,
    color: '#475569',
  },

  // Signature area
  signatureArea: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  signatureBox: {
    width: 200,
  },
  signatureLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    borderBottomStyle: 'solid',
    marginBottom: 5,
    height: 40,
  },
  signatureLabel: {
    fontSize: 9,
    color: '#64748B',
  },

  // Watermark
  watermark: {
    position: 'absolute',
    top: '40%',
    left: '25%',
    fontSize: 60,
    color: '#F1F5F9',
    transform: 'rotate(-30deg)',
    fontWeight: 700,
  },

  // Link styles
  link: {
    color: '#3B82F6',
    textDecoration: 'underline',
  },

  // Code block
  codeBlock: {
    backgroundColor: '#1E293B',
    borderRadius: 6,
    padding: 12,
    marginVertical: 10,
  },
  codeText: {
    fontFamily: 'Courier',
    fontSize: 9,
    color: '#E2E8F0',
    lineHeight: 1.6,
  },

  // Accent box
  accentBox: {
    backgroundColor: '#7C3AED',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
    marginVertical: 15,
  },
  accentTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  accentText: {
    fontSize: 12,
    color: '#E9D5FF',
    textAlign: 'center',
  },

  // Feature grid
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  featureItem: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#3B82F6',
    borderLeftStyle: 'solid',
  },
  featureTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 9,
    color: '#64748B',
    lineHeight: 1.4,
  },

  // Pricing styles
  pricingContainer: {
    flexDirection: 'row',
    gap: 15,
    marginVertical: 15,
  },
  pricingCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'solid',
    padding: 15,
    alignItems: 'center',
  },
  pricingCardFeatured: {
    flex: 1,
    backgroundColor: '#3B82F6',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
  },
  pricingTier: {
    fontSize: 12,
    fontWeight: 700,
    color: '#64748B',
    marginBottom: 8,
  },
  pricingTierFeatured: {
    fontSize: 12,
    fontWeight: 700,
    color: '#BFDBFE',
    marginBottom: 8,
  },
  pricingPrice: {
    fontSize: 24,
    fontWeight: 700,
    color: '#1E293B',
  },
  pricingPriceFeatured: {
    fontSize: 24,
    fontWeight: 700,
    color: '#FFFFFF',
  },
  pricingPeriod: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 10,
  },
  pricingPeriodFeatured: {
    fontSize: 10,
    color: '#BFDBFE',
    marginBottom: 10,
  },
});

// Dados de exemplo
const tableData = [
  { item: 'Consultoria Estratégica', quantidade: '40 horas', valor: 'R$ 12.000,00' },
  { item: 'Desenvolvimento Web', quantidade: '120 horas', valor: 'R$ 36.000,00' },
  { item: 'Design UI/UX', quantidade: '60 horas', valor: 'R$ 15.000,00' },
  { item: 'Infraestrutura Cloud', quantidade: '1 ano', valor: 'R$ 8.400,00' },
];

const timelineData = [
  { date: 'Jan 2024', title: 'Kickoff do Projeto', desc: 'Reunião inicial e definição de escopo' },
  { date: 'Fev 2024', title: 'Fase de Design', desc: 'Criação de wireframes e protótipos' },
  { date: 'Mar 2024', title: 'Desenvolvimento', desc: 'Implementação do frontend e backend' },
  { date: 'Abr 2024', title: 'Testes e Deploy', desc: 'QA completo e lançamento em produção' },
];

const features = [
  { title: 'Alta Performance', desc: 'Otimizado para velocidade máxima' },
  { title: 'Segurança Avançada', desc: 'Criptografia de ponta a ponta' },
  { title: 'Escalabilidade', desc: 'Cresce com seu negócio' },
  { title: 'Suporte 24/7', desc: 'Equipe dedicada sempre disponível' },
];

// Componente do documento PDF
const PDFDocument = () => (
  <Document>
    {/* Página 1 - Capa e Introdução */}
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <View>
          <Text style={styles.companyName}>TechCorp Solutions</Text>
          <Text style={styles.tagline}>Inovação Digital para seu Negócio</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={{ fontSize: 10, color: '#64748B' }}>Proposta Comercial</Text>
          <Text style={{ fontSize: 10, color: '#1E3A8A', fontWeight: 700 }}>Nº 2024-0142</Text>
        </View>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Transformação Digital Completa</Text>
        <Text style={styles.heroSubtitle}>
          Uma solução integrada para modernizar sua empresa e impulsionar resultados
          com tecnologia de ponta e expertise comprovada.
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>150+</Text>
          <Text style={styles.statLabel}>Projetos Entregues</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>98%</Text>
          <Text style={styles.statLabel}>Satisfação</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>24/7</Text>
          <Text style={styles.statLabel}>Suporte</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>10+</Text>
          <Text style={styles.statLabel}>Anos de Mercado</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sobre a Proposta</Text>
        <Text style={styles.sectionContent}>
          Este documento apresenta nossa proposta para a implementação de uma solução
          completa de transformação digital, incluindo desenvolvimento de software
          personalizado, migração para cloud, e implementação de práticas ágeis.
        </Text>
      </View>

      <View style={styles.callout}>
        <Text style={styles.calloutText}>
          "A transformação digital não é apenas sobre tecnologia, é sobre reimaginar
          como sua empresa cria valor para os clientes." — CEO, TechCorp
        </Text>
      </View>

      <View style={styles.grid}>
        <View style={[styles.gridItem, styles.card]}>
          <Text style={styles.cardTitle}>Nossa Missão</Text>
          <Text style={styles.cardText}>
            Capacitar empresas com soluções tecnológicas inovadoras que impulsionam
            o crescimento sustentável e a excelência operacional.
          </Text>
        </View>
        <View style={[styles.gridItem, styles.cardHighlight]}>
          <Text style={styles.cardTitleLight}>Valor Total</Text>
          <Text style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', marginVertical: 8 }}>
            R$ 71.400,00
          </Text>
          <Text style={styles.cardTextLight}>
            Condições especiais de pagamento disponíveis
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          TechCorp Solutions © 2024 | contato@techcorp.com.br
        </Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </View>
    </Page>

    {/* Página 2 - Detalhes e Tabela */}
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Escopo do Projeto</Text>

        <View style={styles.featureGrid}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDesc}>{feature.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detalhamento de Investimento</Text>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderCell}>Item</Text>
            <Text style={styles.tableHeaderCell}>Quantidade</Text>
            <Text style={styles.tableHeaderCell}>Valor</Text>
          </View>
          {tableData.map((row, index) => (
            <View key={index} style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlt}>
              <Text style={styles.tableCell}>{row.item}</Text>
              <Text style={styles.tableCell}>{row.quantidade}</Text>
              <Text style={styles.tableCell}>{row.valor}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tecnologias Utilizadas</Text>
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>React.js</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Node.js</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>TypeScript</Text>
          </View>
          <View style={styles.badgeSuccess}>
            <Text style={styles.badgeSuccessText}>AWS</Text>
          </View>
          <View style={styles.badgeSuccess}>
            <Text style={styles.badgeSuccessText}>Docker</Text>
          </View>
          <View style={styles.badgeWarning}>
            <Text style={styles.badgeWarningText}>PostgreSQL</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>GraphQL</Text>
          </View>
          <View style={styles.badgeSuccess}>
            <Text style={styles.badgeSuccessText}>Kubernetes</Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Benefícios Inclusos</Text>
        <View style={styles.list}>
          <View style={styles.listItem}>
            <Text style={styles.listBullet}>●</Text>
            <Text style={styles.listText}>
              Garantia de 12 meses para correção de bugs e ajustes menores
            </Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.listBullet}>●</Text>
            <Text style={styles.listText}>
              Treinamento completo para equipe interna (até 20 horas)
            </Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.listBullet}>●</Text>
            <Text style={styles.listText}>
              Documentação técnica detalhada e manual do usuário
            </Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.listBullet}>●</Text>
            <Text style={styles.listText}>
              Suporte técnico prioritário durante período de implantação
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          TechCorp Solutions © 2024 | contato@techcorp.com.br
        </Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </View>
    </Page>

    {/* Página 3 - Timeline e Progress */}
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cronograma de Execução</Text>

        <View style={styles.timeline}>
          {timelineData.map((item, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineDot} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineDate}>{item.date}</Text>
                <Text style={styles.timelineTitle}>{item.title}</Text>
                <Text style={styles.timelineDesc}>{item.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Métricas de Progresso Esperadas</Text>

        <View style={styles.progressContainer}>
          <View style={styles.progressLabel}>
            <Text style={styles.progressLabelText}>Performance</Text>
            <Text style={styles.progressLabelText}>95%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '95%' }]} />
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressLabel}>
            <Text style={styles.progressLabelText}>Segurança</Text>
            <Text style={styles.progressLabelText}>100%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '100%', backgroundColor: '#10B981' }]} />
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressLabel}>
            <Text style={styles.progressLabelText}>Escalabilidade</Text>
            <Text style={styles.progressLabelText}>85%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '85%', backgroundColor: '#8B5CF6' }]} />
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressLabel}>
            <Text style={styles.progressLabelText}>Usabilidade</Text>
            <Text style={styles.progressLabelText}>90%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '90%', backgroundColor: '#F59E0B' }]} />
          </View>
        </View>
      </View>

      <View style={styles.accentBox}>
        <Text style={styles.accentTitle}>Oferta Especial!</Text>
        <Text style={styles.accentText}>
          Feche até 30/04 e ganhe 3 meses de suporte premium gratuito
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Planos de Suporte</Text>

        <View style={styles.pricingContainer}>
          <View style={styles.pricingCard}>
            <Text style={styles.pricingTier}>BÁSICO</Text>
            <Text style={styles.pricingPrice}>R$ 499</Text>
            <Text style={styles.pricingPeriod}>/mês</Text>
            <Text style={{ fontSize: 9, color: '#64748B', textAlign: 'center' }}>
              Suporte por email{'\n'}8h - 18h
            </Text>
          </View>
          <View style={styles.pricingCardFeatured}>
            <Text style={styles.pricingTierFeatured}>PROFISSIONAL</Text>
            <Text style={styles.pricingPriceFeatured}>R$ 999</Text>
            <Text style={styles.pricingPeriodFeatured}>/mês</Text>
            <Text style={{ fontSize: 9, color: '#DBEAFE', textAlign: 'center' }}>
              Suporte prioritário{'\n'}24/7
            </Text>
          </View>
          <View style={styles.pricingCard}>
            <Text style={styles.pricingTier}>ENTERPRISE</Text>
            <Text style={styles.pricingPrice}>R$ 2.499</Text>
            <Text style={styles.pricingPeriod}>/mês</Text>
            <Text style={{ fontSize: 9, color: '#64748B', textAlign: 'center' }}>
              Dedicado{'\n'}+ SLA 99.9%
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          TechCorp Solutions © 2024 | contato@techcorp.com.br
        </Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </View>
    </Page>

    {/* Página 4 - Termos e Assinatura */}
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Termos e Condições</Text>

        <View style={styles.codeBlock}>
          <Text style={styles.codeText}>
            CLÁUSULA 1 - OBJETO{'\n'}
            1.1. O presente contrato tem por objeto a prestação{'\n'}
            de serviços de desenvolvimento de software conforme{'\n'}
            especificações técnicas anexas.{'\n'}
            {'\n'}
            CLÁUSULA 2 - PRAZO{'\n'}
            2.1. O prazo de execução será de 120 dias corridos{'\n'}
            a partir da assinatura deste instrumento.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Formas de Pagamento</Text>
        <View style={styles.list}>
          <View style={styles.listItem}>
            <Text style={styles.listBullet}>1.</Text>
            <Text style={styles.listText}>
              À vista com 10% de desconto: R$ 64.260,00
            </Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.listBullet}>2.</Text>
            <Text style={styles.listText}>
              Entrada de 30% + 3 parcelas: R$ 21.420,00 + 3x R$ 16.660,00
            </Text>
          </View>
          <View style={styles.listItem}>
            <Text style={styles.listBullet}>3.</Text>
            <Text style={styles.listText}>
              Entrada de 50% + saldo na entrega: R$ 35.700,00 + R$ 35.700,00
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.callout}>
        <Text style={styles.calloutText}>
          Esta proposta é válida por 30 dias a partir da data de emissão.
          Após este período, os valores poderão ser reajustados.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contato</Text>
        <View style={styles.contactGrid}>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon} />
            <Text style={styles.contactText}>contato@techcorp.com.br</Text>
          </View>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon} />
            <Text style={styles.contactText}>(11) 99999-9999</Text>
          </View>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon} />
            <Text style={styles.contactText}>São Paulo, SP</Text>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.signatureArea}>
        <View style={styles.signatureBox}>
          <View style={styles.signatureLine} />
          <Text style={styles.signatureLabel}>Contratante</Text>
          <Text style={{ fontSize: 9, color: '#94A3B8', marginTop: 2 }}>
            Nome: _______________________
          </Text>
          <Text style={{ fontSize: 9, color: '#94A3B8', marginTop: 2 }}>
            Data: ____/____/________
          </Text>
        </View>
        <View style={styles.signatureBox}>
          <View style={styles.signatureLine} />
          <Text style={styles.signatureLabel}>Contratada - TechCorp Solutions</Text>
          <Text style={{ fontSize: 9, color: '#94A3B8', marginTop: 2 }}>
            Nome: João Silva
          </Text>
          <Text style={{ fontSize: 9, color: '#94A3B8', marginTop: 2 }}>
            Cargo: Diretor Comercial
          </Text>
        </View>
      </View>

      <View style={{ marginTop: 20, alignItems: 'center' }}>
        <Text style={{ fontSize: 10, color: '#3B82F6' }}>
          Acesse nosso site:{' '}
          <Link src="https://www.techcorp.com.br" style={styles.link}>
            www.techcorp.com.br
          </Link>
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          TechCorp Solutions © 2024 | CNPJ: 00.000.000/0001-00
        </Text>
        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </View>
    </Page>
  </Document>
);

export default PDFDocument;
