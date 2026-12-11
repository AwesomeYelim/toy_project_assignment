import React from 'react';
import TodoListItem from './TodoListItem';
import type { Todo } from './TodoListItem';
import './TodoList.scss';


interface TodoListProps {
  todos: Todo[];
  onRemove: (id: number) => void;
  onToggle: (id: number) => void;
}

const TodoList = ({ todos, onRemove, onToggle }: TodoListProps) => {
  return (
    <div className="TodoList">
      {todos.map(todo => (
        <TodoListItem
          todo={todo}
          key={todo.id}
          onRemove={onRemove}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};



export default TodoList;