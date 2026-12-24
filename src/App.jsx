import { useCallback, useEffect, useRef, useState } from 'react'
import Home from './components/Home.jsx'
import Editor from './components/Editor.jsx'
import { fromTemplate } from './templates.js'
import { autosaveInfo, loadAutosave } from './autosave.js'
import { openProject } from './storage.js'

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

  // Look for autosaved work each time the home screen opens.
  const [resume, setResume] = useState(null) // { at, title }
  const atHome = !doc
  useEffect(() => {
    if (!atHome) return
    let gone = false
    autosaveInfo().then((info) => gone || setResume(info))
    return () => {
      gone = true
    }
  }, [atHome])

  const onResume = async () => {
    try {
      const project = await loadAutosave()
      if (project) setDoc({ project, filePath: null, key: Date.now() })
    } catch (err) {
      notify(`Could not open the autosaved work: ${err.message}`)
    }
  }

  return (
    <>
      {doc ? (
        <Editor key={doc.key} initial={doc.project} initialPath={doc.filePath} onHome={() => setDoc(null)} notify={notify} />
      ) : (
        <Home
          onTemplate={(id) => setDoc({ project: fromTemplate(id), filePath: null, key: Date.now() })}
          onOpen={open}
          resume={resume}
          onResume={onResume}
        />
      )}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
