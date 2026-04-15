import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface IData {
    id: number
    name: string
    description: string
    status: boolean
}

export interface CounterState {
    value: number,
    data: IData[]
}

const initialState: CounterState = {
    value: 0,
    data: [{ id: 1, name: "string", status: true, description: "asldm" }]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        deleteTOdo: (state, action) => {
            state.data = state.data.filter((e) => e.id != action.payload)
        },
        addtodo: (newuser, action) => {
            newuser.data.push(action.payload)
        }

    },
})

// Action creators are generated for each case reducer function
export const { deleteTOdo,addtodo } = todoSlice.actions

export default todoSlice.reducer