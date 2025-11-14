import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import App from '../App'
import * as api from '../api/tasks'
import TaskData from '../components/TaskData'

vi.mock('../api/tasks', () => ({
    fetchTasks: vi.fn(),
    createTask: vi.fn()
}))

describe("testing App.jsx", () => {
    it("returns heading of the document", async () => {
        render(<App />)
        const heading = screen.getByText(/hello world/i)
        expect(heading).toBeInTheDocument()
    })
    it('fetch users from the API', async () => {
        api.fetchTasks.mockResolvedValueOnce([
            { _id: 1, name: 'Learn React', taskDescription: 'hooks' },
            { _id: 2, name: 'Learn Vitest', taskDescription: 'jest mock' }
        ])

        render(<TaskData />)
        await waitFor(() => {
            expect(screen.getByText(/learn react/i)).toBeInTheDocument()
            expect(screen.getByText(/jest mock/i)).toBeInTheDocument()
        })
    })
    it('create task to the todolist', async () => {
        api.createTask.mockResolvedValueOnce(
            { _id: 1, taskName: 'dabibit', taskDescription: "dobibibit" }
        )
        const result = await api.createTask({
            taskName: 'dabibit',
            taskDescription: 'dobibibit'
        })
        expect(result.taskName).toBe('dabibit')
    })

    it('create task to the todolist using spyon',async()=>{
        const spy = vi.spyOn(api,'createTask').mockResolvedValue({taskName:"jest and mock"})
        const user = await api.createTask()
        // expect(spy).toHaveBeenCalled()
        console.log(user.taskName)
        expect(user.taskName).toBe("jest and mock")
    })
})