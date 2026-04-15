import axios from "axios"
import { atom } from "jotai"
import { loadable } from "jotai/utils"

export const api = "http://37.27.29.18:8001/api/to-dos"
export const image = "http://37.27.29.18:8001/images"
const check = "http://37.27.29.18:8001/completed"
export interface Iimage {
  id: number,
  imageName: string
}

export interface Idata {
  id: number,
  name: string,
  description: string,
  IsCompleted: boolean,
  images: Iimage[]
}
export const refreshatom = atom(0)

const Getuser = atom(async (get) => {
  try {
    get(refreshatom)
    const { data } = await axios.get(api)
    return data.data
  } catch (error) {
    console.error(error);
  }
})

export const loablee = loadable(Getuser)

export const deleteuser = atom(null, async (get, set, id: number) => {
  await axios.delete(`${api}?id=${id}`)
  const prev = get(refreshatom)
  set(refreshatom, prev + 1)
})
export const togleuser = atom(null, async (get, set, id: number) => {
  await axios.put(`${check}?id=${id}`)
  const prev = get(refreshatom)
  set(refreshatom, prev + 1)
})
export const adduser = atom(null, async (get, set, newuser) => {
  await axios.post(api, newuser)
  const prev = get(refreshatom)
  set(refreshatom, prev + 1)
})