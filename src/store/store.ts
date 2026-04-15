import { atom } from "jotai"
import { loadable } from "jotai/utils"
import { getTodos } from "../atoms/todo.atom"

const asyncAtom = atom(async () => {
  return await getTodos()
})

export const loadableAtom = loadable(asyncAtom)