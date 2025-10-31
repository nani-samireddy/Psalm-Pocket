import type { ReactNode } from 'react'
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
import './globals.css'
 
export const metadata = {
  title: 'Telugu Christian Songs',
  description: 'A collection of worship songs in Telugu for your spiritual journey',
}
 
const navbar = (
  <Navbar
    logo={<span style={{ fontWeight: 'bold' }}>Telugu Christian Songs</span>}
    projectLink="https://github.com/yourusername/near-by-god"
  />
)

const footer = (
  <Footer>
    Telugu Christian Songs Collection © {new Date().getFullYear()}
  </Footer>
)
 
export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="te"
      dir="ltr"
      suppressHydrationWarning
    >
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap('/songs')}
          docsRepositoryBase="https://github.com/yourusername/near-by-god/tree/main"
          copyPageButton
          darkMode
          navigation
          toc={{ float: true, title: 'On This Page' }}
          themeSwitch={{ dark: 'Dark', light: 'Light', system: 'System' }}
          sidebar={{ defaultOpen: true, defaultMenuCollapseLevel: 1, toggleButton: true }}
          footer={footer}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
