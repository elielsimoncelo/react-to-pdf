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
    padding: 40,
    backgroundColor: '#FFFFFF',
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  logoSection: {
    flex: 1,
  },
  companyName: {
    fontSize: 24,
    fontWeight: 700,
    color: '#1E40AF',
    marginBottom: 4,
  },
  companyInfo: {
    fontSize: 9,
    color: '#64748B',
    lineHeight: 1.5,
  },
  invoiceSection: {
    textAlign: 'right',
  },
  invoiceTitle: {
    fontSize: 32,
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: 8,
  },
  invoiceNumber: {
    fontSize: 11,
    color: '#64748B',
  },
  // Billing info
  billingContainer: {
    flexDirection: 'row',
    marginBottom: 30,
    gap: 40,
  },
  billingBox: {
    flex: 1,
  },
  billingLabel: {
    fontSize: 9,
    fontWeight: 700,
    color: '#3B82F6',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  billingName: {
    fontSize: 12,
    fontWeight: 700,
    color: '#1E293B',
    marginBottom: 4,
  },
  billingText: {
    fontSize: 10,
    color: '#475569',
    lineHeight: 1.5,
  },
  // Dates box
  datesBox: {
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateItem: {
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 9,
    color: '#64748B',
    marginBottom: 4,
  },
  dateValue: {
    fontSize: 11,
    fontWeight: 700,
    color: '#1E293B',
  },
  // Table
  table: {
    marginBottom: 30,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#1E40AF',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    padding: 12,
  },
  tableHeaderCell: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 700,
    textTransform: 'uppercase',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderBottomStyle: 'solid',
    padding: 12,
  },
  tableRowAlt: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderBottomStyle: 'solid',
    padding: 12,
  },
  tableCell: {
    fontSize: 10,
    color: '#334155',
  },
  colDesc: { flex: 3 },
  colQty: { flex: 1, textAlign: 'center' },
  colPrice: { flex: 1, textAlign: 'right' },
  colTotal: { flex: 1, textAlign: 'right' },
  // Totals
  totalsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  totalsBox: {
    width: 250,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderBottomStyle: 'solid',
  },
  totalLabel: {
    fontSize: 10,
    color: '#64748B',
  },
  totalValue: {
    fontSize: 10,
    color: '#1E293B',
    fontWeight: 700,
  },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    backgroundColor: '#1E40AF',
    borderRadius: 6,
    paddingHorizontal: 12,
    marginTop: 8,
  },
  grandTotalLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 700,
  },
  grandTotalValue: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: 700,
  },
  // Notes
  notesSection: {
    marginTop: 40,
    padding: 20,
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
    borderLeftStyle: 'solid',
  },
  notesTitle: {
    fontSize: 10,
    fontWeight: 700,
    color: '#92400E',
    marginBottom: 6,
  },
  notesText: {
    fontSize: 9,
    color: '#92400E',
    lineHeight: 1.5,
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    borderTopStyle: 'solid',
  },
  footerText: {
    fontSize: 9,
    color: '#94A3B8',
  },
  // Status badge
  statusBadge: {
    position: 'absolute',
    top: 100,
    right: 40,
    backgroundColor: '#10B981',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 700,
    color: '#FFFFFF',
  },
});

// Dados de exemplo
const invoiceData = {
  number: 'INV-2024-0042',
  date: '15/01/2024',
  dueDate: '15/02/2024',
  status: 'PAGO',
  company: {
    name: 'TechCorp Solutions',
    address: 'Av. Paulista, 1000 - 10º andar',
    city: 'São Paulo, SP - 01310-100',
    phone: '(11) 99999-9999',
    email: 'financeiro@techcorp.com.br',
    cnpj: '00.000.000/0001-00',
  },
  client: {
    name: 'Empresa Cliente LTDA',
    address: 'Rua das Flores, 500',
    city: 'Rio de Janeiro, RJ - 20040-020',
    cnpj: '11.111.111/0001-11',
    contact: 'João Silva',
  },
  items: [
    { description: 'Desenvolvimento de Sistema Web', qty: 1, price: 15000 },
    { description: 'Design UI/UX - 40 horas', qty: 40, price: 200 },
    { description: 'Consultoria Técnica', qty: 10, price: 300 },
    { description: 'Hospedagem Cloud (mensal)', qty: 12, price: 350 },
    { description: 'Suporte Premium - Anual', qty: 1, price: 2400 },
  ],
  notes: 'Pagamento via PIX ou transferência bancária. Banco: 001 - Banco do Brasil | Agência: 1234-5 | Conta: 12345-6 | CNPJ: 00.000.000/0001-00',
};

