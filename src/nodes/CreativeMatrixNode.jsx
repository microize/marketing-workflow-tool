import React from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

function CreativeMatrixNode({ data, id }) {
    const { deleteElements } = useReactFlow()
    const hooks = data.hooks || []
    const visuals = data.visuals || []
    const ctas = data.ctas || []
    const totalVariations = hooks.length * visuals.length * ctas.length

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
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>Matrix Iterator</span>
                    <span style={{ fontSize: '10px', color: '#71717A' }}>{totalVariations} VARS</span>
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
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {/* Outputs */}

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', position: 'relative' }}>
                        <span style={{ fontSize: '10px', color: '#A1A1AA', marginRight: '8px' }}>Hook (Text)</span>
                        <Handle
                            type="source"
                            position={Position.Right}
                            id="hook"
                            className="handle-string"
                            style={{ right: '-17px' }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', position: 'relative' }}>
                        <span style={{ fontSize: '10px', color: '#A1A1AA', marginRight: '8px' }}>Visual Prompt</span>
                        <Handle
                            type="source"
                            position={Position.Right}
                            id="visual"
                            className="handle-string"
                            style={{ right: '-17px' }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', position: 'relative' }}>
                        <span style={{ fontSize: '10px', color: '#A1A1AA', marginRight: '8px' }}>CTA (Text)</span>
                        <Handle
                            type="source"
                            position={Position.Right}
                            id="cta"
                            className="handle-string"
                            style={{ right: '-17px' }}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', position: 'relative', marginTop: '4px' }}>
                        <span style={{ fontSize: '10px', color: '#4ADE80', marginRight: '8px', fontWeight: 'bold' }}>Batch Config</span>
                        <Handle
                            type="source"
                            position={Position.Right}
                            id="batch"
                            className="handle-matrix"
                            style={{ right: '-17px' }}
                        />
                    </div>
                </div>

                <div style={{
                    marginTop: '12px',
                    fontSize: '10px',
                    color: '#52525B',
                    borderTop: '1px solid #27272A',
                    paddingTop: '8px'
                }}>
                    Define lists in Context Inspector
                </div>
            </div>
        </div>
    )
}

export default CreativeMatrixNode
