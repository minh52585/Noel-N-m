import { useRef, useState, type FormEvent } from 'react'
import { formspreeConfig } from '../config/formspreeConfig'

type ReplyFormProps = {
  onSent: () => void
  onTyping?: () => void
  onError?: () => void
}

export function ReplyForm({ onSent, onTyping, onError }: ReplyFormProps) {
  const [name, setName]             = useState('')
  const [message, setMessage]       = useState('')
  const [error, setError]           = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isSubmittingRef = useRef(false)
  const hasTypedRef     = useRef(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmittingRef.current) return

    const trimmedMessage = message.trim()

    if (!trimmedMessage) {
      setError('Cậu chưa viết lời nhắn nào cả.')
      return
    }

    if (
      !formspreeConfig.endpoint ||
      formspreeConfig.endpoint.includes('YOUR_FORM_ID')
    ) {
      setError(
        'Formspree chưa được cấu hình. Hãy thay endpoint trong src/config/formspreeConfig.ts.',
      )
      return
    }

    setError('')
    isSubmittingRef.current = true
    setIsSubmitting(true)

    const payload = {
      name: name.trim() || 'Không tên',
      message: trimmedMessage,
      timestamp: new Date().toLocaleString('vi-VN'),
      sent_at: new Date().toISOString(),
      website_title: formspreeConfig.websiteTitle,
      _subject: 'Bạn vừa nhận được một lời hồi đáp Giáng Sinh ❤️',
    }

    try {
      const response = await fetch(formspreeConfig.endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Formspree returned ${response.status}`)
      }

      setName('')
      setMessage('')
      onSent()
    } catch {
      setError(
        'Lời nhắn chưa gửi được. Cậu thử lại giúp mình nhé — nội dung vẫn còn đây.',
      )
      onError?.()
    } finally {
      isSubmittingRef.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <form
      className={`reply-form ${message ? 'has-message' : ''}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <label htmlFor="reply-name">Tên hoặc biệt danh</label>
      <input
        id="reply-name"
        name="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Không bắt buộc"
        autoComplete="name"
      />

      <label htmlFor="reply-message">Lời nhắn <span aria-hidden="true">*</span></label>
      <textarea
        id="reply-message"
        name="message"
        value={message}
        onChange={(event) => {
          setMessage(event.target.value)
          if (error) setError('')
          if (!hasTypedRef.current && event.target.value.length > 0) {
            hasTypedRef.current = true
            onTyping?.()
          }
        }}
        placeholder="Viết những điều cậu muốn nói với tớ nhé..."
        rows={6}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'reply-error' : undefined}
      />

      {error && (
        <p id="reply-error" className="reply-error" role="alert">
          {error}
        </p>
      )}

      <button
        className="primary-button reply-submit"
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? 'Đang gửi lời nhắn...' : 'Gửi lời hồi đáp ❤️'}
      </button>
    </form>
  )
}
