export { default as InvoiceTemplate } from './InvoiceTemplate';
export { default as ReportTemplate } from './ReportTemplate';
export { default as ResumeTemplate } from './ResumeTemplate';
export { default as ProposalTemplate } from '../components/PDFDocument';

export type TemplateType = 'proposal' | 'invoice' | 'report' | 'resume';

export const templates: Record<TemplateType, { name: string; description: string; pages: number }> = {
  proposal: {
    name: 'Proposta Comercial',
    description: 'Template completo para propostas comerciais com hero, tabelas, timeline e área de assinatura',
    pages: 4,
  },
  invoice: {
    name: 'Fatura / Invoice',
    description: 'Fatura profissional com detalhamento de itens, totais e informações de pagamento',
    pages: 1,
  },
  report: {
    name: 'Relatório Executivo',
    description: 'Relatório com capa, KPIs, gráficos, tabelas e análises detalhadas',
    pages: 3,
  },
  resume: {
    name: 'Currículo Profissional',
    description: 'CV moderno com sidebar, skills, experiência e formação acadêmica',
    pages: 1,
  },
};
