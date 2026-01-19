import React, { memo } from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

const AudiencePersonaNode = ({ data, id }) => {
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '14px' }}>👥</span>
                    <span>Audience Persona</span>
                </div>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div style={{ padding: '12px', fontSize: '11px', color: '#A1A1AA' }}>
                <div style={{ marginBottom: '8px' }}>
                    <div style={{ color: '#71717A', marginBottom: '2px', textTransform: 'uppercase', fontSize: '9px', fontWeight: 'bold' }}>Demographics</div>
                    <div style={{ color: '#E4E4E7' }}>{data.age || 'Any Age'} • {data.gender || 'Any Gender'}</div>
                </div>

                <div style={{ marginBottom: '8px' }}>
                    <div style={{ color: '#71717A', marginBottom: '2px', textTransform: 'uppercase', fontSize: '9px', fontWeight: 'bold' }}>Description</div>
                    <div style={{ fontStyle: 'italic', color: '#A1A1AA' }}>"{data.description ? data.description.substring(0, 50) + (data.description.length > 50 ? '...' : '') : 'No description'}"</div>
                </div>

                <div style={{ marginBottom: '4px' }}>
                    <div style={{ color: '#71717A', marginBottom: '2px', textTransform: 'uppercase', fontSize: '9px', fontWeight: 'bold' }}>Pain Points</div>
                    <div style={{ color: '#E4E4E7' }}>{data.pain_points ? 'defined' : 'undefined'}</div>
                </div>
            </div>

            <Handle
                type="source"
                position={Position.Right}
                id="audience"
                style={{
                    background: '#C084FC',
                    width: '6px',
                    height: '6px',
                    borderRadius: '1px',
                    right: '-5px',
                    border: 'none'
                }}
            />
        </div>
    )
}

export default memo(AudiencePersonaNode)
