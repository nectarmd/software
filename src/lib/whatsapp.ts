export interface WhatsAppResult {
  valid: boolean
  canonical: string
  display: string
  error?: string
}

export function validateWhatsApp(input: string): WhatsAppResult {
  // Strip all non-digit characters
  const digits = input.replace(/\D/g, '')

  // Remove country code 55 if present
  let number = digits
  if (number.startsWith('55') && (number.length === 13 || number.length === 12)) {
    number = number.slice(2)
  }

  // Must be 11 digits (DDD + 9 + 8 digits) for BR mobile
  if (number.length !== 11) {
    return {
      valid: false,
      canonical: '',
      display: '',
      error: 'Número inválido. Use o formato (XX) 9XXXX-XXXX',
    }
  }

  const ddd = number.slice(0, 2)
  const dddNum = parseInt(ddd, 10)

  // Valid BR DDDs: 11-99
  if (dddNum < 11 || dddNum > 99) {
    return {
      valid: false,
      canonical: '',
      display: '',
      error: 'DDD inválido',
    }
  }

  // Mobile numbers in Brazil must start with 9 (after DDD)
  const ninthDigit = number[2]
  if (ninthDigit !== '9') {
    return {
      valid: false,
      canonical: '',
      display: '',
      error: 'Informe um número de celular válido (deve começar com 9)',
    }
  }

  const canonical = `+55${number}`
  const display = `(${ddd}) ${number.slice(2, 7)}-${number.slice(7)}`

  return { valid: true, canonical, display }
}

export function formatWhatsAppDisplay(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 11)

  if (digits.length <= 2) return digits
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 11)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`

  return input
}
