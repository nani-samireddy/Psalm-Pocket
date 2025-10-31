const config = {
  logo: <span style={{ fontWeight: 'bold' }}>Telugu Christian Songs</span>,
  project: {
    link: 'https://github.com/yourusername/near-by-god',
  },
  docsRepositoryBase: 'https://github.com/yourusername/near-by-god/tree/main',
  footer: {
    text: `Telugu Christian Songs Collection © ${new Date().getFullYear()}`,
  },
  useNextSeoProps() {
    return {
      titleTemplate: '%s – Telugu Christian Songs',
    }
  },
} as const

export default config
