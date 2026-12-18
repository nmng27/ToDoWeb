import { describe, expect, it } from 'vitest'
import taskSchema from '../schemas/task_schema.js'

const valid = {
  id: 1,
  name: 'Estudar React',
  date_created: '2027-01-10',
  category: 'ESTUDO',
  status: 'DO',
}

describe('taskSchema', () => {
  it('aceita um objeto válido', () => {
    expect(taskSchema.safeParse(valid).success).toBe(true)
  })

  it('converte date_created em Date', () => {
    expect(taskSchema.parse(valid).date_created).toBeInstanceOf(Date)
  })

  it.each([
    ['id zero', { id: 0 }],
    ['id decimal', { id: 1.5 }],
    ['nome curto', { name: 'ab' }],
    ['nome longo', { name: 'a'.repeat(151) }],
    ['data anterior ao mínimo', { date_created: '2026-01-01' }],
    ['categoria inválida', { category: 'OUTRA' }],
    ['status inválido', { status: 'DOING' }],
  ])('rejeita %s', (_, override) => {
    expect(taskSchema.safeParse({ ...valid, ...override }).success).toBe(false)
  })

  it.each(['DO', 'DONE'])('aceita o status %s', (status) => {
    expect(taskSchema.safeParse({ ...valid, status }).success).toBe(true)
  })

  it('retorna a mensagem de erro do nome longo', () => {
    const result = taskSchema.safeParse({ ...valid, name: 'a'.repeat(151) })
    expect(result.error.issues[0].message).toBe('O nome precisa no máximo 150 caracteres.')
  })
})
