import React, { memo, useState, useEffect } from 'react'
import { Handle, Position, useReactFlow, useHandleConnections } from '@xyflow/react'

const VideoGenNode = ({ data, id }) => {
    const { deleteElements } = useReactFlow()
    // Default to text, but use data.inputMode if explicitly set
    const [mode, setMode] = useState(data.inputMode || 'text')

    // Check connections to the image handle
    const imageConnections = useHandleConnections({
        type: 'target',
        id: 'image',
    });

    // Auto-switch mode when image is connected/disconnected
    useEffect(() => {
        if (imageConnections.length > 0 && mode !== 'image') {
            setMode('image')
            // Optionally notify parent/data
            if (data.onDataChange) data.onDataChange(id, { inputMode: 'image' })
        } else if (imageConnections.length === 0 && mode === 'image') {
            // Optional: Switch back to text if disconnected? 
            // User said "switch automatically", usually means bidirectional sync or at least to image.
            // I'll assume they might want to go back to text if they disconnect.
            setMode('text')
            if (data.onDataChange) data.onDataChange(id, { inputMode: 'text' })
        }
    }, [imageConnections.length])

    const handleModeChange = (newMode) => {
        setMode(newMode)
        if (data.onDataChange) {
            data.onDataChange(id, { inputMode: newMode })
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
                    <span style={{ fontSize: '14px' }}>🎥</span>
                    <span>Video Generator</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                        fontSize: '9px',
                        background: data.model === 'sora' ? '#10B981' : '#F43F5E',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 'bold'
                    }}>
                        {data.model || 'SORA'}
                    </span>
                    <button
                        onClick={() => deleteElements({ nodes: [{ id }] })}
                        style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                        title="Delete Node"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                    </button>
                </div>
            </div>

            {/* Mode Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #27272A' }}>
                <button
                    onClick={() => handleModeChange('text')}
                    style={{
                        flex: 1,
                        background: mode === 'text' ? '#27272A' : 'transparent',
                        color: mode === 'text' ? '#E4E4E7' : '#71717A',
                        border: 'none',
                        padding: '8px',
                        fontSize: '10px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        borderRight: '1px solid #27272A'
                    }}
                >
                    Text to Video
                </button>
                <button
                    onClick={() => handleModeChange('image')}
                    style={{
                        flex: 1,
                        background: mode === 'image' ? '#27272A' : 'transparent',
                        color: mode === 'image' ? '#E4E4E7' : '#71717A',
                        border: 'none',
                        padding: '8px',
                        fontSize: '10px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        textTransform: 'uppercase'
                    }}
                >
                    Image to Video
                </button>
            </div>

            <div style={{ padding: '12px' }}>

                {/* Image Input Zone (Only in Image Mode) */}
                {mode === 'image' && (
                    <div style={{ marginBottom: '12px', position: 'relative' }}>
                        <div style={{ color: '#A1A1AA', marginBottom: '4px', fontSize: '10px', fontWeight: 'bold' }}>INPUT IMAGE</div>
                        <div style={{
                            height: '100px',
                            background: '#09090B',
                            border: '1px dashed #3F3F46',
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative'
                        }}>
                            {data.image ? (
                                <img src={data.image} alt="Input" style={{ height: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                            ) : (
                                <div style={{ textAlign: 'center', color: '#52525B', fontSize: '9px' }}>
                                    CONNECT IMAGE<br />NODE
                                </div>
                            )}
                        </div>
                        <Handle
                            type="target"
                            position={Position.Left}
                            id="image"
                            className="handle-image"
                            style={{ top: '65%', left: '-17px' }}
                        />
                    </div>
                )}

                <div style={{ marginBottom: '8px', position: 'relative' }}>
                    <div style={{ color: '#A1A1AA', marginBottom: '4px', fontSize: '10px', fontWeight: 'bold' }}>PROMPT</div>
                    <div style={{ fontSize: '11px', fontStyle: 'italic', color: '#D4D4D8', background: '#27272A', padding: '8px', borderRadius: '4px', minHeight: '32px' }}>
                        {data.prompt ? (
                            `"${data.prompt.substring(0, 80) + (data.prompt.length > 80 ? '...' : '')}"`
                        ) : (
                            <span style={{ color: '#52525B' }}>Connect prompt...</span>
                        )}
                    </div>
                    <Handle
                        type="target"
                        position={Position.Left}
                        id="prompt"
                        className="handle-string"
                        style={{ top: '28px', left: '-17px' }}
                    />
                </div>

                {data.videoUrl ? (
                    <div style={{ marginTop: '10px' }}>
                        <video
                            src={data.videoUrl}
                            controls
                            autoPlay
                            loop
                            muted
                            style={{ width: '100%', borderRadius: '4px', border: '1px solid #3F3F46' }}
                        />
                        <div style={{ fontSize: '9px', color: '#A1A1AA', marginTop: '4px', textAlign: 'right' }}>
                            {data.duration}s • {data.aspectRatio}
                        </div>
                    </div>
                ) : (
                    <div style={{
                        height: '120px',
                        background: '#18181B',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '4px',
                        color: '#52525B',
                        fontSize: '11px',
                        flexDirection: 'column',
                        gap: '6px',
                        border: '1px dashed #27272A',
                        marginTop: '12px'
                    }}>
                        <span>🎬 Waiting for Generation</span>
                    </div>
                )}
            </div>

            <Handle
                type="source"
                position={Position.Right}
                id="video"
                style={{ background: '#38BDF8', top: '85%' }}
            />
        </div>
    )
}

export default memo(VideoGenNode)
