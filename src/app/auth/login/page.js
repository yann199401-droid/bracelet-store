'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/AuthContext'
import { useToast } from '@/lib/ToastContext'
import { useI18n } from '@/lib/I18nContext'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const toast = useToast()
  const { t } = useI18n()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { ok, error, role } = await login(form.email, form.password)
    if (ok) {
      toast.success('登录成功，欢迎回来！')
      const next = new URLSearchParams(window.location.search).get('next')
      if (role === 'ADMIN' && /^\/admin\/inquiries(?:\/\d+)?$/.test(next)) {
        router.replace(next)
      } else {
        router.push(next === 'promotions' ? '/promotions' : '/')
      }
    } else {
      setError(error || '登录失败')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center cloud-bg py-20">
      <div className="w-full max-w-md mx-auto px-4">
        <div className="chinese-card p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-serif text-chinese-ink mb-2">{t('auth.login')}</h1>
            <p className="text-sm text-gray-500">{t('auth.welcome')}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">{t('auth.email')}</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="chinese-input"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">{t('auth.password')}</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                className="chinese-input"
                placeholder="输入密码"
              />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button type="submit" disabled={loading} className="chinese-btn-primary w-full">
              {loading ? '登录中...' : '登录'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-6">
            {t('auth.noAccount')}{' '}
            <Link href="/auth/register" className="text-chinese-red hover:text-chinese-red-light">立即注册</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
