import React, { useState } from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

function SaliencyNode({ data, id }) {
    const { deleteElements } = useReactFlow()
    const [viewMode, setViewMode] = useState('heatmap') // 'heatmap' or 'original'

    return (
        <div style={{ padding: '0', minWidth: '250px', background: '#09090B', borderRadius: '8px', border: '1px solid #27272A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}>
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
                <span>Saliency Heatmap</span>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <Handle
                type="target"
                position={Position.Left}
                id="image"
                className="handle-image"
                style={{ top: '60px', left: '-5px' }}
            />

            <div style={{ padding: '12px' }}>
                <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'flex-end' }}>
                    {data.heatmapUrl && (
                        <button
                            onClick={() => setViewMode(prev => prev === 'heatmap' ? 'original' : 'heatmap')}
                            style={{
                                background: 'transparent',
                                border: '1px solid #3F3F46',
                                color: '#A1A1AA',
                                fontSize: '9px',
                                cursor: 'pointer',
                                padding: '2px 6px',
                                borderRadius: '2px',
                                textTransform: 'uppercase'
                            }}
                        >
                            {viewMode === 'heatmap' ? 'Show Original' : 'Show Heatmap'}
                        </button>
                    )}
                </div>

                <div
                    style={{
                        width: '100%',
                        height: '200px',
                        background: '#09090B',
                        border: '1px solid #27272A',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#52525B',
                        fontSize: '10px',
                        overflow: 'hidden',
                        position: 'relative'
                    }}
                >
                    {data.heatmapUrl && viewMode === 'heatmap' ? (
                        <img
                            src={data.heatmapUrl}
                            alt="Saliency Map"
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                    ) : data.originalUrl ? (
                        <img
                            src={data.originalUrl}
                            alt="Original"
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                    ) : (
                        <div style={{ textAlign: 'center', color: '#3F3F46' }}>
                            WAITING FOR<br />IMAGE INPUT
                        </div>
                    )}
                </div>

                <div style={{ marginTop: '5px', fontSize: '9px', color: '#52525B', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Predicted Attention
                </div>
            </div>
        </div>
    )
}

export default SaliencyNode
