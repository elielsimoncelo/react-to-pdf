import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer';

// Usando fontes built-in: Helvetica, Times-Roman, Courier

const colors = {
  primary: '#1E40AF',
  secondary: '#3B82F6',
  dark: '#1E293B',
  medium: '#475569',
  light: '#64748B',
  lighter: '#94A3B8',
  accent: '#10B981',
  background: '#F8FAFC',
  white: '#FFFFFF',
};

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    backgroundColor: colors.white,
    flexDirection: 'row',
  },
  // Sidebar
  sidebar: {
    width: 200,
    backgroundColor: colors.primary,
    padding: 25,
    color: colors.white,
  },
  // Main content
  main: {
    flex: 1,
    padding: 30,
  },
  // Profile section (sidebar)
  profileSection: {
    alignItems: 'center',
    marginBottom: 25,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
    borderBottomStyle: 'solid',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.secondary,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 700,
    color: colors.white,
  },
  name: {
    fontSize: 18,
    fontWeight: 700,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 11,
    color: '#93C5FD',
    textAlign: 'center',
  },
  // Sidebar sections
  sidebarSection: {
    marginBottom: 20,
  },
  sidebarTitle: {
    fontSize: 10,
    fontWeight: 700,
    color: colors.white,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.3)',
    borderBottomStyle: 'solid',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactIconText: {
    fontSize: 8,
    color: colors.white,
  },
  contactText: {
    fontSize: 9,
    color: '#BFDBFE',
    flex: 1,
  },
  // Skills
  skillItem: {
    marginBottom: 10,
  },
  skillName: {
    fontSize: 9,
    color: colors.white,
    marginBottom: 4,
  },
  skillBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
  },
  skillFill: {
    height: 4,
    backgroundColor: '#60A5FA',
    borderRadius: 2,
  },
  // Languages
  languageItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  languageName: {
    fontSize: 9,
    color: colors.white,
  },
  languageLevel: {
    fontSize: 9,
    color: '#93C5FD',
  },
  // Main content sections
  mainSection: {
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: colors.primary,
    marginBottom: 12,
    paddingBottom: 6,
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary,
    borderBottomStyle: 'solid',
  },
  // Summary
  summaryText: {
    fontSize: 10,
    color: colors.medium,
    lineHeight: 1.6,
    textAlign: 'justify',
  },
  // Experience
  experienceItem: {
    marginBottom: 15,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  experienceTitle: {
    fontSize: 11,
    fontWeight: 700,
    color: colors.dark,
  },
  experiencePeriod: {
    fontSize: 9,
    color: colors.light,
  },
  experienceCompany: {
    fontSize: 10,
    color: colors.secondary,
    marginBottom: 6,
  },
  experienceDesc: {
    fontSize: 9,
    color: colors.medium,
    lineHeight: 1.5,
    marginBottom: 6,
  },
  bulletList: {
    marginLeft: 10,
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  bullet: {
    width: 12,
    fontSize: 9,
    color: colors.secondary,
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    color: colors.medium,
    lineHeight: 1.4,
  },
  // Education
  educationItem: {
    marginBottom: 12,
  },
  educationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  educationDegree: {
    fontSize: 11,
    fontWeight: 700,
    color: colors.dark,
  },
  educationYear: {
    fontSize: 9,
    color: colors.light,
  },
  educationSchool: {
    fontSize: 10,
    color: colors.secondary,
  },
  // Certifications
  certItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  certBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accent,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  certBadgeText: {
    fontSize: 10,
    color: colors.white,
    fontWeight: 700,
  },
  certContent: {
    flex: 1,
  },
  certName: {
    fontSize: 10,
    fontWeight: 700,
    color: colors.dark,
  },
  certIssuer: {
    fontSize: 9,
    color: colors.light,
  },
  // Tags
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  tag: {
    backgroundColor: colors.background,
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  tagText: {
    fontSize: 8,
    color: colors.primary,
    fontWeight: 700,
  },
});

const resumeData = {
  name: 'Maria Silva Santos',
  title: 'Desenvolvedora Full Stack Senior',
  initials: 'MS',
  contact: {
    email: 'maria.silva@email.com',
    phone: '(11) 99999-9999',
    location: 'São Paulo, SP',
    linkedin: 'linkedin.com/in/mariasilva',
    github: 'github.com/mariasilva',
  },
  summary: `Desenvolvedora Full Stack com mais de 8 anos de experiência em desenvolvimento de aplicações web escaláveis. Especialista em React, Node.js e arquitetura de microsserviços. Apaixonada por criar soluções elegantes para problemas complexos e liderar equipes de alto desempenho.`,
  skills: [
    { name: 'React / Next.js', level: 95 },
    { name: 'Node.js / Express', level: 90 },
    { name: 'TypeScript', level: 92 },
    { name: 'PostgreSQL / MongoDB', level: 85 },
    { name: 'AWS / Docker', level: 80 },
    { name: 'GraphQL', level: 75 },
  ],
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Fluente' },
    { name: 'Espanhol', level: 'Intermediário' },
  ],
  experience: [
    {
      title: 'Tech Lead',
      company: 'TechCorp Solutions',
      period: '2022 - Atual',
      description: 'Liderança técnica de equipe de 8 desenvolvedores.',
      achievements: [
        'Arquitetura de sistema que processa 1M+ transações/dia',
        'Redução de 40% no tempo de deploy com CI/CD',
        'Implementação de testes automatizados (cobertura 85%)',
      ],
    },
    {
      title: 'Senior Developer',
      company: 'StartupX',
      period: '2019 - 2022',
      description: 'Desenvolvimento de plataforma SaaS B2B.',
      achievements: [
        'Migração de monolito para microsserviços',
        'Integração com 15+ APIs de parceiros',
        'Mentoria de 4 desenvolvedores júnior',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'AgênciaWeb',
      period: '2016 - 2019',
      description: 'Desenvolvimento de aplicações web para diversos clientes.',
      achievements: [
        'Entrega de 20+ projetos em 3 anos',
        'Implementação de e-commerce com 50K+ produtos',
      ],
    },
  ],
  education: [
    {
      degree: 'MBA em Gestão de Projetos de TI',
      school: 'FGV - Fundação Getúlio Vargas',
      year: '2021',
    },
    {
      degree: 'Bacharelado em Ciência da Computação',
      school: 'USP - Universidade de São Paulo',
      year: '2016',
    },
  ],
  certifications: [
    { name: 'AWS Solutions Architect', issuer: 'Amazon Web Services' },
    { name: 'Professional Scrum Master', issuer: 'Scrum.org' },
    { name: 'Google Cloud Professional', issuer: 'Google' },
  ],
  technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'GraphQL', 'Jest', 'Cypress'],
};

