import nextra from 'nextra'

const withNextra = nextra({
  // Nextra v4 options (theme selection is handled per-page for MDX)
})

export default withNextra({
  // Any regular Next.js options can go here
  experimental: {
    // Disable package import optimization to avoid breaking libraries
    // that rely on React default export in ESM during MDX eval.
    optimizePackageImports: [],
  },
})
