'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Product } from '@/lib/db'

function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t) }, [onClose])
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 50, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderRadius: 12, backgroundColor: type === 'success' ? '#059669' : '#dc2626', color: '#fff', fontSize: 14, fontWeight: 500, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
      {message}
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 18, marginLeft: 8 }}>×</button>
    </div>
  )
}

function ConfirmDialog({ isOpen, onConfirm, onCancel, isLoading }: { isOpen: boolean; onConfirm: () => void; onCancel: () => void; isLoading: boolean }) {
  if (!isOpen) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.7)' }}>
      <div style={{ backgroundColor: '#1a1a2e', border: '1px solid #2d2d3d', borderRadius: 16, padding: 32, width: '100%', maxWidth: 400, margin: '0 16px' }}>
        <h3 style={{ color: '#f1f1f1', fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Delete Product</h3>
        <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 24 }}>Are you sure? This action cannot be undone.</p>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={onCancel} disabled={isLoading} style={{ flex: 1, padding: '10px 0', borderRadius: 10, border: '1px solid #374151', backgroundColor: 'transparent', color: '#d1d5db', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
          <button onClick={onConfirm} disabled={isLoading} style={{ flex: 1, padding: '10px 0', borderRadius: 10, border: 'none', backgroundColor: '#dc2626', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), limit: '8', ...(search && { search }) })
      const res = await fetch(`/api/products?${params}`)
      const data = await res.json()
      setProducts(data.products || [])
      setTotalPages(data.totalPages || 1)
      setTotal(data.total || 0)
    } catch {
      setToast({ message: 'Failed to load products', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [page, search])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/products/${deleteId}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      setToast({ message: 'Product deleted successfully', type: 'success' })
      setDeleteId(null)
      fetchProducts()
    } catch {
      setToast({ message: 'Failed to delete product', type: 'error' })
    } finally {
      setDeleting(false)
    }
  }

  const fmt = (d: Date | string) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  const fmtPrice = (p: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f0f0f', padding: '24px', maxWidth: 1200, margin: '0 auto' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, paddingTop: 16 }}>
        <div>
          <Link href="/" style={{ color: '#6b7280', fontSize: 13, textDecoration: 'none' }}>← Product Vault</Link>
          <h1 style={{ color: '#f1f1f1', fontSize: 32, fontWeight: 800, margin: '4px 0 0', display: 'flex', alignItems: 'center', gap: 12 }}>
            Products
            <span style={{ fontSize: 13, fontWeight: 400, color: '#6b7280' }}>{total} items</span>
          </h1>
        </div>
        <Link href="/products/create" style={{ padding: '10px 20px', borderRadius: 10, backgroundColor: '#7c3aed', color: '#fff', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
          + New Product
        </Link>
      </div>

      {/* Search */}
      <form onSubmit={(e) => { e.preventDefault(); setSearch(searchInput); setPage(1) }} style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search products..."
          style={{ flex: 1, maxWidth: 360, padding: '10px 16px', borderRadius: 10, border: '1px solid #2d2d3d', backgroundColor: '#1a1a1a', color: '#f1f1f1', fontSize: 14, outline: 'none' }}
        />
        <button type="submit" style={{ padding: '10px 18px', borderRadius: 10, border: '1px solid #2d2d3d', backgroundColor: '#1a1a1a', color: '#d1d5db', cursor: 'pointer', fontSize: 14 }}>Search</button>
        {search && (
          <button type="button" onClick={() => { setSearch(''); setSearchInput(''); setPage(1) }} style={{ padding: '10px 18px', borderRadius: 10, border: '1px solid #2d2d3d', backgroundColor: 'transparent', color: '#6b7280', cursor: 'pointer', fontSize: 14 }}>Clear</button>
        )}
      </form>

      {/* Table */}
      <div style={{ backgroundColor: '#141414', border: '1px solid #1f1f1f', borderRadius: 16, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0', gap: 16 }}>
            <div style={{ width: 32, height: 32, border: '3px solid #2d2d3d', borderTop: '3px solid #7c3aed', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            <p style={{ color: '#6b7280', fontSize: 14 }}>Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0', gap: 16 }}>
            <div style={{ fontSize: 40 }}>📦</div>
            <p style={{ color: '#d1d5db', fontWeight: 600 }}>No products found</p>
            <p style={{ color: '#6b7280', fontSize: 14 }}>{search ? 'Try a different search term' : 'Create your first product'}</p>
            {!search && (
              <Link href="/products/create" style={{ marginTop: 8, padding: '10px 20px', borderRadius: 10, backgroundColor: '#7c3aed', color: '#fff', fontSize: 14, textDecoration: 'none' }}>+ Create Product</Link>
            )}
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #1f1f1f' }}>
                {['Name', 'Price', 'Description', 'Created', 'Actions'].map(h => (
                  <th key={h} style={{ textAlign: h === 'Actions' ? 'right' : 'left', padding: '14px 20px', fontSize: 11, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} style={{ borderBottom: '1px solid #1a1a1a' }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1a1a1a')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <td style={{ padding: '14px 20px', color: '#f1f1f1', fontWeight: 600, fontSize: 14 }}>{product.name}</td>
                  <td style={{ padding: '14px 20px', color: '#34d399', fontWeight: 700, fontSize: 14, fontFamily: 'monospace' }}>{fmtPrice(product.price)}</td>
                  <td style={{ padding: '14px 20px', color: '#9ca3af', fontSize: 14, maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.description}</td>
                  <td style={{ padding: '14px 20px', color: '#6b7280', fontSize: 12 }}>{fmt(product.createdAt)}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                      <Link href={`/products/edit/${product.id}`} style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid #374151', color: '#d1d5db', fontSize: 12, textDecoration: 'none', fontWeight: 500 }}>Edit</Link>
                      <button onClick={() => setDeleteId(product.id)} style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid #7f1d1d', backgroundColor: 'transparent', color: '#f87171', fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 }}>
          <p style={{ color: '#6b7280', fontSize: 13 }}>Page {page} of {totalPages}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '8px 16px', borderRadius: 10, border: '1px solid #2d2d3d', backgroundColor: 'transparent', color: '#d1d5db', cursor: page === 1 ? 'not-allowed' : 'pointer', opacity: page === 1 ? 0.4 : 1, fontSize: 13 }}>← Prev</button>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '8px 16px', borderRadius: 10, border: '1px solid #2d2d3d', backgroundColor: 'transparent', color: '#d1d5db', cursor: page === totalPages ? 'not-allowed' : 'pointer', opacity: page === totalPages ? 0.4 : 1, fontSize: 13 }}>Next →</button>
          </div>
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteId} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} isLoading={deleting} />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}