import React from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

function BrandDNANode({ data, id }) {
    const { deleteElements } = useReactFlow()

    return (
        <div style={{ padding: '0', minWidth: '280px', background: '#09090B', borderRadius: '8px', border: '1px solid #27272A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}>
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
                <span>{data.label || 'Brand DNA'}</span>
                <button
                    onClick={() => deleteElements({ nodes: [{ id }] })}
                    style={{ background: 'transparent', border: 'none', color: '#52525B', cursor: 'pointer', padding: '2px', display: 'flex' }}
                    title="Delete Node"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>
            </div>

            <div style={{ padding: '12px' }}>
                <div style={{ marginBottom: '12px' }}>
                    <label style={{ fontSize: '9px', color: '#A1A1AA', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                        Brand Colors
                    </label>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        <input
                            type="color"
                            value={data.primaryColor || '#6366F1'}
                            readOnly
                            style={{ width: '36px', height: '28px', border: '1px solid #27272A', background: 'transparent', cursor: 'pointer', borderRadius: '4px' }}
                        />
                        <input
                            type="color"
                            value={data.secondaryColor || '#818CF8'}
                            readOnly
                            style={{ width: '36px', height: '28px', border: '1px solid #27272A', background: 'transparent', cursor: 'pointer', borderRadius: '4px' }}
                        />
                        <input
                            type="color"
                            value={data.accentColor || '#A5B4FC'}
                            readOnly
                            style={{ width: '36px', height: '28px', border: '1px solid #27272A', background: 'transparent', cursor: 'pointer', borderRadius: '4px' }}
                        />
                    </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                    <label style={{ fontSize: '9px', color: '#A1A1AA', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                        Typography
                    </label>
                    <div style={{ fontSize: '11px', color: '#F4F4F5', background: '#18181B', padding: '6px', borderRadius: '4px', border: '1px solid #27272A' }}>
                        {data.fontFamily || 'Inter'}
                    </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                    <label style={{ fontSize: '9px', color: '#A1A1AA', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                        Tone
                    </label>
                    <div style={{ fontSize: '11px', color: '#F4F4F5', background: '#18181B', padding: '6px', borderRadius: '4px', border: '1px solid #27272A' }}>
                        {data.tone || 'Professional'}
                    </div>
                </div>

                <div style={{ fontSize: '9px', color: '#52525B', marginTop: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    GLOBAL CONSTRAINT
                </div>
            </div>

            <Handle
                type="source"
                position={Position.Right}
                style={{ background: '#333333', width: '6px', height: '6px', borderRadius: '1px', border: 'none' }}
            />
        </div>
    )
}

export default BrandDNANode
