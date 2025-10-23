'use client'
import './globals.css'
import { Inter } from 'next/font/google'
import 'antd/dist/reset.css'
import { AuthProvider, useAuth } from '@/app/providers/AuthProvider'
import { ConfigProvider, theme, Button, Layout, Switch, Avatar, Tooltip, Space, Typography, Badge } from 'antd'
import '@ant-design/v5-patch-for-react-19'
import React from 'react'
import { useRouter } from 'next/navigation'
import { BulbOutlined, LogoutOutlined, UserOutlined, SettingOutlined, BellOutlined } from '@ant-design/icons'

const inter = Inter({ subsets: ['latin'] })
const { Header, Content } = Layout
const { Text } = Typography;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = React.useState(false)

  return (
    <html lang="en">
      <body className={inter.className} style={{ background: isDark ? '#141721' : '#f8fafd', minHeight: '100vh' }}>
        <ConfigProvider
          theme={{
            algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
            token: {
              colorPrimary: '#3b82f6', // Professional blue
              borderRadius: 12,
              fontFamily: inter.style.fontFamily,
              colorBgContainer: isDark ? '#1f2937' : '#ffffff',
              colorText: isDark ? '#f9fafb' : '#111827',
              colorTextSecondary: isDark ? '#9ca3af' : '#6b7280',
              colorBorder: isDark ? '#374151' : '#e5e7eb',
              colorBgElevated: isDark ? '#374151' : '#ffffff',
              boxShadow: isDark ? '0 10px 15px -3px rgb(0 0 0 / 0.3)' : '0 10px 15px -3px rgb(0 0 0 / 0.1)',
              colorPrimaryHover: '#2563eb',
              colorPrimaryActive: '#1d4ed8'
            }
          }}
        >
          <AuthProvider>
            <Layout style={{
              minHeight: '100vh',
              background: isDark 
                ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
                : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
              position: 'relative'
            }}>
              <Header
                style={{
                  background: isDark 
                    ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  boxShadow: isDark 
                    ? '0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.2)'
                    : '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0 24px',
                  minHeight: 80,
                  borderBottom: isDark ? '1px solid #374151' : '1px solid #e5e7eb',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  zIndex: 100
                }}
              >
                {/* Background decoration */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: '200px',
                  height: '100%',
                  background: isDark 
                    ? 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)'
                    : 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }} />
                
                <div style={{ display: 'flex', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 16,
                    boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
                    position: 'relative'
                  }}>
                    <span style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>S</span>
                    <div style={{
                      position: 'absolute',
                      inset: -2,
                      borderRadius: 14,
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      opacity: 0.2,
                      zIndex: -1
                    }} />
                  </div>
                  <div>
                    <span style={{
                      fontWeight: 700,
                      fontSize: 24,
                      color: isDark ? '#f9fafb' : '#111827',
                      letterSpacing: '-0.025em'
                    }}>
                      Softecho
                    </span>
                    <div style={{
                      fontSize: 12,
                      color: isDark ? '#9ca3af' : '#6b7280',
                      fontWeight: 500,
                      marginTop: -2
                    }}>
                      Product Dashboard
                    </div>
                  </div>
                </div>
                <HeaderRight isDark={isDark} setIsDark={setIsDark} />
              </Header>
              <Content
                style={{
                  padding: '32px 24px',
                  background: 'transparent',
                  minHeight: 0,
                  position: 'relative'
                }}
              >
                <div
                  style={{
                    maxWidth: 1400,
                    margin: '0 auto',
                    background: isDark ? '#1f2937' : '#ffffff',
                    borderRadius: 16,
                    boxShadow: isDark 
                      ? '0 20px 25px -5px rgb(0 0 0 / 0.3), 0 8px 10px -6px rgb(0 0 0 / 0.2)'
                      : '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
                    border: isDark ? '1px solid #374151' : '1px solid #e5e7eb',
                    overflow: 'hidden',
                    position: 'relative'
                  }}
                >
                  {/* Content decoration */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #3b82f6 0%, #1d4ed8 50%, #3b82f6 100%)',
                    backgroundSize: '200% 100%',
                    animation: 'pulse 3s ease-in-out infinite'
                  }} />
                  {children}
                </div>
              </Content>
            </Layout>
          </AuthProvider>
        </ConfigProvider>
      </body>
    </html>
  )
}

