import React, { useCallback, useState, useEffect } from 'react'
import {
    ReactFlow,
    Background,
    addEdge,
    useNodesState,
    useEdgesState,
    useReactFlow,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import TextInputNode from '../nodes/TextInputNode'
import ImageOutputNode from '../nodes/ImageOutputNode'
import ImageGenNode from '../nodes/ImageGenNode'
import BrandDNANode from '../nodes/BrandDNANode'
import CreativeMatrixNode from '../nodes/CreativeMatrixNode'
import TextOverlayNode from '../nodes/TextOverlayNode'
import PersuasionLLMNode from '../nodes/PersuasionLLMNode'
import SaliencyNode from '../nodes/SaliencyNode'
import PlatformValidatorNode from '../nodes/PlatformValidatorNode'
import AudiencePersonaNode from '../nodes/AudiencePersonaNode'
import VideoGenNode from '../nodes/VideoGenNode'
import GridPreviewNode from '../nodes/GridPreviewNode'
import CommandPalette from './CommandPalette'
import NodePalette from './NodePalette'

const nodeTypes = {
    textInput: TextInputNode,
    imageOutput: ImageOutputNode,
    imageGen: ImageGenNode,
    brandDNA: BrandDNANode,
    creativeMatrix: CreativeMatrixNode,
    textOverlay: TextOverlayNode,
    persuasionLLM: PersuasionLLMNode,
    saliency: SaliencyNode,
    platformValidator: PlatformValidatorNode,
    audiencePersona: AudiencePersonaNode,
    videoGen: VideoGenNode,
    gridPreview: GridPreviewNode,
}



const initialNodes = [
    {
        id: '1',
        type: 'textInput',
        position: { x: 100, y: 100 },
        data: { label: 'Text Prompt', prompt: 'A futuristic city' },
    },
    {
        id: '2',
        type: 'imageGen',
        position: { x: 400, y: 100 },
        data: { label: 'AI Generator' },
    },
    {
        id: '3',
        type: 'imageOutput',
        position: { x: 700, y: 100 },
        data: { label: 'Generated Image', imageUrl: null },
    },
]

const initialEdges = [
    { id: 'e1-2', source: '1', target: '2', targetHandle: 'prompt' },
    { id: 'e2-3', source: '2', target: '3' },
]

function Canvas() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
    const [selectedNode, setSelectedNode] = useState(null)
    const [isExecuting, setIsExecuting] = useState(false)
    const [error, setError] = useState(null)
    const [isPaletteOpen, setIsPaletteOpen] = useState(false)
    const { project } = useReactFlow()

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.key === ' ' || (e.metaKey && e.key === 'k') || (e.ctrlKey && e.key === 'k')) && !isPaletteOpen) {
                e.preventDefault()
                setIsPaletteOpen(true)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isPaletteOpen])

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge(params, eds)),
        [setEdges]
    )

    const onNodeClick = useCallback((event, node) => {
        setSelectedNode(node)
    }, [])

    const onPaneClick = useCallback(() => {
        setSelectedNode(null)
    }, [])

    const updateNodeData = useCallback((nodeId, newData) => {
        setNodes((nds) =>
            nds.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, ...newData } }
                    : node
            )
        )
    }, [setNodes])

    const addNode = useCallback((nodeTemplate) => {
        console.log('Canvas: addNode called with', nodeTemplate)
        let defaultData = { label: nodeTemplate.label }

        // Set default data based on node type
        switch (nodeTemplate.type) {
            case 'textInput':
                defaultData.prompt = ''
                break
            case 'imageGen':
                defaultData.prompt = ''
                defaultData.negativePrompt = ''
                defaultData.aspectRatio = '1024x1024'
                break
            case 'imageOutput':
                defaultData.imageUrl = null
                break
            case 'brandDNA':
                defaultData.primaryColor = '#6366F1'
                defaultData.secondaryColor = '#818CF8'
                defaultData.accentColor = '#A5B4FC'
                defaultData.fontFamily = 'Inter'
                defaultData.tone = 'Professional'
                break
            case 'creativeMatrix':
                defaultData.hooks = []
                defaultData.visuals = []
                defaultData.ctas = []
                break
            case 'textOverlay':
                defaultData.text = ''
                defaultData.position = 'Center'
                defaultData.fontSize = 24
                break
            case 'persuasionLLM':
                defaultData.product = ''
                defaultData.goal = ''
                defaultData.copy = null
                defaultData.framework = 'none'
                defaultData.lengthPreset = 'short'
                break

            case 'saliency':
                defaultData.heatmapUrl = null
                defaultData.originalUrl = null
                break
            case 'audiencePersona':
                defaultData.age = '25-34'
                defaultData.gender = 'All'
                defaultData.description = 'Tech-savvy early adopters'
                defaultData.pain_points = 'Fear of missing out, complexity'
                defaultData.desires = 'Efficiency, Status, Innovation'
                break

                defaultData.desires = 'Efficiency, Status, Innovation'
                break

            case 'videoGen':
                defaultData.prompt = ''
                defaultData.model = 'sora'
                defaultData.duration = 5
                defaultData.aspectRatio = '16:9'
                defaultData.videoUrl = null
                break

            default:
                break
        }

        const newNode = {
            id: `${Date.now()}`,
            type: nodeTemplate.type,
            position: { x: 400 + Math.random() * 100, y: 200 + Math.random() * 100 },
            data: defaultData,
        }
        console.log('Canvas: Creating new node', newNode)
        setNodes((nds) => [...nds, newNode])
        console.log('Canvas: Node added to state')
    }, [setNodes])

    const deleteNode = useCallback(() => {
        if (!selectedNode) return
        setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id))
        setEdges((eds) => eds.filter((e) => e.source !== selectedNode.id && e.target !== selectedNode.id))
        setSelectedNode(null)
    }, [selectedNode, setNodes, setEdges])

    const executeWorkflow = useCallback(async () => {
        setIsExecuting(true)
        setError(null)
        console.log("Starting Graph Execution...")

        try {
            // 1. Build Adjacency List & Find Roots
            const adjacency = {}
            const nodeMap = {}
            nodes.forEach(n => {
                nodeMap[n.id] = n
                adjacency[n.id] = []
            })

            edges.forEach(e => {
                if (adjacency[e.source]) {
                    adjacency[e.source].push({
                        target: e.target,
                        sourceHandle: e.sourceHandle,
                        targetHandle: e.targetHandle
                    })
                }
            })

            // 2. Identify Execution Order (Topological Sort / Leaf Tracing)
            const inputs = {} // Map: nodeId -> { inputHandleId: value }
            nodes.forEach(n => inputs[n.id] = {})

            const visited = new Set()
            const executionQueue = []

            const visit = (nodeId, stack = new Set()) => {
                if (stack.has(nodeId)) throw new Error("Cycle detected in workflow")
                if (visited.has(nodeId)) return

                stack.add(nodeId)
                const incomingEdges = edges.filter(e => e.target === nodeId)
                incomingEdges.forEach(e => visit(e.source, stack))

                visited.add(nodeId)
                stack.delete(nodeId)
                executionQueue.push(nodeId)
            }

            nodes.forEach(n => visit(n.id))
            console.log("Execution Order:", executionQueue)

            // 3. Execute Nodes in Order
            const nodeOutputs = {} // Map: nodeId -> { outputHandleId: value }

            for (const nodeId of executionQueue) {
                const node = nodeMap[nodeId]
                if (!node) continue

                console.log(`Executing Node: ${node.type} (${node.id})`)

                // Resolve Inputs
                const nodeInputs = {}
                const incomingEdges = edges.filter(e => e.target === nodeId)

                incomingEdges.forEach(e => {
                    const sourceOutput = nodeOutputs[e.source]
                    if (sourceOutput && sourceOutput[e.sourceHandle || 'output']) {
                        const key = e.targetHandle || 'input'
                        nodeInputs[key] = sourceOutput[e.sourceHandle || 'output']
                    }
                })

                // Execute Logic based on Type
                let outputs = {}

                switch (node.type) {
                    case 'textInput':
                        outputs['output'] = node.data.prompt
                        break

                    case 'brandDNA':
                        outputs['output'] = {
                            colors: [node.data.primaryColor, node.data.secondaryColor, node.data.accentColor],
                            font: node.data.fontFamily,
                            tone: node.data.tone
                        }
                        break

                    case 'creativeMatrix':
                        const hook = (node.data.hooks && node.data.hooks[0]) || ""
                        const visual = (node.data.visuals && node.data.visuals[0]) || ""
                        const cta = (node.data.ctas && node.data.ctas[0]) || ""

                        outputs['hook'] = hook
                        outputs['visual'] = visual
                        outputs['cta'] = cta
                        outputs['batch'] = { hooks: node.data.hooks, visuals: node.data.visuals, ctas: node.data.ctas }
                        break

                    case 'imageGen':
                        let prompt = nodeInputs['prompt'] || node.data.prompt || "A default image"
                        const context = nodeInputs['context']
                        const negativePrompt = node.data.negativePrompt || ''
                        const aspectRatio = node.data.aspectRatio || '1024x1024'
                        const model = node.data.model || 'dall-e-3'

                        // Apply Brand DNA context
                        if (context) {
                            prompt += ` in the style of ${context.tone}, using colors ${context.colors.join(', ')}`
                        }

                        // Apply negative prompts (simulate since DALL-E doesn't support them natively)
                        if (negativePrompt) {
                            prompt += `. Avoid: ${negativePrompt}`
                        }

                        console.log("Generating with prompt:", prompt, "Size:", aspectRatio, "Model:", model)

                        const response = await fetch('http://127.0.0.1:8000/api/generate', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ prompt, size: aspectRatio, model })
                        })

                        if (!response.ok) throw new Error("Generation Failed")
                        const data = await response.json()
                        outputs['image'] = data.image_url
                        outputs['output'] = data.image_url // Fallback for default connections
                        updateNodeData(nodeId, { imageUrl: data.image_url, image: data.image_url }) // Store for downstream access
                        break

                    case 'textOverlay':
                        const inputImage = nodeInputs['image']
                        const overlayText = nodeInputs['text'] || node.data.text

                        outputs['output'] = inputImage

                        updateNodeData(nodeId, {
                            lastProcessedImage: inputImage,
                            lastProcessedText: overlayText,
                            label: `OVERLAY: ${overlayText ? overlayText.substring(0, 8) + '...' : 'NONE'}`
                        })
                        break

                    case 'persuasionLLM':
                        const brandContext = nodeInputs['context'] || {}
                        const audienceContext = nodeInputs['audience'] || {}
                        const product = node.data.product
                        const goal = node.data.goal
                        const framework = node.data.framework || 'none'
                        const lengthPreset = node.data.lengthPreset || 'short'
                        const llmModel = node.data.model || 'openai'

                        if (!product || !goal) {
                            console.warn("Skipping Persuasion LLM: Missing product or goal")
                            break
                        }

                        console.log(`Generating copy with framework: ${framework}, length: ${lengthPreset}`)

                        const copyResponse = await fetch('http://127.0.0.1:8000/api/generate-copy', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                product,
                                goal,
                                context: brandContext,
                                framework,
                                length_preset: lengthPreset,
                                audience: audienceContext,
                                model: llmModel
                            })
                        })

                        if (!copyResponse.ok) throw new Error("Copy Generation Failed")
                        const copyData = await copyResponse.json()

                        outputs['copy'] = copyData.copy
                        updateNodeData(nodeId, { copy: copyData.copy })
                        break

                    case 'saliency':
                        const saliencyInput = nodeInputs['image'] || nodeInputs['input'] || nodeInputs['output'] || nodeInputs['context']
                        // Note: 'context' is just a flexible handle check, strictly should be 'image' handle

                        if (!saliencyInput || typeof saliencyInput !== 'string') {
                            console.warn("Skipping Saliency: No valid input image")
                            break
                        }

                        const saliencyRes = await fetch('http://127.0.0.1:8000/api/saliency', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ image_url: saliencyInput })
                        })

                        if (!saliencyRes.ok) throw new Error("Saliency Generation Failed")
                        const saliencyData = await saliencyRes.json()

                        updateNodeData(nodeId, {
                            heatmapUrl: saliencyData.heatmap_url,
                            originalUrl: saliencyInput
                        })
                        break

                    case 'platformValidator':
                        const validatorInput = nodeInputs['image'] || nodeInputs['input']
                        if (validatorInput) {
                            updateNodeData(nodeId, { image: validatorInput })
                            outputs['valid'] = true
                        }
                        break

                    case 'audiencePersona':
                        outputs['output'] = {
                            age: node.data.age,
                            gender: node.data.gender,
                            description: node.data.description,
                            pain_points: node.data.pain_points,
                            desires: node.data.desires
                        }
                        break

                    case 'videoGen':
                        const videoPrompt = nodeInputs['prompt'] || node.data.prompt
                        const videoImage = nodeInputs['image'] || node.data.image

                        if (!videoPrompt && !videoImage) {
                            console.warn("Skipping Video Gen: No prompt or image")
                            break
                        }

                        // Update node with inputs so UI reflects it (like preview image)
                        if (videoImage) {
                            updateNodeData(nodeId, { image: videoImage })
                        }

                        console.log("Generating Video...", videoPrompt)
                        const vidResponse = await fetch('http://127.0.0.1:8000/api/generate-video', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                prompt: videoPrompt || "Animate this image", // Default prompt if only image provided
                                image: videoImage,
                                model: node.data.model || 'sora',
                                duration: node.data.duration || 5,
                                aspect_ratio: node.data.aspectRatio || '16:9'
                            })
                        })

                        if (!vidResponse.ok) throw new Error("Video Gen Failed")
                        const vidData = await vidResponse.json()
                        updateNodeData(nodeId, { videoUrl: vidData.video_url })
                        break

                    case 'imageOutput':
                        const finalImage = nodeInputs['input'] || nodeInputs['image'] || nodeInputs['output']
                        if (finalImage) {
                            updateNodeData(nodeId, { imageUrl: finalImage })
                        }
                        break
                }

                nodeOutputs[nodeId] = outputs
            }

            console.log("Workflow Completed successfully")

        } catch (err) {
            setError(err.message)
            console.error('Workflow execution error:', err)
        } finally {
            setIsExecuting(false)
        }
    }, [nodes, edges, setNodes, updateNodeData])

    const saveWorkflow = useCallback(() => {
        const flow = { nodes, edges }
        localStorage.setItem('savedWorkflow', JSON.stringify(flow))
        alert("Workflow Saved!")
    }, [nodes, edges])

    const loadWorkflow = useCallback(() => {
        const flowStr = localStorage.getItem('savedWorkflow')
        if (flowStr) {
            const flow = JSON.parse(flowStr)
            setNodes(flow.nodes || [])
            setEdges(flow.edges || [])
            setSelectedNode(null)
        } else {
            setError("No saved workflow found")
        }
    }, [setNodes, setEdges])

    const exportImage = useCallback(() => {
        const imageNodes = nodes.filter(n => n.type === 'imageOutput' && n.data.imageUrl)

        if (imageNodes.length === 0) {
            setError('No images to export')
            return
        }

        const imageUrl = imageNodes[0].data.imageUrl
        const link = document.createElement('a')
        link.href = imageUrl
        link.download = `generated-${Date.now()}.png`
        link.click()
    }, [nodes])

    const clearCanvas = useCallback(() => {
        setNodes([])
        setEdges([])
        setSelectedNode(null)
    }, [setNodes, setEdges])

    return (
        <>
            <NodePalette onAddNode={addNode} />

            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background variant="dots" gap={20} size={1} />
            </ReactFlow>

            <CommandPalette
                isOpen={isPaletteOpen}
                onClose={() => setIsPaletteOpen(false)}
                onSelectNode={addNode}
            />

            <div className="omni-bar">
                <button onClick={executeWorkflow} disabled={isExecuting} title="Run Workflow">
                    {isExecuting ? '...' : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>}
                </button>
                <button onClick={saveWorkflow} title="Save Workflow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
                </button>
                <button onClick={loadWorkflow} title="Load Workflow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                </button>
                <button onClick={exportImage} title="Export Image">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                </button>
                <button onClick={clearCanvas} style={{ color: '#F87171', border: '1px solid #F8717133' }} title="Clear Canvas">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
            </div>

            {error && (
                <div className="error-toast" onClick={() => setError(null)}>
                    {error}
                </div>
            )}

            <div className={`context-inspector ${selectedNode ? 'open' : ''}`}>
                {selectedNode && (
                    <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3>Node Properties</h3>
                        </div>
                        <label>Node ID</label>
                        <input type="text" value={selectedNode.id} readOnly />
                        <label>Node Type</label>
                        <input type="text" value={selectedNode.type} readOnly />
                        <label>Label</label>
                        <input
                            type="text"
                            value={selectedNode.data.label || ''}
                            onChange={(e) => {
                                updateNodeData(selectedNode.id, { label: e.target.value })
                            }}
                        />

                        {selectedNode.type === 'textInput' && (
                            <>
                                <label>Prompt</label>
                                <textarea
                                    value={selectedNode.data.prompt || ''}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { prompt: e.target.value })
                                    }}
                                    rows={4}
                                />
                            </>
                        )}

                        {selectedNode.type === 'imageGen' && (
                            <>
                                <label>Model</label>
                                <select
                                    value={selectedNode.data.model || 'dall-e-3'}
                                    onChange={(e) => updateNodeData(selectedNode.id, { model: e.target.value })}
                                >
                                    <option value="dall-e-3">DALL-E 3 (OpenAI)</option>
                                    <option value="gemini-nanobanana">Gemini / NanoBanana (Google)</option>
                                </select>

                                <label>Aspect Ratio</label>
                                <select
                                    value={selectedNode.data.aspectRatio || '1024x1024'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { aspectRatio: e.target.value })
                                    }}
                                >
                                    <option value="1024x1024">Square 1:1 - IG Feed</option>
                                    <option value="1024x1280">Portrait 4:5 - IG Feed</option>
                                    <option value="1024x1792">Portrait 9:16 - IG Story/Reel</option>
                                    <option value="1792x1024">Landscape 16:9 - YouTube</option>
                                    <option value="1792x936">Landscape 1.91:1 - FB/LinkedIn</option>
                                </select>

                                <label>Prompt</label>
                                <textarea
                                    value={selectedNode.data.prompt || ''}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { prompt: e.target.value })
                                    }}
                                    rows={4}
                                    placeholder="Describe the image..."
                                />

                                <label>Negative Prompts (Avoid)</label>
                                <input
                                    type="text"
                                    value={selectedNode.data.negativePrompt || ''}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { negativePrompt: e.target.value })
                                    }}
                                    placeholder="e.g. text, watermarks, people"
                                />
                            </>
                        )}

                        {selectedNode.type === 'brandDNA' && (
                            <>
                                <label>Primary Color</label>
                                <input
                                    type="color"
                                    value={selectedNode.data.primaryColor || '#6366F1'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { primaryColor: e.target.value })
                                    }}
                                />
                                <label>Secondary Color</label>
                                <input
                                    type="color"
                                    value={selectedNode.data.secondaryColor || '#818CF8'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { secondaryColor: e.target.value })
                                    }}
                                />
                                <label>Accent Color</label>
                                <input
                                    type="color"
                                    value={selectedNode.data.accentColor || '#A5B4FC'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { accentColor: e.target.value })
                                    }}
                                />
                                <label>Font Family</label>
                                <input
                                    type="text"
                                    value={selectedNode.data.fontFamily || 'Inter'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { fontFamily: e.target.value })
                                    }}
                                />
                                <label>Tone</label>
                                <select
                                    value={selectedNode.data.tone || 'Professional'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { tone: e.target.value })
                                    }}
                                >
                                    <option>Professional</option>
                                    <option>Casual</option>
                                    <option>Friendly</option>
                                    <option>Authoritative</option>
                                    <option>Playful</option>
                                </select>
                            </>
                        )}

                        {selectedNode.type === 'creativeMatrix' && (
                            <>
                                <label>Hooks (comma-separated)</label>
                                <textarea
                                    value={(selectedNode.data.hooks || []).join(', ')}
                                    onChange={(e) => {
                                        const hooks = e.target.value.split(',').map(h => h.trim()).filter(h => h)
                                        updateNodeData(selectedNode.id, { hooks })
                                    }}
                                    rows={2}
                                    placeholder="Hook 1, Hook 2, Hook 3"
                                />
                                <label>Visuals (comma-separated)</label>
                                <textarea
                                    value={(selectedNode.data.visuals || []).join(', ')}
                                    onChange={(e) => {
                                        const visuals = e.target.value.split(',').map(v => v.trim()).filter(v => v)
                                        updateNodeData(selectedNode.id, { visuals })
                                    }}
                                    rows={2}
                                    placeholder="Visual 1, Visual 2"
                                />
                                <label>CTAs (comma-separated)</label>
                                <textarea
                                    value={(selectedNode.data.ctas || []).join(', ')}
                                    onChange={(e) => {
                                        const ctas = e.target.value.split(',').map(c => c.trim()).filter(c => c)
                                        updateNodeData(selectedNode.id, { ctas })
                                    }}
                                    rows={2}
                                    placeholder="CTA 1, CTA 2"
                                />
                            </>
                        )}

                        {selectedNode.type === 'persuasionLLM' && (
                            <>
                                <label>Model Provider</label>
                                <select
                                    value={selectedNode.data.model || 'openai'}
                                    onChange={(e) => updateNodeData(selectedNode.id, { model: e.target.value })}
                                >
                                    <option value="openai">GPT-4 (OpenAI)</option>
                                    <option value="gemini">Gemini 1.5 Pro (Google)</option>
                                </select>

                                <label>Copywriting Framework</label>
                                <select
                                    value={selectedNode.data.framework || 'none'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { framework: e.target.value })
                                    }}
                                >
                                    <option value="none">Freeform</option>
                                    <option value="aida">AIDA (Attention, Interest, Desire, Action)</option>
                                    <option value="pas">PAS (Problem, Agitate, Solution)</option>
                                    <option value="fab">FAB (Features, Advantages, Benefits)</option>
                                    <option value="4ps">4Ps (Promise, Picture, Proof, Push)</option>
                                </select>

                                <label>Length Preset</label>
                                <select
                                    value={selectedNode.data.lengthPreset || 'short'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { lengthPreset: e.target.value })
                                    }}
                                >
                                    <option value="tweet">Tweet (≤280 chars)</option>
                                    <option value="caption">Social Caption (≤125 chars)</option>
                                    <option value="short">Short Form (≤500 chars)</option>
                                    <option value="medium">Medium Form (≤1000 chars)</option>
                                    <option value="long">Long Form (≤2000 chars)</option>
                                </select>

                                <label>Product Name</label>
                                <input
                                    type="text"
                                    value={selectedNode.data.product || ''}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { product: e.target.value })
                                    }}
                                    placeholder="e.g. Smart Watch"
                                />
                                <label>Goal</label>
                                <textarea
                                    value={selectedNode.data.goal || ''}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { goal: e.target.value })
                                    }}
                                    rows={3}
                                    placeholder="What do you want to achieve?"
                                />
                            </>
                        )}


                        {selectedNode.type === 'textOverlay' && (
                            <>
                                <label>Text</label>
                                <textarea
                                    value={selectedNode.data.text || ''}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { text: e.target.value })
                                    }}
                                    rows={3}
                                />
                                <label>Position</label>
                                <select
                                    value={selectedNode.data.position || 'Center'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { position: e.target.value })
                                    }}
                                >
                                    <option>Top</option>
                                    <option>Center</option>
                                    <option>Bottom</option>
                                </select>
                                <label>Font Size (px)</label>
                                <input
                                    type="number"
                                    value={selectedNode.data.fontSize || 24}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { fontSize: parseInt(e.target.value) })
                                    }}
                                />
                            </>
                        )}

                        {selectedNode.type === 'platformValidator' && (
                            <>
                                <label>Target Platform</label>
                                <select
                                    value={selectedNode.data.platform || 'ig_feed'}
                                    onChange={(e) => {
                                        updateNodeData(selectedNode.id, { platform: e.target.value })
                                    }}
                                >
                                    <option value="ig_feed">IG Feed (1:1)</option>
                                    <option value="ig_story">IG Story/Reel (9:16)</option>
                                    <option value="youtube">YouTube (16:9)</option>
                                    <option value="linkedin">LinkedIn (1.91:1)</option>
                                    <option value="twitter">Twitter (16:9)</option>
                                </select>
                            </>
                        )}

                        {selectedNode.type === 'audiencePersona' && (
                            <>
                                <label>Age Range</label>
                                <input
                                    type="text"
                                    value={selectedNode.data.age || ''}
                                    onChange={(e) => updateNodeData(selectedNode.id, { age: e.target.value })}
                                    placeholder="e.g. 25-34"
                                />
                                <label>Gender</label>
                                <input
                                    type="text"
                                    value={selectedNode.data.gender || ''}
                                    onChange={(e) => updateNodeData(selectedNode.id, { gender: e.target.value })}
                                />
                                <label>Description</label>
                                <textarea
                                    value={selectedNode.data.description || ''}
                                    onChange={(e) => updateNodeData(selectedNode.id, { description: e.target.value })}
                                    rows={3}
                                />
                                <label>Pain Points</label>
                                <textarea
                                    value={selectedNode.data.pain_points || ''}
                                    onChange={(e) => updateNodeData(selectedNode.id, { pain_points: e.target.value })}
                                    rows={2}
                                />
                                <label>Desires</label>
                                <textarea
                                    value={selectedNode.data.desires || ''}
                                    onChange={(e) => updateNodeData(selectedNode.id, { desires: e.target.value })}
                                    rows={2}
                                />
                            </>
                        )}

                        {selectedNode.type === 'videoGen' && (
                            <>
                                <label>Model</label>
                                <select value={selectedNode.data.model || 'sora'} onChange={(e) => updateNodeData(selectedNode.id, { model: e.target.value })}>
                                    <option value="sora">Sora (OpenAI)</option>
                                    <option value="veo">Veo (Google)</option>
                                </select>
                                <label>Prompt</label>
                                <textarea value={selectedNode.data.prompt || ''} onChange={(e) => updateNodeData(selectedNode.id, { prompt: e.target.value })} rows={3} />
                                <label>Duration (s)</label>
                                <select value={selectedNode.data.duration || 5} onChange={(e) => updateNodeData(selectedNode.id, { duration: parseInt(e.target.value) })}>
                                    <option value={5}>5 seconds</option>
                                    <option value={10}>10 seconds</option>
                                </select>
                                <label>Aspect Ratio</label>
                                <select value={selectedNode.data.aspectRatio || '16:9'} onChange={(e) => updateNodeData(selectedNode.id, { aspectRatio: e.target.value })}>
                                    <option value="16:9">16:9 Landscape</option>
                                    <option value="9:16">9:16 Portrait</option>
                                    <option value="1:1">1:1 Square</option>
                                </select>
                            </>
                        )}

                        <div style={{ marginTop: '20px', borderTop: '1px solid #333', paddingTop: '10px' }}>
                            <button
                                onClick={deleteNode}
                                style={{
                                    background: '#1F1F1F',
                                    color: '#EF4444',
                                    border: '1px solid #EF4444',
                                    padding: '8px',
                                    borderRadius: '4px',
                                    fontSize: '11px',
                                    cursor: 'pointer',
                                    width: '100%',
                                    fontWeight: 600
                                }}
                            >
                                DELETE NODE
                            </button>
                        </div>
                    </>
                )}
            </div >
        </>
    )
}

export default Canvas
