import React, { useState } from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'
import OverlayGuide, { PlatformSelector } from '../components/PlatformOverlay'

function ImageOutputNode({ data, id }) {
    const { deleteElements } = useReactFlow()
    const [platform, setPlatform] = useState('none')

    return (
        <div style={{ padding: '0', minWidth: '300px', background: '#09090B', borderRadius: '8px', border: '1px solid #27272A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}>
            <Handle
                type="target"
                position={Position.Left}
                style={{ background: '#333333', width: '6px', height: '6px', borderRadius: '1px', border: 'none' }}
            />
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
                <span>{data.label || 'Output Gallery'}</span>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div style={{ padding: '12px' }}>
                {/* Image Container */}
                <div
                    style={{
                        width: '100%',
                        height: 'auto',
                        minHeight: '300px',
                        background: '#09090B',
                        border: '1px solid #27272A',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#52525B',
                        fontSize: '10px',
                        overflow: 'hidden',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        position: 'relative' // Crucial for overlay
                    }}
                >
                    {data.imageUrl ? (
                        <>
                            <img
                                src={data.imageUrl}
                                alt="Generated"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block'
                                }}
                            />
                            <OverlayGuide platform={platform} />
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const link = document.createElement('a');
                                    link.href = data.imageUrl;
                                    link.download = `generated-${Date.now()}.png`;
                                    link.click();
                                }}
                                style={{
                                    position: 'absolute',
                                    top: '8px',
                                    right: '8px',
                                    background: 'rgba(0,0,0,0.6)',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    borderRadius: '4px',
                                    padding: '4px 8px',
                                    color: 'white',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    fontSize: '10px',
                                    zIndex: 10
                                }}
                                title="Download Image"
                            >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                                Save
                            </button>
                        </>
                    ) : (
                        <div style={{ padding: '20px', textAlign: 'center', color: '#3F3F46' }}>NO IMAGE GENERATED</div>
                    )}
                </div>

                {/* Platform Selector */}
                <PlatformSelector currentPlatform={platform} onChange={setPlatform} />
            </div>
        </div>
    )
}

export default ImageOutputNode
