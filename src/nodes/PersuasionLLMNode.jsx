import React from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

const frameworks = [
    { value: 'none', label: 'Freeform' },
    { value: 'aida', label: 'AIDA (Attention, Interest, Desire, Action)', desc: 'Classic direct response' },
    { value: 'pas', label: 'PAS (Problem, Agitate, Solution)', desc: 'Pain-focused messaging' },
    { value: 'fab', label: 'FAB (Features, Advantages, Benefits)', desc: 'Product-centric' },
    { value: '4ps', label: '4Ps (Promise, Picture, Proof, Push)', desc: 'High-conversion sales copy' },
]

const lengthPresets = [
    { value: 'tweet', label: 'Tweet', maxChars: 280 },
    { value: 'caption', label: 'Social Caption', maxChars: 125 },
    { value: 'short', label: 'Short Form', maxChars: 500 },
    { value: 'medium', label: 'Medium Form', maxChars: 1000 },
    { value: 'long', label: 'Long Form', maxChars: 2000 },
]

function PersuasionLLMNode({ data, id }) {
    const { deleteElements } = useReactFlow()

    return (
        <div style={{ padding: '0', minWidth: '320px', background: '#09090B', borderRadius: '8px', border: '1px solid #27272A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}>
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
                    <span>Persuasion LLM</span>
                    <span style={{
                        fontSize: '9px',
                        background: data.model === 'gemini' ? '#8B5CF6' : '#10B981',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        fontWeight: 'bold'
                    }}>
                        {data.model === 'gemini' ? 'GEMINI' : 'GPT-4'}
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
                {/* Brand Context Handle */}
                <div style={{ position: 'absolute', left: '-8px', top: '15px', fontSize: '9px', color: '#52525B', pointerEvents: 'none', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Brand</div>
                <Handle
                    type="target"
                    position={Position.Left}
                    id="context"
                    className="handle-context"
                    style={{ top: '25px', left: '-5px' }}
                />

                {/* Audience Context Handle */}
                <div style={{ position: 'absolute', left: '-8px', top: '55px', fontSize: '9px', color: '#52525B', pointerEvents: 'none', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Audience</div>
                <Handle
                    type="target"
                    position={Position.Left}
                    id="audience"
                    className="handle-context"
                    style={{ top: '65px', left: '-5px' }}
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {/* Framework Selector */}
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', color: '#A1A1AA', marginBottom: '4px' }}>FRAMEWORK</label>
                        <select
                            value={data.framework || 'none'}
                            readOnly
                            style={{
                                width: '100%',
                                background: '#18181B',
                                border: '1px solid #27272A',
                                color: '#F4F4F5',
                                padding: '6px',
                                fontSize: '11px',
                                borderRadius: '4px',
                                outline: 'none'
                            }}
                        >
                            {frameworks.map(f => (
                                <option key={f.value} value={f.value}>{f.label}</option>
                            ))}
                        </select>
                        {data.framework && data.framework !== 'none' && (
                            <div style={{ fontSize: '9px', color: '#71717A', marginTop: '2px', fontStyle: 'italic' }}>
                                {frameworks.find(f => f.value === data.framework)?.desc}
                            </div>
                        )}
                    </div>

                    {/* Length Preset */}
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', color: '#A1A1AA', marginBottom: '4px' }}>LENGTH PRESET</label>
                        <select
                            value={data.lengthPreset || 'short'}
                            readOnly
                            style={{
                                width: '100%',
                                background: '#18181B',
                                border: '1px solid #27272A',
                                color: '#F4F4F5',
                                padding: '6px',
                                fontSize: '11px',
                                borderRadius: '4px',
                                outline: 'none'
                            }}
                        >
                            {lengthPresets.map(l => (
                                <option key={l.value} value={l.value}>
                                    {l.label} (≤{l.maxChars} chars)
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Product Name */}
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', color: '#A1A1AA', marginBottom: '4px' }}>PRODUCT</label>
                        <input
                            type="text"
                            value={data.product || ''}
                            readOnly
                            placeholder="e.g. Eco-friendly Water Bottle"
                            style={{
                                width: '100%',
                                background: '#18181B',
                                border: '1px solid #27272A',
                                color: '#F4F4F5',
                                padding: '6px',
                                fontSize: '11px',
                                borderRadius: '4px',
                                outline: 'none'
                            }}
                        />
                    </div>

                    {/* Goal */}
                    <div>
                        <label style={{ display: 'block', fontSize: '10px', color: '#A1A1AA', marginBottom: '4px' }}>GOAL</label>
                        <textarea
                            value={data.goal || ''}
                            readOnly
                            placeholder="e.g. Drive newsletter signups from Gen Z"
                            rows={2}
                            style={{
                                width: '100%',
                                background: '#18181B',
                                border: '1px solid #27272A',
                                color: '#F4F4F5',
                                padding: '6px',
                                fontSize: '11px',
                                borderRadius: '4px',
                                outline: 'none',
                                resize: 'none'
                            }}
                        />
                    </div>

                    {/* Generated Copy Output */}
                    {data.copy && (
                        <div style={{ marginTop: '4px', padding: '10px', background: '#000', border: '1px solid #27272A', borderRadius: '4px' }}>
                            <div style={{ fontSize: '10px', color: '#71717A', marginBottom: '6px', fontWeight: 'bold', textTransform: 'uppercase' }}>Generated Copy:</div>
                            <div style={{ fontSize: '11px', color: '#FAFAFA', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
                                {data.copy}
                            </div>
                            <div style={{ fontSize: '9px', color: '#52525B', marginTop: '6px', textAlign: 'right' }}>
                                {data.copy.length} characters
                            </div>
                        </div>
                    )}
                </div>

                <Handle
                    type="source"
                    position={Position.Right}
                    id="copy"
                    className="handle-string"
                />
            </div>
        </div>
    )
}

export default PersuasionLLMNode
