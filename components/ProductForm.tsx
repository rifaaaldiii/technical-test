"use client"
import React from 'react'
import { Modal, Form, Input, InputNumber, Button } from 'antd'
import type { Product } from './ProductTable'

type Props = {
  open: boolean
  initialValues?: Partial<Product> | null
  loading?: boolean
  onCancel: () => void
  onSubmit: (values: any) => void
}

export default function ProductForm({ open, initialValues, loading, onCancel, onSubmit }: Props) {
  const [form] = Form.useForm()

  React.useEffect(() => {
    if (open) {
      if (initialValues) form.setFieldsValue(initialValues)
      else form.resetFields()
    }
  }, [open, initialValues])

  return (
    <Modal title={initialValues?.product_id ? 'Edit Product' : 'Add Product'} open={open} onCancel={onCancel} footer={null} destroyOnHidden>
      <Form layout="vertical" form={form} onFinish={onSubmit}>
        <Form.Item name="product_title" label="Title" rules={[{ required: true, message: 'Title is required' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="product_price" label="Price" rules={[{ required: true, message: 'Price is required' }]}>
          <InputNumber style={{ width: '100%' }} min={0} />
        </Form.Item>
        <Form.Item name="product_category" label="Category">
          <Input />
        </Form.Item>
        <Form.Item name="product_description" label="Description">
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item style={{ textAlign: 'right' }}>
          <Button onClick={onCancel} style={{ marginRight: 8 }}>Cancel</Button>
          <Button htmlType="submit" type="primary" loading={loading}>Save</Button>
        </Form.Item>
      </Form>
    </Modal>
  )
}


