import React, { useState, useEffect } from 'react'
import { Handle, Position, useReactFlow } from '@xyflow/react'

const platforms = {
    'ig_feed': { label: 'IG Feed', width: 1080, height: 1080, ratio: 1, minRatio: 0.8, maxRatio: 1.91 },
    'ig_story': { label: 'IG Story/Reel', width: 1080, height: 1920, ratio: 9 / 16, minRatio: 0.5, maxRatio: 0.6 },
    'youtube': { label: 'YouTube Thumbnail', width: 1280, height: 720, ratio: 16 / 9, minRatio: 1.7, maxRatio: 1.8 },
    'linkedin': { label: 'LinkedIn Post', width: 1200, height: 627, ratio: 1.91, minRatio: 1.9, maxRatio: 2.0 },
    'twitter': { label: 'Twitter/X', width: 1200, height: 675, ratio: 16 / 9, minRatio: 1.7, maxRatio: 1.8 },
}

function PlatformValidatorNode({ data, id }) {
    const { deleteElements } = useReactFlow()
    const [status, setStatus] = useState('waiting') // waiting, passing, failing
    const [issues, setIssues] = useState([])
    const [imageDimensions, setImageDimensions] = useState(null)

    const platformKey = data.platform || 'ig_feed'
    const targetPlatform = platforms[platformKey]

    useEffect(() => {
        if (!data.image) {
            setStatus('waiting')
            setIssues([])
            setImageDimensions(null)
            return
        }

        const img = new Image()
        img.src = data.image
        img.onload = () => {
            const width = img.naturalWidth
            const height = img.naturalHeight
            setImageDimensions({ width, height })

            const ratio = width / height
            const currentIssues = []

            // Check Ratio
            if (ratio < targetPlatform.minRatio || ratio > targetPlatform.maxRatio) {
                currentIssues.push(`Wrong Aspect Ratio: ${ratio.toFixed(2)} (Target: ${targetPlatform.ratio.toFixed(2)})`)
            }

            // Check Minimum Resolution
            if (width < targetPlatform.width * 0.8 || height < targetPlatform.height * 0.8) {
                currentIssues.push(`Low Resolution: ${width}x${height} (Min: ${targetPlatform.width}x${targetPlatform.height})`)
            }

            setIssues(currentIssues)
            setStatus(currentIssues.length === 0 ? 'passing' : 'failing')

            // Pass validation result downstream
            if (data.onDataChange) {
                // data.onDataChange(id, { validationResult: currentIssues.length === 0 })
            }
        }
    }, [data.image, platformKey])

    return (
        <div style={{ padding: '0', minWidth: '260px', background: '#09090B', borderRadius: '8px', border: '1px solid #27272A', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}>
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
                <span>Platform Validator</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '10px', fontWeight: 'bold', color: status === 'passing' ? '#10B981' : status === 'failing' ? '#EF4444' : '#71717A' }}>
                        {status === 'waiting' ? 'WAITING' : status === 'passing' ? 'PASS' : 'FAIL'}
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

            <div style={{ padding: '12px' }}>
                <div style={{ position: 'relative', marginBottom: '12px' }}>
                    <Handle
                        type="target"
                        position={Position.Left}
                        id="image"
                        className="handle-image"
                        style={{ top: '10px', left: '-17px' }}
                    />
                    <div style={{ fontSize: '10px', color: '#A1A1AA', marginBottom: '4px' }}>Target Platform</div>
                    <select
                        value={platformKey}
                        onChange={(e) => data.onDataChange && data.onDataChange(id, { platform: e.target.value })}
                        style={{
                            width: '100%',
                            background: '#18181B',
                            border: '1px solid #27272A',
                            color: '#F4F4F5',
                            fontSize: '11px',
                            padding: '6px',
                            borderRadius: '4px',
                            outline: 'none'
                        }}
                    >
                        {Object.entries(platforms).map(([key, p]) => (
                            <option key={key} value={key}>{p.label}</option>
                        ))}
                    </select>
                </div>

                {data.image && (
                    <div style={{ marginBottom: '12px' }}>
                        <div style={{ maxHeight: '100px', overflow: 'hidden', borderRadius: '4px', border: '1px solid #27272A', display: 'flex', justifyContent: 'center', background: '#09090B' }}>
                            <img src={data.image} alt="Validation Target" style={{ height: '100%', width: 'auto', objectFit: 'contain' }} />
                        </div>
                        {imageDimensions && (
                            <div style={{ fontSize: '9px', color: '#71717A', marginTop: '2px', textAlign: 'center' }}>
                                Detected: {imageDimensions.width}x{imageDimensions.height}px
                            </div>
                        )}
                    </div>
                )}

                {issues.length > 0 && (
                    <div style={{ background: '#3D0F0F', border: '1px solid #7F1D1D', borderRadius: '4px', padding: '8px' }}>
                        <div style={{ fontSize: '10px', color: '#F87171', fontWeight: 'bold', marginBottom: '4px' }}>ISSUES FOUND:</div>
                        {issues.map((issue, i) => (
                            <div key={i} style={{ fontSize: '10px', color: '#FECACA', marginBottom: '2px' }}>• {issue}</div>
                        ))}
                    </div>
                )}

                {status === 'passing' && (
                    <div style={{ background: '#064E3B', border: '1px solid #059669', borderRadius: '4px', padding: '8px', textAlign: 'center' }}>
                        <div style={{ fontSize: '10px', color: '#34D399', fontWeight: 'bold' }}>✓ READY TO PUBLISH</div>
                    </div>
                )}

                <Handle
                    type="source"
                    position={Position.Right}
                    id="valid"
                    className="handle-boolean"
                    style={{ top: '50%', right: '-17px' }}
                />
            </div>
        </div>
    )
}

export default PlatformValidatorNode
