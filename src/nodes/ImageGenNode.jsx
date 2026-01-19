import React, { useState, useEffect } from 'react'
import { Handle, Position, useReactFlow, useHandleConnections, useNodesData } from '@xyflow/react'

const aspectRatios = [
    { label: 'Square 1:1', value: '1024x1024', platform: 'IG Feed' },
    { label: 'Portrait 4:5', value: '1024x1280', platform: 'IG Feed' },
    { label: 'Portrait 9:16', value: '1024x1792', platform: 'IG Story/Reel' },
    { label: 'Landscape 16:9', value: '1792x1024', platform: 'YouTube' },
    { label: 'Landscape 1.91:1', value: '1792x936', platform: 'FB/LinkedIn' },
]

function ImageGenNode({ data, id }) {
    const { deleteElements } = useReactFlow()
    const [prompt, setPrompt] = useState(data.prompt || '')
    const [negativePrompt, setNegativePrompt] = useState(data.negativePrompt || '')
    const [aspectRatio, setAspectRatio] = useState(data.aspectRatio || '1024x1024')

    // Handle Connections to Prompt
    const promptConnections = useHandleConnections({
        type: 'target',
        id: 'prompt',
    });
    const promptNodeData = useNodesData(promptConnections?.[0]?.source);
    // Determine connected prompt (if any)
    // TextInputNode stores prompt in data.prompt. CreativeMatrix might store in data.visuals? 
    // We'll check common keys: prompt, visual, text, or use the entire data if string?
    const connectedPrompt = promptNodeData ? (promptNodeData.prompt || promptNodeData.visual || (typeof promptNodeData.text === 'string' ? promptNodeData.text : null)) : null;

    const handlePromptChange = (e) => {
        setPrompt(e.target.value)
        if (data.onDataChange) {
            data.onDataChange(id, { prompt: e.target.value })
        }
    }

    // ... (rest of handlers omitted for brevity in thought, but included in output if I rewrite whole file? 
    // Wait, replace_file_content targets a range. The imports are at top. The body is in return.
    // I need to update IMPORTS (line 1-2) and BODY (line 12+).
    // I can't use single replace for both easily if I want to keep other handlers intact.
    // I'll use multi_replace.

    const handleNegativeChange = (e) => {
        setNegativePrompt(e.target.value)
        if (data.onDataChange) {
            data.onDataChange(id, { negativePrompt: e.target.value })
        }
    }

    const handleAspectChange = (e) => {
        setAspectRatio(e.target.value)
        if (data.onDataChange) {
            data.onDataChange(id, { aspectRatio: e.target.value })
        }
    }

    return (
        <div style={{ padding: '0', minWidth: '300px', background: '#09090B', borderRadius: '8px', border: '1px solid #27272A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}>
            <div style={{
                padding: '10px 12px',
                borderBottom: '1px solid #27272A',
                background: '#18181B',
                borderTopLeftRadius: '8px',
                borderTopRightRadius: '8px',
                fontWeight: 600,
                fontSize: '12px',
                color: '#E4E4E7',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>AI Generator</span>
                    <span style={{
                        fontSize: '9px',
                        background: data.model === 'gemini-nanobanana' ? '#F59E0B' : '#10B981',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 'bold'
                    }}>
                        {data.model === 'gemini-nanobanana' ? 'NANO' : 'D3'}
                    </span>
                </div>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div style={{ padding: '12px', position: 'relative' }}>

                {/* Aspect Ratio Selector */}
                <div style={{ marginBottom: '10px' }}>
                    <div style={{ fontSize: '10px', color: '#A1A1AA', marginBottom: '4px' }}>Aspect Ratio</div>
                    <select
                        value={aspectRatio}
                        onChange={handleAspectChange}
                        className="nodrag"
                        style={{
                            width: '100%',
                            background: '#18181B',
                            border: '1px solid #27272A',
                            color: '#F4F4F5',
                            fontSize: '11px',
                            padding: '6px',
                            borderRadius: '4px',
                            outline: 'none'
                        }}
                    >
                        {aspectRatios.map(ar => (
                            <option key={ar.value} value={ar.value}>
                                {ar.label} - {ar.platform}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Prompt Input */}
                <div style={{ position: 'relative', marginBottom: '12px' }}>
                    <Handle
                        type="target"
                        position={Position.Left}
                        id="prompt"
                        className="handle-string"
                        style={{ top: '10px', left: '-17px' }}
                    />
                    <div style={{ fontSize: '10px', color: '#A1A1AA', marginBottom: '4px', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Prompt (What to create)</span>
                        {connectedPrompt && <span style={{ color: '#10B981', fontWeight: 600 }}>Linked 🔗</span>}
                    </div>
                    <textarea
                        value={connectedPrompt || prompt}
                        onChange={handlePromptChange}
                        placeholder={connectedPrompt ? "Using linked prompt..." : "Describe the image..."}
                        readOnly={!!connectedPrompt}
                        className="nodrag"
                        style={{
                            width: '100%',
                            background: connectedPrompt ? '#131315' : '#18181B',
                            border: connectedPrompt ? '1px dashed #10B981' : '1px solid #27272A',
                            color: connectedPrompt ? '#E4E4E7' : '#F4F4F5',
                            fontSize: '11px',
                            padding: '8px',
                            borderRadius: '4px',
                            resize: 'vertical',
                            minHeight: '60px',
                            outline: 'none',
                            opacity: connectedPrompt ? 0.9 : 1
                        }}
                    />
                </div>

                {/* Negative Prompt */}
                <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '10px', color: '#A1A1AA', marginBottom: '4px' }}>Avoid (Negative)</div>
                    <input
                        type="text"
                        value={negativePrompt}
                        onChange={handleNegativeChange}
                        placeholder="e.g. text, watermarks, people"
                        style={{
                            width: '100%',
                            background: '#18181B',
                            border: '1px solid #27272A',
                            color: '#F4F4F5',
                            fontSize: '11px',
                            padding: '6px',
                            borderRadius: '4px',
                            outline: 'none'
                        }}
                    />
                </div>

                {/* Brand DNA Context */}
                <div style={{ position: 'relative', marginBottom: '12px' }}>
                    <Handle
                        type="target"
                        position={Position.Left}
                        id="context"
                        className="handle-context"
                        style={{ top: '50%', left: '-17px' }}
                    />
                    <div style={{ fontSize: '10px', color: '#A1A1AA' }}>Brand DNA (Context)</div>
                </div>

                {/* Output */}
                <div style={{ position: 'relative', marginTop: '16px', textAlign: 'right' }}>
                    <div style={{ fontSize: '10px', color: '#A1A1AA' }}>Image (Raw)</div>
                    <Handle
                        type="source"
                        position={Position.Right}
                        id="image"
                        className="handle-image"
                        style={{ top: '50%', right: '-17px' }}
                    />
                </div>

            </div>
        </div>
    )
}

export default ImageGenNode
