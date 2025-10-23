'use client'
import { Form, Input, Button, Typography, Row, Col, Card, Divider, Space, App, Flex, Divider as AntDivider } from 'antd'
import { UserOutlined, LockOutlined, GoogleOutlined, ArrowRightOutlined, EyeInvisibleOutlined, EyeTwoTone, MailOutlined, KeyOutlined, LoginOutlined } from '@ant-design/icons'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../../providers/AuthProvider'
import { useEffect, useState } from 'react'

const { Title, Text } = Typography

function LoginContent() {
  const { user, login, signInWithGoogle } = useAuth()
  const router = useRouter()
  const { message } = App.useApp()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) router.push('/products')
  }, [user])

  const handleLogin = async (values: any) => {
    try {
      setLoading(true)
      await login(values.email, values.password)
      message.success('Welcome back!')
    } catch (err: any) {
      message.error(err?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decorations */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
        animation: 'float 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-30%',
        left: '-30%',
        width: '150%',
        height: '150%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)',
        animation: 'float 8s ease-in-out infinite reverse'
      }} />
      
      <Row justify="center" style={{ width: '100%', maxWidth: 1200 }} gutter={[32, 24]}>
        <Col xs={24} lg={12}>
          <Card
            style={{
              borderRadius: 20,
              boxShadow: '0 32px 64px rgba(0,0,0,0.12), 0 0 0 1px rgba(255,255,255,0.1)',
              border: 'none',
              background: 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(20px)',
              position: 'relative',
              overflow: 'hidden'
            }}
            styles={{
              body: { padding: '48px 40px' }
            }}
          >
            {/* Card decoration */}
            <div style={{
              position: 'absolute',
              top: -20,
              right: -20,
              width: 100,
              height: 100,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '50%',
              opacity: 0.1
            }} />

            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                fontSize: 32,
                color: 'white',
                boxShadow: '0 16px 32px rgba(102,126,234,0.3)',
                position: 'relative'
              }}>
                <LoginOutlined />
                <div style={{
                  position: 'absolute',
                  inset: -4,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  opacity: 0.2,
                  zIndex: -1
                }} />
              </div>
              <Title level={1} style={{
                marginBottom: 12,
                color: '#1f2937',
                fontWeight: 700,
                fontSize: 28,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Selamat Datang Kembali
              </Title>
              <Text style={{
                fontSize: 16,
                color: '#6b7280',
                fontWeight: 400
              }}>
                Masuk ke akun Anda untuk melanjutkan
              </Text>
            </div>

            <Form layout="vertical" onFinish={handleLogin} size="large">
              <Form.Item 
                name="email" 
                label={<Text style={{ fontSize: 15, color: '#374151', fontWeight: 600 }}>Alamat Email</Text>}
                rules={[{ required: true, type: 'email', message: 'Masukkan alamat email yang valid' }]}
                style={{ marginBottom: 24 }}
              >
                <Input 
                  prefix={<MailOutlined style={{ color: '#9ca3af', fontSize: 16 }} />}
                  placeholder="Masukkan alamat email Anda"
                  style={{ 
                    borderRadius: 12,
                    height: 48,
                    fontSize: 15,
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s ease'
                  }}
                  styles={{
                    input: {
                      border: 'none',
                      boxShadow: 'none'
                    }
                  }}
                />
              </Form.Item>
              
              <Form.Item 
                name="password" 
                label={<Text style={{ fontSize: 15, color: '#374151', fontWeight: 600 }}>Kata Sandi</Text>}
                rules={[{ required: true, message: 'Masukkan kata sandi Anda' }]}
                style={{ marginBottom: 32 }}
              >
                <Input.Password 
                  prefix={<KeyOutlined style={{ color: '#9ca3af', fontSize: 16 }} />}
                  placeholder="Masukkan kata sandi Anda"
                  style={{ 
                    borderRadius: 12,
                    height: 48,
                    fontSize: 15,
                    border: '2px solid #e5e7eb',
                    transition: 'all 0.3s ease'
                  }}
                  styles={{
                    input: {
                      border: 'none',
                      boxShadow: 'none'
                    }
                  }}
                  iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                />
              </Form.Item>
              
              <Form.Item style={{ marginBottom: 32 }}>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={loading} 
                  block
                  size="large"
                  style={{
                    borderRadius: 12,
                    height: 48,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    fontSize: 16,
                    fontWeight: 600,
                    boxShadow: '0 8px 24px rgba(102,126,234,0.4)',
                    transition: 'all 0.3s ease'
                  }}
                  icon={<ArrowRightOutlined />}
                >
                  Masuk
                </Button>
              </Form.Item>
            </Form>

            <Divider style={{ margin: '32px 0', borderColor: '#e5e7eb' }}>
              <Text style={{ color: '#9ca3af', fontSize: 14, fontWeight: 500 }}>atau</Text>
            </Divider>

            <Button 
              onClick={signInWithGoogle} 
              block 
              size="large"
              style={{
                borderRadius: 12,
                height: 48,
                fontSize: 16,
                fontWeight: 500,
                border: '2px solid #e5e7eb',
                background: 'white',
                color: '#374151',
                transition: 'all 0.3s ease'
              }}
              icon={<GoogleOutlined style={{ fontSize: 18 }} />}
            >
              Lanjutkan dengan Google
            </Button>

            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Text style={{ color: '#6b7280', fontSize: 15 }}>
                Belum memiliki akun?{' '}
                <Link 
                  href="/auth/register" 
                  style={{ 
                    color: '#667eea', 
                    fontWeight: 600,
                    textDecoration: 'none',
                    fontSize: 15,
                    transition: 'color 0.3s ease'
                  }}
                >
                  Daftar di sini
                </Link>
              </Text>
            </div>
          </Card>
        </Col>
        
        <Col xs={0} lg={12}>
          <div style={{ padding: '48px 32px', position: 'relative', zIndex: 1 }}>
            <div style={{ marginBottom: 48 }}>
              <Title level={1} style={{ 
                color: 'white', 
                marginBottom: 32, 
                fontSize: 48, 
                fontWeight: 800, 
                lineHeight: 1.2,
                textShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }}>
                Dashboard Produk
              </Title>
              <Text style={{ 
                color: 'rgba(255,255,255,0.9)', 
                fontSize: 20, 
                lineHeight: 1.6,
                fontWeight: 400
              }}>
                Kelola produk Anda dengan antarmuka yang modern dan intuitif.
                Dibangun dengan Next.js dan Ant Design untuk pengalaman pengguna terbaik.
              </Text>
            </div>
            
            <div style={{ marginTop: 64 }}>
              <Space direction="vertical" size={32}>
                <div style={{ display: 'flex', alignItems: 'center', color: 'white' }}>
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 20,
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>✓</Text>
                  </div>
                  <Text style={{ color: 'white', fontSize: 18, fontWeight: 500 }}>Sinkronisasi data real-time</Text>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: 'white' }}>
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 20,
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>✓</Text>
                  </div>
                  <Text style={{ color: 'white', fontSize: 18, fontWeight: 500 }}>Desain responsif untuk semua perangkat</Text>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: 'white' }}>
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 20,
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <Text style={{ fontSize: 20, fontWeight: 'bold' }}>✓</Text>
                  </div>
                  <Text style={{ color: 'white', fontSize: 18, fontWeight: 500 }}>Autentikasi yang aman</Text>
                </div>
              </Space>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default function LoginPage() {
  return (
    <App>
      <LoginContent />
    </App>
  )
}
