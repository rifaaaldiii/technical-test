// useEffect(() => {
//   if (!loading && !user) router.push('/auth/login')
// }, [user, loading])

'use client'
import React, { useEffect, useState } from 'react'
import axiosClient from '@/lib/axiosClient'
import { useAuth } from '../providers/AuthProvider'
import { useRouter } from 'next/navigation'
import { App } from 'antd'
import ProductTable, { Product } from '@/components/ProductTable'
import ProductForm from '@/components/ProductForm'

function ProductsContent() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const { message, modal } = App.useApp()

  const [data, setData] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)
  const [search, setSearch] = useState('')
  const [loadingTable, setLoadingTable] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!loading && !user) router.push('/auth/login')
  }, [user, loading])

  const fetchProducts = async (p = page, q = search) => {
    setLoadingTable(true)
    try {
      const res = await axiosClient.get('/products', { params: { page: p, limit, search: q } })
      const payload = res?.data
      // Normalize various possible shapes: array, {items,total}, {data:{items,total}}, {data:[]}, etc.
      const items = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.items)
        ? payload.items
        : Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload?.data?.items)
        ? payload.data.items
        : []
      const totalCount =
        typeof payload?.total === 'number'
          ? payload.total
          : typeof payload?.data?.total === 'number'
          ? payload.data.total
          : Array.isArray(items)
          ? items.length
          : 0
      setData(items as any)
      setTotal(totalCount)
    } catch (err: any) {
      message.error(err?.message || 'Failed to fetch products')
    } finally {
      setLoadingTable(false)
    }
  }

  useEffect(() => { fetchProducts() }, [page, limit])
  useEffect(() => {
    const t = setTimeout(() => { setPage(1); fetchProducts(1, search) }, 300)
    return () => clearTimeout(t)
  }, [search])

  const onEdit = (record: Product) => { setEditing(record); setModalVisible(true) }
  const onAdd = () => { setEditing(null); setModalVisible(true) }

  const onDelete = (id?: string) => {
    if (!id) return
    modal.confirm({
      title: 'Delete product',
      content: 'Are you sure you want to delete this product?',
      okText: 'Delete',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          console.log('Attempting to delete product with ID:', id)
          
          // Optimistically remove from frontend state first
          const originalData = [...data]
          const filteredData = data.filter(item => item.product_id !== id)
          setData(filteredData)
          setTotal(prev => Math.max(0, prev - 1))
          
          try {
            const response = await axiosClient.delete('/product', { 
              params: { product_id: id }, 
              data: { product_id: id } 
            })
            console.log('Delete response:', response.data)
            
            if (response.data?.success) {
              if (response.data?.backend_deleted) {
                message.success('Product deleted successfully from backend')
                // Only refresh if backend delete was successful
                fetchProducts()
              } else {
                message.warning('Product removed from frontend (backend delete not available)')
                // Don't refresh if backend delete failed - keep the optimistic delete
                console.log('Keeping optimistic delete - not refreshing from backend')
              }
            } else {
              message.error(response.data?.message || 'Failed to delete product')
              // Restore original data if delete failed
              setData(originalData)
              setTotal(prev => prev + 1)
            }
          } catch (deleteError: any) {
            console.error('Delete API error:', deleteError)
            message.error('Failed to delete product from backend')
            // Restore original data if delete failed
            setData(originalData)
            setTotal(prev => prev + 1)
          }
        } catch (err: any) {
          console.error('Delete error:', err)
          message.error('Failed to delete product')
        }
      }
    })
  }

  const onSubmit = async (values: any) => {
    setSaving(true)
    try {
      if (editing?.product_id) {
        await axiosClient.put('/product', { ...values, product_id: editing.product_id })
        message.success('Product updated')
      } else {
        await axiosClient.post('/product', values)
        message.success('Product created')
      }
      setModalVisible(false)
      fetchProducts()
    } catch (err: any) {
      message.error(err?.message || 'Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div>Loading...</div>
  if (!user) return null

  return (
    <div>
      <ProductTable
        data={data}
        loading={loadingTable}
        total={total}
        page={page}
        pageSize={limit}
        onPageChange={(p, ps) => {
          if (ps && ps !== limit) {
            setLimit(ps)
            setPage(1) // Reset to page 1 when page size changes
            fetchProducts(1, search) // Fetch with new page size
          } else {
            setPage(p)
            fetchProducts(p, search) // Fetch with new page
          }
        }}
        onSearchChange={setSearch}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <ProductForm
        open={modalVisible}
        initialValues={editing}
        loading={saving}
        onCancel={() => setModalVisible(false)}
        onSubmit={onSubmit}
      />
    </div>
  )
}

export default function ProductsPage() {
  return (
    <App>
      <ProductsContent />
    </App>
  )
}

