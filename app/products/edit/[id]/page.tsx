'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Product } from '@/lib/db'

function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3500); return () => clearTimeout(t) }, [onClose])
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 50, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderRadius: 12, backgroundColor: type === 'success' ? '#059669' : '#dc2626', color: '#fff', fontSize: 14, fontWeight: 500, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
      {message}
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 18 }}>×</button>
    </div>
  )
}

const inputStyle = (hasError: boolean) => ({
  width: '100%', padding: '12px 16px', borderRadius: 10,
  border: `1px solid ${hasError ? '#dc2626' : '#2d2d3d'}`,
  backgroundColor: '#1a1a1a', color: '#f1f1f1', fontSize: 14,
  outline: 'none', boxSizing: 'border-box' as const,
})

export default function EditProductPage() {
  const params = useParams()
const id = params.id as string
  const router = useRouter()
  const [form, setForm] = useState({ name: '', price: '', description: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => { if (!r.ok) throw new Error(); return r.json() })
      .then((p: Product) => setForm({ name: p.name, price: String(p.price), description: p.description }))
      .catch(() => setNotFound(true))
      .finally(() => setFetching(false))
  }, [id])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.price || parseFloat(form.price) <= 0) e.price = 'Price must be greater than 0'
    if (form.description.trim().length < 10) e.description = 'Description must be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, price: parseFloat(form.price) }),
      })
      if (!res.ok) throw new Error()
      setToast({ message: 'Product updated successfully!', type: 'success' })
      setTimeout(() => { router.push('/products'); router.refresh() }, 1000)
    } catch {
      setToast({ message: 'Failed to update product', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  if (fetching) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f0f0f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#6b7280' }}>Loading...</p>
    </div>
  )

  if (notFound) return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f0f0f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#f87171', marginBottom: 16 }}>Product not found</p>
        <Link href="/products" style={{ color: '#a78bfa', fontSize: 14 }}>← Back to Products</Link>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f0f0f', padding: 24, display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 560, paddingTop: 32 }}>
        <Link href="/products" style={{ color: '#6b7280', fontSize: 13, textDecoration: 'none' }}>← Back to Products</Link>
        <h1 style={{ color: '#f1f1f1', fontSize: 32, fontWeight: 800, margin: '8px 0 4px' }}>Edit Product</h1>
        <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 32 }}>Update the product details below.</p>

        <div style={{ backgroundColor: '#141414', border: '1px solid #1f1f1f', borderRadius: 16, padding: 32 }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            <div>
              <label style={{ display: 'block', color: '#d1d5db', fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Product Name</label>
              <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. MacBook Pro" style={inputStyle(!!errors.name)} />
              {errors.name && <p style={{ color: '#f87171', fontSize: 12, marginTop: 6 }}>{errors.name}</p>}
            </div>

            <div>
              <label style={{ display: 'block', color: '#d1d5db', fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Price (USD)</label>
              <input type="number" step="0.01" min="0" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} placeholder="0.00" style={inputStyle(!!errors.price)} />
              {errors.price && <p style={{ color: '#f87171', fontSize: 12, marginTop: 6 }}>{errors.price}</p>}
            </div>

            <div>
              <label style={{ display: 'block', color: '#d1d5db', fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Description</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Describe the product..." rows={4} style={{ ...inputStyle(!!errors.description), resize: 'none' }} />
              {errors.description && <p style={{ color: '#f87171', fontSize: 12, marginTop: 6 }}>{errors.description}</p>}
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button type="button" onClick={() => router.back()} style={{ padding: '12px 24px', borderRadius: 10, border: '1px solid #2d2d3d', backgroundColor: 'transparent', color: '#9ca3af', cursor: 'pointer', fontSize: 14 }}>Cancel</button>
              <button type="submit" disabled={loading} style={{ flex: 1, padding: '12px 0', borderRadius: 10, border: 'none', backgroundColor: '#7c3aed', color: '#fff', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', fontSize: 14, opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Saving...' : '✓ Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}