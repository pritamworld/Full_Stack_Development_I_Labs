'use client'
import React, { useEffect, useMemo } from 'react'

export default function UseEffectExample() {

    const [a, setA] = React.useState(0);
    const [b, setB] = React.useState(0);

    const c = useMemo(() => {
        console.log('useMemo - UseEffectExample');
        return a * 10;
    }, [a]);

    useEffect(() => {
        console.log('1 - UseEffectExample');
    })

    useEffect(() => {
        console.log('2 - UseEffectExample');
    }, [])

    useEffect(() => {
        console.log('3 - UseEffectExample');
    }, [a])

    useEffect(() => {
        console.log('4 - UseEffectExample');
    }, [b])

    useEffect(() => {
        console.log('5 - UseEffectExample');
    }, [a, b])

  return (
    <div>
         <h1>UseEffect() hook Example</h1> 
        <button onClick={() => setA(a + 1)}>A: {a}</button>
        <button onClick={() => setB(b + 1)}>B: {b}</button>
        <p>C: {c}</p>
    </div>
  )
}
