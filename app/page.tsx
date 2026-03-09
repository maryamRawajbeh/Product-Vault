import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0f0f0f' }}>
      <div style={{ textAlign: 'center', maxWidth: 500, padding: '0 24px' }}>
        <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: 999, backgroundColor: '#1e1e2e', border: '1px solid #7c3aed', color: '#a78bfa', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 32 }}>
          Product Management
        </div>
        <h1 style={{ fontSize: 56, fontWeight: 800, color: '#f1f1f1', marginBottom: 16, lineHeight: 1.1 }}>
          Product <span style={{ color: '#7c3aed' }}>Vault</span>
        </h1>
        <p style={{ color: '#9ca3af', fontSize: 18, marginBottom: 40 }}>
          A clean workspace for managing your product catalog.
        </p>
        <Link href="/products" style={{ display: 'inline-block', padding: '14px 36px', borderRadius: 12, backgroundColor: '#7c3aed', color: '#fff', fontWeight: 700, fontSize: 16, textDecoration: 'none' }}>
          View Products →
        </Link>
      </div>
    </main>
  )
}