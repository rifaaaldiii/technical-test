import { NextResponse } from 'next/server'
import axios from 'axios'

const EXTERNAL_BASE = 'http://localhost:8001'

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const params = Object.fromEntries(url.searchParams.entries())

    const res = await axios.get(`${EXTERNAL_BASE}/api/web/v1/products`, { params })
    return NextResponse.json(res.data)
  } catch (err: any) {
    console.error('Error fetching products:', err?.message || err)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