const ResumeTemplate = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        {/* Profile */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{resumeData.initials}</Text>
          </View>
          <Text style={styles.name}>{resumeData.name}</Text>
          <Text style={styles.title}>{resumeData.title}</Text>
        </View>

        {/* Contact */}
        <View style={styles.sidebarSection}>
          <Text style={styles.sidebarTitle}>Contato</Text>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <Text style={styles.contactIconText}>@</Text>
            </View>
            <Text style={styles.contactText}>{resumeData.contact.email}</Text>
          </View>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <Text style={styles.contactIconText}>☎</Text>
            </View>
            <Text style={styles.contactText}>{resumeData.contact.phone}</Text>
          </View>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <Text style={styles.contactIconText}>◎</Text>
            </View>
            <Text style={styles.contactText}>{resumeData.contact.location}</Text>
          </View>
          <View style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <Text style={styles.contactIconText}>in</Text>
            </View>
            <Text style={styles.contactText}>{resumeData.contact.linkedin}</Text>
          </View>
        </View>

        {/* Skills */}
        <View style={styles.sidebarSection}>
          <Text style={styles.sidebarTitle}>Habilidades</Text>
          {resumeData.skills.map((skill, index) => (
            <View key={index} style={styles.skillItem}>
              <Text style={styles.skillName}>{skill.name}</Text>
              <View style={styles.skillBar}>
                <View style={[styles.skillFill, { width: `${skill.level}%` }]} />
              </View>
            </View>
          ))}
        </View>

        {/* Languages */}
        <View style={styles.sidebarSection}>
          <Text style={styles.sidebarTitle}>Idiomas</Text>
          {resumeData.languages.map((lang, index) => (
            <View key={index} style={styles.languageItem}>
              <Text style={styles.languageName}>{lang.name}</Text>
              <Text style={styles.languageLevel}>{lang.level}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.main}>
        {/* Summary */}
        <View style={styles.mainSection}>
          <Text style={styles.mainTitle}>Resumo Profissional</Text>
          <Text style={styles.summaryText}>{resumeData.summary}</Text>
        </View>

        {/* Experience */}
        <View style={styles.mainSection}>
          <Text style={styles.mainTitle}>Experiência Profissional</Text>
          {resumeData.experience.map((exp, index) => (
            <View key={index} style={styles.experienceItem}>
              <View style={styles.experienceHeader}>
                <Text style={styles.experienceTitle}>{exp.title}</Text>
                <Text style={styles.experiencePeriod}>{exp.period}</Text>
              </View>
              <Text style={styles.experienceCompany}>{exp.company}</Text>
              <Text style={styles.experienceDesc}>{exp.description}</Text>
              <View style={styles.bulletList}>
                {exp.achievements.map((achievement, i) => (
                  <View key={i} style={styles.bulletItem}>
                    <Text style={styles.bullet}>●</Text>
                    <Text style={styles.bulletText}>{achievement}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Education */}
        <View style={styles.mainSection}>
          <Text style={styles.mainTitle}>Formação Acadêmica</Text>
          {resumeData.education.map((edu, index) => (
            <View key={index} style={styles.educationItem}>
              <View style={styles.educationHeader}>
                <Text style={styles.educationDegree}>{edu.degree}</Text>
                <Text style={styles.educationYear}>{edu.year}</Text>
              </View>
              <Text style={styles.educationSchool}>{edu.school}</Text>
            </View>
          ))}
        </View>

        {/* Certifications */}
        <View style={styles.mainSection}>
          <Text style={styles.mainTitle}>Certificações</Text>
          {resumeData.certifications.map((cert, index) => (
            <View key={index} style={styles.certItem}>
              <View style={styles.certBadge}>
                <Text style={styles.certBadgeText}>✓</Text>
              </View>
              <View style={styles.certContent}>
                <Text style={styles.certName}>{cert.name}</Text>
                <Text style={styles.certIssuer}>{cert.issuer}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Technologies */}
        <View style={styles.mainSection}>
          <Text style={styles.mainTitle}>Tecnologias</Text>
          <View style={styles.tagsContainer}>
            {resumeData.technologies.map((tech, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tech}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </Page>
  </Document>
);

export default ResumeTemplate;