// HeaderRight: Soft UI + Professional Look
function HeaderRight({ isDark, setIsDark }: { isDark: boolean, setIsDark: (v: boolean) => void }) {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.replace('/auth/login')
  }

  return (
    <Space align="center" size="middle" style={{ position: 'relative', zIndex: 1 }}>
      {/* Notification Bell */}
      <Tooltip title="Notifikasi" placement="bottom">
        <Badge count={3} size="small">
          <Button
            type="text"
            icon={<BellOutlined />}
            style={{
              color: isDark ? '#9ca3af' : '#6b7280',
              fontSize: 18,
              width: 40,
              height: 40,
              borderRadius: 10,
              background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
              border: 'none',
              transition: 'all 0.3s ease'
            }}
          />
        </Badge>
      </Tooltip>

      {/* Settings */}
      <Tooltip title="Pengaturan" placement="bottom">
        <Button
          type="text"
          icon={<SettingOutlined />}
          style={{
            color: isDark ? '#9ca3af' : '#6b7280',
            fontSize: 18,
            width: 40,
            height: 40,
            borderRadius: 10,
            background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
            border: 'none',
            transition: 'all 0.3s ease'
          }}
        />
      </Tooltip>

      {/* Theme Toggle */}
      <Tooltip title={isDark ? "Mode Terang" : "Mode Gelap"} placement="bottom">
        <Switch
          checked={isDark}
          checkedChildren={<BulbOutlined style={{ color: '#fbbf24' }} />}
          unCheckedChildren={<BulbOutlined />}
          onChange={setIsDark}
          style={{
            background: isDark ? '#374151' : '#e5e7eb',
            boxShadow: isDark 
              ? '0 2px 4px rgba(0,0,0,0.3)' 
              : '0 2px 4px rgba(0,0,0,0.1)'
          }}
        />
      </Tooltip>

      {/* User Profile */}
      {user && (
        <div style={{ 
          background: isDark 
            ? 'linear-gradient(135deg, #374151 0%, #4b5563 100%)'
            : 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)', 
          borderRadius: 12, 
          padding: '8px 12px', 
          border: isDark ? '1px solid #4b5563' : '1px solid #d1d5db',
          boxShadow: isDark 
            ? '0 4px 6px rgba(0,0,0,0.2)' 
            : '0 4px 6px rgba(0,0,0,0.05)',
          backdropFilter: 'blur(10px)'
        }}>
          <Space align="center" size="small">
            <Avatar
              size={36}
              src={user.photoURL}
              icon={<UserOutlined />}
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                border: isDark ? '2px solid #4b5563' : '2px solid #d1d5db',
                boxShadow: '0 2px 8px rgba(59,130,246,0.3)'
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginLeft: 8 }}>
              <span style={{
                fontWeight: 600,
                fontSize: 14,
                color: isDark ? '#f9fafb' : '#111827',
                lineHeight: 1.2
              }}>
                {user.displayName || 'Pengguna'}
              </span>
              <Text style={{
                fontSize: 11,
                color: isDark ? '#9ca3af' : '#6b7280',
                marginTop: -2,
                lineHeight: 1
              }}>
                Administrator
              </Text>
            </div>
            <Tooltip title="Keluar" placement="bottom">
              <Button
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                size="small"
                type="text"
                style={{
                  color: isDark ? '#9ca3af' : '#6b7280',
                  border: 'none',
                  marginLeft: 8,
                  borderRadius: 8,
                  width: 32,
                  height: 32,
                  background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                  transition: 'all 0.3s ease'
                }}
              />
            </Tooltip>
          </Space>
        </div>
      )}
    </Space>
  )
}
