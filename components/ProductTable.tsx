"use client"
import React, { useMemo } from 'react'
import { Table, Input, Button, Space, Pagination, Typography, Card, Row, Col } from 'antd'
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'

export interface Product {
  product_id?: string
  product_title: string
  product_price: number
  product_description?: string
  product_category?: string
}

type Props = {
  data: Product[]
  loading: boolean
  total: number
  page: number
  pageSize: number
  onPageChange: (page: number, pageSize?: number) => void
  onSearchChange: (value: string) => void
  onAdd: () => void
  onEdit: (record: Product) => void
  onDelete: (id?: string) => void
}

const { Search } = Input
const { Text } = Typography

export default function ProductTable({
  data,
  loading,
  total,
  page,
  pageSize,
  onPageChange,
  onSearchChange,
  onAdd,
  onEdit,
  onDelete
}: Props) {
  const columns = useMemo(
    () => [
      { 
        title: 'Judul Produk', 
        dataIndex: 'product_title',
        key: 'title',
        ellipsis: true,
        width: '25%'
      },
      {
        title: 'Harga',
        dataIndex: 'product_price',
        key: 'price',
        render: (v: number) => (
          <Text strong style={{ color: '#059669' }}>
            Rp {Number(v || 0).toLocaleString('id-ID')}
          </Text>
        ),
        width: '20%',
        align: 'right' as const
      },
      { 
        title: 'Kategori', 
        dataIndex: 'product_category',
        key: 'category',
        ellipsis: true,
        width: '20%'
      },
      { 
        title: 'Deskripsi', 
        dataIndex: 'product_description',
        key: 'description',
        ellipsis: true,
        width: '25%'
      },
      {
        title: 'Aksi',
        key: 'actions',
        width: '10%',
        align: 'center' as const,
        render: (_: any, record: Product) => (
          <Space size="small">
            <Button 
              onClick={() => onEdit(record)}
              size="small"
              icon={<EditOutlined />}
              style={{
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 500,
                background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                border: 'none',
                color: 'white',
                boxShadow: '0 2px 4px rgba(59,130,246,0.3)',
                transition: 'all 0.3s ease'
              }}
            />
            <Button 
              danger 
              onClick={() => onDelete(record.product_id)}
              size="small"
              icon={<DeleteOutlined />}
              style={{
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 500,
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                border: 'none',
                color: 'white',
                boxShadow: '0 2px 4px rgba(239,68,68,0.3)',
                transition: 'all 0.3s ease'
              }}
            />
          </Space>
        )
      }
    ],
    [onEdit, onDelete]
  )

  return (
    <div style={{ padding: 24 }}>
      {/* Header Section */}
      <div style={{ 
        marginBottom: 24, 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16,
        padding: '20px 24px',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        borderRadius: 12,
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: 16,
            fontWeight: 'bold'
          }}>
            📊
          </div>
          <div>
            <Typography.Title level={4} style={{ margin: 0, color: '#1f2937' }}>
              Daftar Produk
            </Typography.Title>
            <Typography.Text style={{ color: '#6b7280', fontSize: 14 }}>
              Kelola dan pantau produk Anda
            </Typography.Text>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Input.Search
            placeholder="Cari produk..." 
            onChange={(e) => onSearchChange(e.target.value)} 
            style={{ 
              width: 300,
              borderRadius: 10,
              height: 40
            }}
            prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
            allowClear 
          />
          <Button 
            type="primary" 
            onClick={onAdd}
            icon={<PlusOutlined />}
            style={{
              borderRadius: 10,
              height: 40,
              padding: '0 20px',
              fontSize: 14,
              fontWeight: 600,
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              border: 'none',
              boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
              transition: 'all 0.3s ease'
            }}
          >
            Tambah Produk
          </Button>
        </div>
      </div>

      {/* Table Section */}
      <div style={{
        background: '#ffffff',
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        border: '1px solid #e5e7eb'
      }}>
        <Table 
          rowKey="product_id" 
          columns={columns as any} 
          dataSource={data} 
          loading={loading}
          pagination={false}
          size="middle"
          style={{
            borderRadius: 12
          }}
          rowClassName={(record, index) => 
            index % 2 === 0 ? 'table-row-light' : 'table-row-dark'
          }
        />
      </div>

      {/* Pagination Section */}
      <div style={{ 
        marginTop: 24,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        background: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
        borderRadius: 12,
        border: '1px solid #e5e7eb'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Typography.Text style={{ color: '#6b7280', fontSize: 14 }}>
            Menampilkan
          </Typography.Text>
          <Typography.Text strong style={{ color: '#1f2937', fontSize: 14 }}>
            {((page - 1) * pageSize) + 1}-{Math.min(page * pageSize, total)}
          </Typography.Text>
          <Typography.Text style={{ color: '#6b7280', fontSize: 14 }}>
            dari
          </Typography.Text>
          <Typography.Text strong style={{ color: '#1f2937', fontSize: 14 }}>
            {total}
          </Typography.Text>
          <Typography.Text style={{ color: '#6b7280', fontSize: 14 }}>
            produk
          </Typography.Text>
        </div>

      <Pagination
        current={page}
        total={total}
        pageSize={pageSize}
        showSizeChanger
          showQuickJumper
          showTotal={(total, range) => 
            `${range[0]}-${range[1]} dari ${total} item`
          }
          pageSizeOptions={['5', '10', '20', '50', '100']}
        onChange={onPageChange}
          style={{
            margin: 0
          }}
          itemRender={(page, type, originalElement) => {
            if (type === 'prev') {
              return (
                <Button 
                  size="small" 
                  onClick={() => onPageChange(page - 1)}
                  disabled={page <= 1}
                  style={{ 
                    borderRadius: 8,
                    border: '1px solid #d1d5db',
                    background: page <= 1 ? '#f9fafb' : '#ffffff',
                    color: page <= 1 ? '#9ca3af' : '#374151',
                    cursor: page <= 1 ? 'not-allowed' : 'pointer'
                  }}
                >
                  Sebelumnya
                </Button>
              )
            }
            if (type === 'next') {
              const totalPages = Math.ceil(total / pageSize)
              return (
                <Button 
                  size="small" 
                  onClick={() => onPageChange(page + 1)}
                  disabled={page >= totalPages}
                  style={{ 
                    borderRadius: 8,
                    border: '1px solid #d1d5db',
                    background: page >= totalPages ? '#f9fafb' : '#ffffff',
                    color: page >= totalPages ? '#9ca3af' : '#374151',
                    cursor: page >= totalPages ? 'not-allowed' : 'pointer'
                  }}
                >
                  Selanjutnya
                </Button>
              )
            }
            return originalElement
          }}
        />
      </div>
    </div>
  )
}


