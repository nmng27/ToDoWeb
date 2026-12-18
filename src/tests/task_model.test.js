import { describe, expect, it } from 'vitest'
import Task from '../models/task.js'

describe('Task', () => {
  it('guarda os valores recebidos no construtor', () => {
    const date = new Date('2027-01-10')
    const task = new Task(1, 'Estudar React', 'ESTUDO', date, 'DO')

    expect(task).toEqual({
      id: 1,
      name: 'Estudar React',
      category: 'ESTUDO',
      date_created: date,
      status: 'DO',
    })
  })

  it('é uma instância de Task', () => {
    expect(new Task(1, 'a', 'LAZER', new Date(), 'DO')).toBeInstanceOf(Task)
  })

  it('deixa campos não informados como undefined', () => {
    const task = new Task(1)
    expect(task.id).toBe(1)
    expect(task.name).toBeUndefined()
    expect(task.status).toBeUndefined()
  })
})
