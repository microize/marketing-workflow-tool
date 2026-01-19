import React, { memo } from 'react'
import { Handle, Position, useReactFlow, useHandleConnections, useNodesData } from '@xyflow/react'

const GridPreviewNode = ({ id }) => {
    const { deleteElements } = useReactFlow()
    const connections = useHandleConnections({
        type: 'target',
        id: 'input'
    })

    // Get data from all connected source nodes
    const nodesData = useNodesData(connections.map((c) => c.source))

    // Normalize to array (useNodesData returns object if single, array if multiple usually, but safety check)
    // Actually xyflow docs say: "returns the data object of the node... If you pass an array of ids, it returns an array of data objects"
    const dataList = Array.isArray(nodesData) ? nodesData : (nodesData ? [nodesData] : [])

    // Extract images (support 'imageUrl' from OutputNode or 'image' from ImageGen/Validator)
    const images = dataList
        .filter(d => d && (d.imageUrl || d.image))
        .map(d => d.imageUrl || d.image)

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
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                    <span>Social Grid Preview</span>
                </div>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div style={{ padding: '12px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '2px',
                    background: '#000',
                    border: '1px solid #27272A',
                    padding: '2px',
                    minHeight: '100px'
                }}>
                    {images.map((img, i) => (
                        <div key={i} style={{ aspectRatio: '1/1', overflow: 'hidden', position: 'relative' }}>
                            <img src={img} alt={`Grid ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                        </div>
                    ))}
                    {/* Fill remaining slots with fake skeletons if empty or < 9? No, just show connected */}
                    {images.length === 0 && (
                        <div style={{ gridColumn: 'span 3', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100px', color: '#3F3F46', fontSize: '10px', flexDirection: 'column', gap: '4px' }}>
                            <span>CONNECT IMAGES</span>
                            <span style={{ fontSize: '9px', color: '#27272A' }}>Input Node → This Node</span>
                        </div>
                    )}
                </div>
                <div style={{ marginTop: '8px', fontSize: '9px', color: '#71717A', textAlign: 'center' }}>
                    {images.length} Image{images.length !== 1 ? 's' : ''} in Grid
                </div>
            </div>

            <Handle
                type="target"
                position={Position.Left}
                id="input"
                style={{
                    background: '#E4E4E7',
                    width: '6px',
                    height: '24px',
                    borderRadius: '2px',
                    border: 'none',
                    left: '-4px'
                }}
            />
        </div>
    )
}

export default memo(GridPreviewNode)
