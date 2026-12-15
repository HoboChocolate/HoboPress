import { useCallback, useRef, useState } from 'react'
import Home from './components/Home.jsx'
import Editor from './components/Editor.jsx'
import { fromTemplate } from './templates.js'
import { loadAutosave, openProject } from './storage.js'

export default function App() {
  const [doc, setDoc] = useState(null) // { project, filePath, key }
  const [toast, setToast] = useState(null)
  const timer = useRef()

  const notify = useCallback((msg) => {
    setToast(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 3500)
  }, [])

  const open = async () => {
    try {
      const res = await openProject()
      if (res) setDoc({ ...res, key: Date.now() })
    } catch (err) {
      notify(err.message)
    }
  }

  const resume = doc ? null : loadAutosave()

  return (
    <>
      {doc ? (
        <Editor key={doc.key} initial={doc.project} initialPath={doc.filePath} onHome={() => setDoc(null)} notify={notify} />
      ) : (
        <Home
          onTemplate={(id) => setDoc({ project: fromTemplate(id), filePath: null, key: Date.now() })}
          onOpen={open}
          resume={resume}
          onResume={() => setDoc({ project: resume.project, filePath: null, key: Date.now() })}
        />
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
