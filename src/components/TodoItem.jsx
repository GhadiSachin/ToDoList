import React, {useState, useRef, useEffect} from 'react'

export default function TodoItem({todo, onToggle, onDelete, onEdit, index, onReorder}){
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(todo.text)
  const inp = useRef()

  useEffect(()=> { if(editing) inp.current.focus() }, [editing])

  function save(){
    const t = text.trim()
    if(!t) { onDelete(todo.id); return }
    if(t !== todo.text) onEdit(t)
    setEditing(false)
  }

  return (
    <div className={'todo' + (todo.done ? ' done' : '')} role="listitem" tabIndex={0}>
      <label className="check">
        <input type="checkbox" checked={todo.done} onChange={onToggle} aria-label={'Toggle '+todo.text} />
        <span className="box"></span>
      </label>

      {editing ? (
        <input ref={inp} className="edit" value={text} onChange={e=>setText(e.target.value)} onBlur={save} onKeyDown={e=>{ if(e.key==='Enter') save(); if(e.key==='Escape') { setText(todo.text); setEditing(false) }}} />
      ) : (
        <div className="text" onDoubleClick={()=> setEditing(true)}>{todo.text}</div>
      )}

      <div className="actions">
        <button onClick={()=> setEditing(true)} aria-label="Edit">✏️</button>
        <button onClick={onDelete} aria-label="Delete">🗑️</button>
      </div>
    </div>
  )
}
