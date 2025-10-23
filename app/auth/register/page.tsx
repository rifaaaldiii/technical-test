'use client'
import { Form, Input, Button, Typography, Row, Col, Card, Divider, Space, App, Flex } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined, UserAddOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../../providers/AuthProvider'
import { useEffect, useState } from 'react'

const { Title, Text } = Typography

function RegisterContent() {
  const { user, register } = useAuth()
  const router = useRouter()
  const { message } = App.useApp()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) router.push('/products')
  }, [user])

  const handleRegister = async (values: any) => {
    try {
      setLoading(true)
      await register(values.email, values.password)
      message.success('Account created successfully!')
      router.push('/auth/login')
    } catch (err: any) {
      message.error(err?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#f8fafc',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }}>
      <Row justify="center" style={{ width: '100%', maxWidth: 400 }}>
        <Col xs={24}>
          <Card
            style={{
              borderRadius: 12,
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              border: '1px solid #e2e8f0',
              background: '#ffffff'
            }}
            styles={{ 
              body: { padding: 48 } 
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div style={{
                width: 64,
                height: 64,
                borderRadius: 12,
                background: '#0ea5e9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px',
                fontSize: 24,
                color: 'white'
              }}>
                <UserAddOutlined />
              </div>
              <Title level={2} style={{ 
                marginBottom: 8, 
                color: '#0f172a',
                fontWeight: 600,
                fontSize: 24
              }}>
                Create Account
              </Title>
              <Text style={{ 
                fontSize: 16, 
                color: '#64748b'
              }}>
                Join us and start managing your products
              </Text>
            </div>

            <Form layout="vertical" onFinish={handleRegister} size="large">
              <Form.Item 
                name="email" 
                label={<Text style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>Email Address</Text>}
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' }
                ]}
                style={{ marginBottom: 20 }}
              >
                <Input 
                  prefix={<MailOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="Enter your email"
                  style={{ 
                    borderRadius: 8,
                    height: 44,
                    border: '1px solid #e2e8f0'
                  }}
                />
              </Form.Item>
              
              <Form.Item 
                name="password" 
                label={<Text style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>Password</Text>}
                rules={[
                  { required: true, message: 'Please enter your password' },
                  { min: 6, message: 'Password must be at least 6 characters' }
                ]}
                style={{ marginBottom: 24 }}
              >
                <Input.Password 
                  prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                  placeholder="Create a strong password"
                  style={{ 
                    borderRadius: 8,
                    height: 44,
                    border: '1px solid #e2e8f0'
                  }}
                />
              </Form.Item>
              
              <Form.Item style={{ marginBottom: 24 }}>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={loading} 
                  block
                  size="large"
                  style={{
                    borderRadius: 8,
                    height: 44,
                    background: '#0ea5e9',
                    border: 'none',
                    fontSize: 16,
                    fontWeight: 500
                  }}
                >
                  Create Account
                </Button>
              </Form.Item>
            </Form>

            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <Text style={{ color: '#64748b', fontSize: 14 }}>
                Already have an account?{' '}
                <Link 
                  href="/auth/login" 
                  style={{ 
                    color: '#0ea5e9', 
                    fontWeight: 500,
                    textDecoration: 'none'
                  }}
                >
                  Sign in here
                </Link>
              </Text>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default function RegisterPage() {
  return (
    <App>
      <RegisterContent />
    </App>
  )
}


