import { describe, expect, it } from 'vitest'
import taskDTO from '../dtos/task_dto.js'

const valid = {
  id: 1,
  name: 'Estudar React',
  date_created: '2027-01-10',
  category: 'ESTUDO',
  status: 'DO',
}

describe('taskDTO', () => {
  it('aceita um objeto válido', () => {
    const result = taskDTO.safeParse(valid)
    expect(result.success).toBe(true)
  })

  it('converte date_created em Date', () => {
    const data = taskDTO.parse(valid)
    expect(data.date_created).toBeInstanceOf(Date)
  })

  it.each([
    ['id zero', { id: 0 }],
    ['id negativo', { id: -1 }],
    ['id decimal', { id: 1.5 }],
    ['id em texto', { id: '1' }],
    ['nome curto', { name: 'ab' }],
    ['nome longo', { name: 'a'.repeat(151) }],
    ['data inválida', { date_created: 'não é data' }],
    ['data anterior ao mínimo', { date_created: '2026-01-01' }],
    ['categoria inválida', { category: 'OUTRA' }],
    ['status inválido', { status: 'DOING' }],
  ])('rejeita %s', (_, override) => {
    const result = taskDTO.safeParse({ ...valid, ...override })
    expect(result.success).toBe(false)
  })

  it.each(['id', 'name', 'date_created', 'category', 'status'])(
    'rejeita quando falta %s',
    (field) => {
      const data = { ...valid }
      delete data[field]
      expect(taskDTO.safeParse(data).success).toBe(false)
    },
  )

  it('aceita nome com 3 e com 150 caracteres', () => {
    expect(taskDTO.safeParse({ ...valid, name: 'abc' }).success).toBe(true)
    expect(taskDTO.safeParse({ ...valid, name: 'a'.repeat(150) }).success).toBe(true)
  })

  it('retorna a mensagem de erro do nome curto', () => {
    const result = taskDTO.safeParse({ ...valid, name: 'ab' })
    expect(result.error.issues[0].message).toBe('O nome precisa de no mínimo 3 caracteres.')
  })

  it.each(['ESTUDO', 'FAMILIA', 'LAZER', 'RELIGIAO', 'TRABALHO'])(
    'aceita a categoria %s',
    (category) => {
      expect(taskDTO.safeParse({ ...valid, category }).success).toBe(true)
    },
  )
})
