import type { Card } from '../types';
import { getInitialCardSM2 } from '../lib/sm2';

const base = getInitialCardSM2();

export const SEED_CARDS: Omit<Card, 'interval' | 'easeFactor' | 'repetitions' | 'dueDate'>[] = [
  { id: '1', front: 'What is a React Hook?', back: 'Hooks are functions that let you "hook into" React state and lifecycle features from function components. They were introduced in React 16.8.', category: 'Hooks' },
  { id: '2', front: 'What does useState return?', back: 'useState returns a pair: the current state value and a function to update it. Example: const [count, setCount] = useState(0).', category: 'State' },
  { id: '3', front: 'What are props in React?', back: 'Props (properties) are read-only inputs to a component. They are passed from parent to child and allow components to be configurable and reusable.', category: 'Props' },
  { id: '4', front: 'What is the difference between a function component and a class component?', back: 'Function components are plain JavaScript functions that return JSX. Class components extend React.Component and use this.state and lifecycle methods. Hooks only work in function components.', category: 'Components' },
  { id: '5', front: 'When does useEffect run?', back: 'useEffect runs after every render by default. You can pass a dependency array as the second argument to run only when those values change, or an empty array to run once on mount.', category: 'Effects' },
  { id: '6', front: 'What is the purpose of React Context?', back: 'Context provides a way to pass data through the component tree without having to pass props down manually at every level (prop drilling).', category: 'Context' },
  { id: '7', front: 'What is useRef used for?', back: 'useRef returns a mutable ref object. Common uses: (1) accessing DOM nodes, (2) keeping a mutable value that does not trigger re-renders when it changes.', category: 'Refs' },
  { id: '8', front: 'What is the key prop and why is it important?', back: 'The key prop helps React identify which items have changed, been added, or removed in lists. Keys should be stable and unique among siblings to avoid bugs and improve performance.', category: 'Rendering' },
  { id: '9', front: 'What does useCallback do?', back: 'useCallback returns a memoized callback. It is useful when passing callbacks to optimized child components that rely on reference equality to prevent unnecessary re-renders.', category: 'Hooks' },
  { id: '10', front: 'What does useMemo do?', back: 'useMemo returns a memoized value. It only recalculates when one of its dependencies changes, helping avoid expensive calculations on every render.', category: 'Hooks' },
  { id: '11', front: 'How do you handle events in React?', back: 'React uses camelCase event names (e.g. onClick) and you pass a function as the handler. To pass arguments, use an arrow function: onClick={() => handleClick(id)}.', category: 'Events' },
  { id: '12', front: 'What is lifting state up?', back: 'When several components need to share state, move the state to their closest common ancestor. The parent owns the state and passes it down via props; children report changes via callbacks.', category: 'State' },
  { id: '13', front: 'What are the phases of the React component lifecycle (class)?', back: 'Mounting (constructor, render, componentDidMount), Updating (render, componentDidUpdate), Unmounting (componentWillUnmount). With hooks, useEffect replaces most lifecycle usage.', category: 'Lifecycle' },
  { id: '14', front: 'What is the Rules of Hooks?', back: 'Only call hooks at the top level (not inside loops, conditions, or nested functions) and only from React function components or custom hooks. This ensures hooks are called in the same order every render.', category: 'Hooks' },
  { id: '15', front: 'What is a controlled component?', back: 'A form element whose value is controlled by React state. The component re-renders when the state changes, and the state updates when the user types (e.g. value={name} onChange={e => setName(e.target.value)}).', category: 'Components' },
  { id: '16', front: 'When would you use useReducer instead of useState?', back: 'useReducer is preferable when you have complex state logic, multiple sub-values, or when the next state depends on the previous one. It also lets you pass a dispatch down instead of callbacks.', category: 'State' },
  { id: '17', front: 'What is the virtual DOM?', back: 'React keeps a lightweight representation of the real DOM in memory. When state changes, React builds a new virtual DOM, diffs it with the previous one, and updates only the necessary parts of the real DOM (reconciliation).', category: 'Rendering' },
  { id: '18', front: 'How do you avoid unnecessary re-renders?', back: 'Use React.memo for components, useCallback for callbacks passed as props, useMemo for expensive computations. Also ensure state is not updated with the same reference if the value did not change.', category: 'Rendering' },
  { id: '19', front: 'What is createContext and how do you use it?', back: 'createContext creates a Context object. Provider wraps the tree and supplies the value; consumers use useContext(MyContext) to read it. Default value is used when no Provider is above.', category: 'Context' },
  { id: '20', front: 'What is the cleanup function in useEffect?', back: 'If you return a function from useEffect, React runs it when the component unmounts or before the effect runs again (when deps change). Use it to clear subscriptions, timers, or listeners.', category: 'Effects' },
];

export function getSeedCards(): Card[] {
  return SEED_CARDS.map((c) => ({
    ...c,
    ...base,
  }));
}