const InvoiceTemplate = () => {
  const subtotal = invoiceData.items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const tax = subtotal * 0.0565; // ISS + outros
  const total = subtotal + tax;

  const formatCurrency = (value: number) => {
    return `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Status Badge */}
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{invoiceData.status}</Text>
        </View>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoSection}>
            <Text style={styles.companyName}>{invoiceData.company.name}</Text>
            <Text style={styles.companyInfo}>
              {invoiceData.company.address}{'\n'}
              {invoiceData.company.city}{'\n'}
              {invoiceData.company.phone}{'\n'}
              {invoiceData.company.email}{'\n'}
              CNPJ: {invoiceData.company.cnpj}
            </Text>
          </View>
          <View style={styles.invoiceSection}>
            <Text style={styles.invoiceTitle}>FATURA</Text>
            <Text style={styles.invoiceNumber}>{invoiceData.number}</Text>
          </View>
        </View>

        {/* Billing Info */}
        <View style={styles.billingContainer}>
          <View style={styles.billingBox}>
            <Text style={styles.billingLabel}>Faturar Para</Text>
            <Text style={styles.billingName}>{invoiceData.client.name}</Text>
            <Text style={styles.billingText}>
              {invoiceData.client.address}{'\n'}
              {invoiceData.client.city}{'\n'}
              CNPJ: {invoiceData.client.cnpj}{'\n'}
              A/C: {invoiceData.client.contact}
            </Text>
          </View>
        </View>

        {/* Dates */}
        <View style={styles.datesBox}>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Data de Emissão</Text>
            <Text style={styles.dateValue}>{invoiceData.date}</Text>
          </View>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Data de Vencimento</Text>
            <Text style={styles.dateValue}>{invoiceData.dueDate}</Text>
          </View>
          <View style={styles.dateItem}>
            <Text style={styles.dateLabel}>Valor Total</Text>
            <Text style={styles.dateValue}>{formatCurrency(total)}</Text>
          </View>
        </View>

        {/* Items Table */}
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderCell, styles.colDesc]}>Descrição</Text>
            <Text style={[styles.tableHeaderCell, styles.colQty]}>Qtd</Text>
            <Text style={[styles.tableHeaderCell, styles.colPrice]}>Preço Unit.</Text>
            <Text style={[styles.tableHeaderCell, styles.colTotal]}>Total</Text>
          </View>
          {invoiceData.items.map((item, index) => (
            <View key={index} style={index % 2 === 0 ? styles.tableRow : styles.tableRowAlt}>
              <Text style={[styles.tableCell, styles.colDesc]}>{item.description}</Text>
              <Text style={[styles.tableCell, styles.colQty]}>{item.qty}</Text>
              <Text style={[styles.tableCell, styles.colPrice]}>{formatCurrency(item.price)}</Text>
              <Text style={[styles.tableCell, styles.colTotal]}>{formatCurrency(item.qty * item.price)}</Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsContainer}>
          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal</Text>
              <Text style={styles.totalValue}>{formatCurrency(subtotal)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Impostos (5.65%)</Text>
              <Text style={styles.totalValue}>{formatCurrency(tax)}</Text>
            </View>
            <View style={styles.grandTotalRow}>
              <Text style={styles.grandTotalLabel}>TOTAL</Text>
              <Text style={styles.grandTotalValue}>{formatCurrency(total)}</Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        <View style={styles.notesSection}>
          <Text style={styles.notesTitle}>Informações de Pagamento</Text>
          <Text style={styles.notesText}>{invoiceData.notes}</Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Obrigado pela preferência! | {invoiceData.company.name} | {invoiceData.company.email}
          </Text>
        </View>
      </Page>
    </Document>
  );
};

export default InvoiceTemplate;
