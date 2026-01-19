import React, { useState, useEffect, useCallback } from 'react'

const nodeTemplates = [
    { type: 'textInput', label: 'Text Prompt', description: 'Input for AI prompts' },
    { type: 'imageGen', label: 'AI Generator', description: 'Generate images with DALL-E' },
    { type: 'imageOutput', label: 'Image Output', description: 'Display generated images' },
    { type: 'brandDNA', label: 'Brand DNA', description: 'Global brand constraints' },
    { type: 'persuasionLLM', label: 'Persuasion LLM', description: 'Generate marketing copy' },
    { type: 'saliency', label: 'Saliency Heatmap', description: 'Predict visual attention' },
    { type: 'creativeMatrix', label: 'Creative Matrix', description: 'Multi-variate testing' },
    { type: 'textOverlay', label: 'Text Overlay', description: 'Add text to images' },
    { type: 'platformValidator', label: 'Platform Validator', description: 'Check image specs for social' },
    { type: 'audiencePersona', label: 'Audience Persona', description: 'Define target audience for copy' },
    { type: 'videoGen', label: 'Video Generator', description: 'Create AI videos (Sora/Veo)' },
    { type: 'gridPreview', label: 'Social Grid Preview', description: 'Preview social media grid layout' },
]

function CommandPalette({ isOpen, onClose, onSelectNode }) {
    const [search, setSearch] = useState('')
    const [selectedIndex, setSelectedIndex] = useState(0)

    const filteredNodes = nodeTemplates.filter(node =>
        node.label.toLowerCase().includes(search.toLowerCase()) ||
        node.description.toLowerCase().includes(search.toLowerCase())
    )

    useEffect(() => {
        setSelectedIndex(0)
    }, [search])

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen) return

            if (e.key === 'Escape') {
                onClose()
            } else if (e.key === 'ArrowDown') {
                e.preventDefault()
                setSelectedIndex((prev) => (prev + 1) % filteredNodes.length)
            } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setSelectedIndex((prev) => (prev - 1 + filteredNodes.length) % filteredNodes.length)
            } else if (e.key === 'Enter' && filteredNodes.length > 0) {
                e.preventDefault()
                onSelectNode(filteredNodes[selectedIndex])
                onClose()
                setSearch('')
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isOpen, filteredNodes, selectedIndex, onClose, onSelectNode])

    if (!isOpen) return null

    return (
        <div className="command-palette-overlay" onClick={onClose}>
            <div className="command-palette" onClick={(e) => e.stopPropagation()}>
                <input
                    type="text"
                    placeholder="Search nodes..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    autoFocus
                    className="command-palette-input"
                />
                <div className="command-palette-results">
                    {filteredNodes.length === 0 ? (
                        <div className="command-palette-empty">NO RESULTS</div>
                    ) : (
                        filteredNodes.map((node, index) => (
                            <div
                                key={node.type}
                                className={`command-palette-item ${index === selectedIndex ? 'selected' : ''}`}
                                onClick={() => {
                                    onSelectNode(node)
                                    onClose()
                                    setSearch('')
                                }}
                            >
                                <div className="command-palette-item-label">{node.label}</div>
                                <div className="command-palette-item-desc">{node.description}</div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default CommandPalette
