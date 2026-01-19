import React from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

function TextInputNode({ data, id }) {
    const { deleteElements, updateNodeData } = useReactFlow()

    return (
        <div style={{ padding: '0', minWidth: '240px', background: '#09090B', borderRadius: '8px', border: '1px solid #27272A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}>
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
                <span>{data.label || 'Text Prompt'}</span>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div style={{ padding: '12px' }}>
                <textarea
                    className="nodrag"
                    placeholder="Enter your prompt..."
                    style={{
                        width: '100%',
                        minHeight: '80px',
                        background: '#18181B',
                        border: '1px solid #27272A',
                        borderRadius: '4px',
                        padding: '8px',
                        color: '#F4F4F5',
                        fontFamily: 'inherit',
                        fontSize: '12px',
                        resize: 'vertical',
                        outline: 'none',
                    }}
                    value={data.prompt || ''}
                    onChange={(evt) => updateNodeData(id, { prompt: evt.target.value })}
                />
                <Handle
                    type="source"
                    position={Position.Right}
                    style={{ background: '#333333', width: '6px', height: '6px', borderRadius: '1px', border: 'none' }}
                />
            </div>
        </div>
    )
}

export default TextInputNode
