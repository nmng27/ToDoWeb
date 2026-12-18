import { beforeEach, describe, expect, it } from 'vitest'
import TaskController from '../controller/task_controller.js'
import Task from '../models/task.js'

const makeDto = (overrides = {}) => ({
  id: 1,
  name: 'Estudar React',
  category: 'ESTUDO',
  date_created: new Date('2027-01-10'),
  status: 'DO',
  ...overrides,
})

describe('TaskController', () => {
  let controller

  beforeEach(() => {
    controller = new TaskController()
  })

  describe('createTask', () => {
    it('cria e devolve uma Task', async () => {
      const task = await controller.createTask(makeDto())

      expect(task).toBeInstanceOf(Task)
      expect(task).toMatchObject(makeDto())
      expect(await controller.getAllTasks()).toHaveLength(1)
    })

    it('rejeita id duplicado', async () => {
      await controller.createTask(makeDto())

      await expect(controller.createTask(makeDto({ name: 'Outra' }))).rejects.toThrow(
        'Já existe uma tarefa com id 1.',
      )
      expect(await controller.getAllTasks()).toHaveLength(1)
    })
  })

  describe('updateTask', () => {
    it('altera os campos enviados', async () => {
      await controller.createTask(makeDto())
      const newDate = new Date('2027-02-01')

      const task = await controller.updateTask(1, {
        name: 'Novo nome',
        category: 'LAZER',
        date_created: newDate,
        status: 'DONE',
      })

      expect(task).toMatchObject({
        name: 'Novo nome',
        category: 'LAZER',
        date_created: newDate,
        status: 'DONE',
      })
    })

    it('mantém os campos não enviados', async () => {
      await controller.createTask(makeDto())

      const task = await controller.updateTask(1, { name: 'Só o nome' })

      expect(task.name).toBe('Só o nome')
      expect(task.category).toBe('ESTUDO')
      expect(task.status).toBe('DO')
    })

    it('lança erro para id inexistente', async () => {
      await expect(controller.updateTask(99, { name: 'x' })).rejects.toThrow(
        'Tarefa com id 99 não encontrada.',
      )
    })
  })

  describe('completeTask', () => {
    it('marca a tarefa como DONE', async () => {
      await controller.createTask(makeDto())

      const task = await controller.completeTask(1)

      expect(task.status).toBe('DONE')
      expect((await controller.getDetailsTask(1)).status).toBe('DONE')
    })

    it('lança erro para id inexistente', async () => {
      await expect(controller.completeTask(99)).rejects.toThrow('não encontrada')
    })
  })

  describe('getAllTasks', () => {
    it('começa vazio', async () => {
      expect(await controller.getAllTasks()).toEqual([])
    })

    it('devolve todas as tarefas', async () => {
      await controller.createTask(makeDto({ id: 1 }))
      await controller.createTask(makeDto({ id: 2 }))

      const ids = (await controller.getAllTasks()).map((t) => t.id)
      expect(ids).toEqual([1, 2])
    })

    it('devolve uma cópia da lista', async () => {
      await controller.createTask(makeDto())

      const list = await controller.getAllTasks()
      list.push('intruso')

      expect(await controller.getAllTasks()).toHaveLength(1)
    })
  })

  describe('getDetailsTask', () => {
    it('devolve a tarefa pelo id', async () => {
      await controller.createTask(makeDto({ id: 1 }))
      await controller.createTask(makeDto({ id: 2, name: 'Segunda' }))

      expect((await controller.getDetailsTask(2)).name).toBe('Segunda')
    })

    it('lança erro para id inexistente', async () => {
      await expect(controller.getDetailsTask(99)).rejects.toThrow('não encontrada')
    })
  })

  it('não compartilha tarefas entre instâncias', async () => {
    await controller.createTask(makeDto())
    expect(await new TaskController().getAllTasks()).toEqual([])
  })
})
