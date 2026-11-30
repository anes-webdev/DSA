import { useState, useEffect, useLayoutEffect } from 'react';

export default function EventLoopDemo() {
  const [count, setCount] = useState(0);

  useLayoutEffect(() => {
    console.log('useLayoutEffect', count);
  });

  useEffect(() => {
    console.log('useEffect', count);
  });

  const handleClick = () => {
    console.log('handler start');

    setCount((c) => c + 1); // queued as a microtask

    // queued as a microtask
    Promise.resolve().then(() => {
      console.log('promise microtask');
    });

    // queued as a task
    setTimeout(() => {
      console.log('timeout macrotask');
    }, 0);

    console.log('handler end');
  };

  return <button onClick={handleClick}>Click</button>;
}
