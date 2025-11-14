import React, {useEffect, useState, useRef} from 'react'
import TodoItem from './components/TodoItem'

const THEMES = {
  Microsoft: { '--bg':'#f3f6fb', '--card':'#ffffff', '--accent':'#0078d7', '--text':'#0b1a2b' },
  Ola:       { '--bg':'#e8f8f0', '--card':'#ffffff', '--accent':'#00a86b', '--text':'#04201a' },
  Swiggy:    { '--bg':'fff7ee', '--card':'#fff', '--accent':'#ff6f00', '--text':'#2a1800' }
}

function applyTheme(theme){
  const root = document.documentElement
  const vars = THEMES[theme] || THEMES.Microsoft
  Object.entries(vars).forEach(([k,v])=> root.style.setProperty(k,v))
}

function uid(){ return Math.random().toString(36).slice(2,9) }

export default function App(){
  const [theme, setTheme] = useState(localStorage.getItem('todo:theme') || 'Microsoft')
  const [todos, setTodos] = useState(()=> {
    try{ return JSON.parse(localStorage.getItem('todo:list')) || [] }
    catch(e){ return [] }
  })
  const [filter, setFilter] = useState('all')
  const inputRef = useRef()

  useEffect(()=> { applyTheme(theme); localStorage.setItem('todo:theme', theme) }, [theme])
  useEffect(()=> localStorage.setItem('todo:list', JSON.stringify(todos)), [todos])

  function addTodo(text){
    const t = text.trim()
    if(!t) return
    setTodos(prev => [{id: uid(), text: t, done: false, created: Date.now()}, ...prev])
  }
  function toggle(id){ setTodos(t=> t.map(x=> x.id===id ? {...x, done: !x.done} : x)) }
  function remove(id){ setTodos(t=> t.filter(x=> x.id!==id)) }
  function edit(id, text){ setTodos(t=> t.map(x=> x.id===id ? {...x, text} : x)) }
  function clearCompleted(){ setTodos(t=> t.filter(x=> !x.done)) }
  function reorder(fromIndex, toIndex){
    const copy = [...todos]
    const [item] = copy.splice(fromIndex,1)
    copy.splice(toIndex,0,item)
    setTodos(copy)
  }

  const shown = todos.filter(t=>{
    if(filter==='active') return !t.done
    if(filter==='completed') return t.done
    return true
  })

  return (
    <div className="app">
      <header className="top">
        <h1>TODO List</h1>
        <div className="controls">
          <select aria-label="Choose theme" value={theme} onChange={e=> setTheme(e.target.value)}>
            {Object.keys(THEMES).map(k=> <option key={k} value={k}>{k}</option>)}
          </select>
          <div className="stats">{todos.filter(t=>!t.done).length} items left</div>
        </div>
      </header>

      <main className="card">
        <form onSubmit={e=>{ e.preventDefault(); addTodo(inputRef.current.value); inputRef.current.value=''}} className="input-row">
          <input ref={inputRef} aria-label="Add todo" placeholder="Add a task and press Enter" />
        </form>

        <div className="list" role="list" aria-label="Todo list">
          {shown.length === 0 ? <div className="empty">No tasks — add one!</div> : shown.map((t, idx) =>
            <TodoItem key={t.id} todo={t} index={idx} onToggle={()=>toggle(t.id)} onDelete={()=>remove(t.id)} onEdit={text=>edit(t.id, text)} onReorder={(to)=> reorder(idx,to)} />
          )}
        </div>

        <footer className="footer">
          <div className="filters" role="tablist">
            <button className={filter==='all'?'sel':''} onClick={()=>setFilter('all')}>All</button>
            <button className={filter==='active'?'sel':''} onClick={()=>setFilter('active')}>Active</button>
            <button className={filter==='completed'?'sel':''} onClick={()=>setFilter('completed')}>Completed</button>
          </div>
          <div>
            <button onClick={()=> setTodos([])}>Clear All</button>
            <button onClick={clearCompleted}>Clear Completed</button>
          </div>
        </footer>
      </main>

      <small className="hint">Persisted in localStorage • Keyboard accessible</small>
    </div>
  )
}
