import { useAtom } from 'jotai'
import React, { useState } from 'react'
import { loablee, image, deleteuser, togleuser, adduser } from './atoms/todo.atom'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './components/ui/alert-dialog'
import { useFormik } from 'formik'
const App = () => {
  const [todos] = useAtom(loablee)
  const [, deletetodo] = useAtom(deleteuser)
  const [, toggle] = useAtom(togleuser)
  const [, addres] = useAtom(adduser)
  const [open, setopen] = useState(false)
  const [edit, edituser] = useState(null)
  let handleedit = (user) => {
    edituser(user)
    setValues({ Name: user.name, Description: user.description })
    setopen(true)
  }
  const { handleChange, handleSubmit, setFieldValue, values, setValues, resetForm } = useFormik({
    initialValues: {
      id: "",
      Name: "",
      Description: "",
      file: null as File | null
    },
    onSubmit: (values) => {
      const formdata = new FormData()
      formdata.append("Name", values.Name)
      formdata.append("Description", values.Description)
      if (values.file) {
        formdata.append("Images", values.file)
      }
      addres(formdata)
      setopen(true)
    }
  })
  if (todos.state === "loading") {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    )
  }

  if (todos.state === "hasError") {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="rounded-lg bg-red-50 p-4 text-red-700 shadow-sm">Ошибка загрузки данных</div>
      </div>
    )
  }

  return (
    <>
      <AlertDialog open={open} onOpenChange={setopen}>
        <AlertDialogTrigger asChild>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-95">
            + Добавить
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent className="sm:max-w-[400px] rounded-3xl border-none shadow-2xl">
          <AlertDialogHeader>

            <AlertDialogDescription asChild>
              <form onSubmit={handleSubmit} className="space-y-5 mt-6">
                <div className="group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Медиа</label>
                  <input
                    type="file"
                    className="w-full text-sm mt-1 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                    onChange={(e) => setFieldValue("file", e.target.files?.[0])}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Название</label>
                  <input
                    className="w-full bg-slate-100 border-2 border-transparent rounded-2xl px-4 py-3.5 focus:bg-white focus:border-indigo-500 transition-all outline-none text-slate-900 font-medium mt-1"
                    value={values.Name}
                    onChange={handleChange}
                    type="text"
                    name='Name'
                    placeholder="Введите название..."
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.1em] ml-1">Описание</label>
                  <textarea
                    className="w-full bg-slate-100 border-2 border-transparent rounded-2xl px-4 py-3.5 focus:bg-white focus:border-indigo-500 transition-all outline-none text-slate-900 font-medium mt-1 min-h-[120px] resize-none"
                    value={values.Description}
                    onChange={handleChange}
                    name='Description'
                    placeholder="Детали задачи..."
                  />
                </div>
                <button type='submit'>Save</button>
              </form>
            </AlertDialogDescription>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
      <div className="min-h-screen bg-slate-50 py-12 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight">Daily Tasks</h1>
            <div className="mt-2 h-1 w-20 bg-indigo-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {todos.data.map((e) => (
              <div key={e.id} className="group relative flex flex-col overflow-hidden rounded-3xl bg-white transition-all hover:shadow-2xl hover:shadow-indigo-100">
                <div className="relative h-52 w-full overflow-hidden bg-slate-200">
                  {e.images.map((img) => {
                    return <img src={`${image}/${img.imageName}`} alt="" />
                  })}
                  <div className="absolute top-4 right-4">
                    <p>{e.isCompleted ? "Active" : "Inactive"}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-8">
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">{e.name}</h3>
                  <p className="text-slate-500 leading-relaxed line-clamp-3 mb-6">{e.description}</p>
                  <div className="flex items-center gap-5">
                    <button onClick={() => deletetodo(e.id)} className="w-full py-3 px-6 rounded-xl bg-slate-900 text-white font-medium transition-all hover:bg-indigo-600 active:scale-95">
                      Delete
                    </button>
                    <input type="checkbox" checked={e.isCompleted} onChange={() => toggle(e.id)} />
                    <button onClick={() => handleedit(e)}>Edit</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default App