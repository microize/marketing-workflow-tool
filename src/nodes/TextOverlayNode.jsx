import React from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

function TextOverlayNode({ data, id }) {
    const { deleteElements } = useReactFlow()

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
                <span>Text Overlay</span>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div style={{ padding: '12px' }}>

                {/* Input: Image */}
                <div style={{ position: 'relative', marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
                    <Handle
                        type="target"
                        position={Position.Left}
                        id="image"
                        className="handle-image"
                        style={{ left: '-17px' }}
                    />
                    <div style={{ fontSize: '10px', color: '#A1A1AA' }}>Input Image</div>
                </div>

                {/* Input: Text */}
                <div style={{ position: 'relative', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                        <Handle
                            type="target"
                            position={Position.Left}
                            id="text"
                            className="handle-string"
                            style={{ left: '-17px' }}
                        />
                        <div style={{ fontSize: '10px', color: '#A1A1AA' }}>Overlay Text</div>
                    </div>
                    <div style={{
                        fontSize: '11px',
                        color: '#F4F4F5',
                        background: '#18181B',
                        border: '1px solid #27272A',
                        borderRadius: '4px',
                        padding: '6px',
                        minHeight: '24px',
                        fontFamily: 'monospace'
                    }}>
                        {data.text || '...'}
                    </div>
                </div>

                {/* Input: Context */}
                <div style={{ position: 'relative', marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
                    <Handle
                        type="target"
                        position={Position.Left}
                        id="context"
                        className="handle-context"
                        style={{ left: '-17px' }}
                    />
                    <div style={{ fontSize: '10px', color: '#A1A1AA' }}>Brand DNA</div>
                </div>

                <div style={{ borderTop: '1px solid #27272A', margin: '8px 0' }}></div>

                {/* Output: Image */}
                <div style={{ position: 'relative', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <div style={{ fontSize: '10px', color: '#A1A1AA', marginRight: '8px' }}>Composited Image</div>
                    <Handle
                        type="source"
                        position={Position.Right}
                        id="output"
                        className="handle-image"
                        style={{ right: '-17px' }}
                    />
                </div>
            </div>
        </div>
    )
}

export default TextOverlayNode
