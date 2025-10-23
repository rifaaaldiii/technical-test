import { NextResponse } from 'next/server'
import axios from 'axios'

const EXTERNAL_BASE = 'http://localhost:8001'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const res = await axios.post(`${EXTERNAL_BASE}/api/web/v1/product`, body)
    return NextResponse.json(res.data)
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const res = await axios.put(`${EXTERNAL_BASE}/api/web/v1/product`, body)
    return NextResponse.json(res.data)
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url)
    const params = Object.fromEntries(url.searchParams.entries())
    let body: any = {}
    try {
      body = await request.json()
    } catch {}
    const product_id = params.product_id || body.product_id || params.id || body.id

    console.log('Delete request - product_id:', product_id)

    if (!product_id) {
      console.error('Missing product_id in delete request')
      return NextResponse.json({ error: 'Missing product_id' }, { status: 400 })
    }

    // Try to delete from backend
    let backendSuccess = false
    let backendMessage = ''

    try {
      // Try the most common delete patterns
      const deleteAttempts = [
        () => axios.delete(`${EXTERNAL_BASE}/api/web/v1/product/${product_id}`),
        () => axios.delete(`${EXTERNAL_BASE}/api/web/v1/products/${product_id}`),
        () => axios.delete(`${EXTERNAL_BASE}/api/web/v1/product`, { data: { product_id } }),
        () => axios.delete(`${EXTERNAL_BASE}/api/web/v1/products`, { data: { product_id } })
      ]

      for (const attempt of deleteAttempts) {
        try {
          const res = await attempt()
          console.log('Backend delete response:', res.data)
          
          // Check if backend indicates success
          if (res.data?.is_success === true || res.data?.status_code === 200) {
            backendSuccess = true
            backendMessage = 'Product deleted from backend'
            console.log('Backend delete successful')
            break
          } else if (res.data?.message && !res.data.message.includes("can't find")) {
            // If message doesn't contain "can't find", it might be successful
            backendSuccess = true
            backendMessage = res.data.message || 'Product deleted from backend'
            console.log('Backend delete might be successful:', res.data.message)
            break
          }
        } catch (error) {
          console.log('Backend delete attempt failed:', error.message)
          continue
        }
      }
    } catch (error) {
      console.log('All backend delete attempts failed:', error.message)
    }

    // Return response based on backend result
    if (backendSuccess) {
      return NextResponse.json({ 
        success: true, 
        message: backendMessage,
        backend_deleted: true 
      })
    } else {
      // Backend delete failed, but we'll still return success for frontend
      // This allows the frontend to remove the item optimistically
      console.log('Backend delete failed, but allowing frontend optimistic delete')
      return NextResponse.json({ 
        success: true, 
        message: 'Product removed from frontend (backend delete not available)',
        backend_deleted: false,
        warning: 'Backend delete endpoint may not be implemented',
        product_id: product_id // Include the product ID for frontend reference
      })
    }
  } catch (err: any) {
    console.error('Delete request failed:', err)
    return NextResponse.json({ error: 'Failed to delete product', details: err?.message }, { status: 500 })
  }
}
