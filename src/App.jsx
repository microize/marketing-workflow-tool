import React from 'react'
import { ReactFlowProvider } from '@xyflow/react'
import Canvas from './components/Canvas'

function App() {
    return (
        <div className="app">
            <ReactFlowProvider>
                <Canvas />
            </ReactFlowProvider>
        </div>
    )
}

export default App
