import React, { useState } from 'react'
import '../styles/index.css' // Ensure we have access to variables

const platforms = {
    none: { label: 'None', aspectRatio: '1/1' },
    tiktok: { label: 'TikTok (9:16)', aspectRatio: '9/16' },
    instagram_reel: { label: 'IG Reel (9:16)', aspectRatio: '9/16' },
    instagram_feed: { label: 'IG Feed (4:5)', aspectRatio: '4/5' },
    linkedin_mobile: { label: 'LinkedIn (1:1)', aspectRatio: '1/1' }
}

const OverlayGuide = ({ platform }) => {
    if (platform === 'none') return null

    // Common styles for overlays
    const overlayStyle = {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10,
        boxSizing: 'border-box'
    }

    // Platform specific guides
    // Visualizing "Unsafe" areas where UI elements usually exist

    if (platform === 'tiktok') {
        return (
            <div style={overlayStyle}>
                {/* Right Sidebar (Likes, Comments) */}
                <div style={{ position: 'absolute', right: '10px', bottom: '150px', width: '60px', height: '300px', background: 'rgba(255, 0, 0, 0.2)', borderRadius: '8px' }}></div>
                {/* Bottom Info (Caption, Sound) */}
                <div style={{ position: 'absolute', bottom: '20px', left: '10px', right: '80px', height: '100px', background: 'rgba(255, 0, 0, 0.2)', borderRadius: '8px' }}></div>
                {/* Top Search */}
                <div style={{ position: 'absolute', top: '40px', right: '20px', width: '40px', height: '40px', background: 'rgba(255, 0, 0, 0.2)', borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', width: '100px', height: '30px', background: 'rgba(255, 0, 0, 0.2)', borderRadius: '4px' }}></div>
                <div style={{ position: 'absolute', top: '10px', width: '100%', textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '10px', fontWeight: 'bold' }}>TIKTOK SAFE ZONE</div>
            </div>
        )
    }

    if (platform === 'instagram_reel') {
        return (
            <div style={overlayStyle}>
                {/* Right Sidebar (Actions) */}
                <div style={{ position: 'absolute', right: '10px', bottom: '100px', width: '50px', height: '250px', background: 'rgba(193, 53, 132, 0.2)', borderRadius: '8px' }}></div>
                {/* Bottom Info (Profile, Caption) */}
                <div style={{ position: 'absolute', bottom: '20px', left: '10px', right: '10px', height: '80px', background: 'rgba(193, 53, 132, 0.2)', borderRadius: '8px' }}></div>
                <div style={{ position: 'absolute', top: '10px', width: '100%', textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '10px', fontWeight: 'bold' }}>IG REEL SAFE ZONE</div>
            </div>
        )
    }

    if (platform === 'instagram_feed') {
        return (
            <div style={overlayStyle}>
                {/* IG simulates 4:5 crop generally safe, maybe just header/footer context */}
                <div style={{ position: 'absolute', top: '10px', right: '10px', width: '30px', height: '30px', background: 'rgba(193, 53, 132, 0.2)', borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '30px', height: '30px', background: 'rgba(193, 53, 132, 0.2)', borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', border: '1px dashed rgba(255,255,255,0.3)', width: '80%', height: '80%' }}></div>
                <div style={{ position: 'absolute', top: '5px', width: '100%', textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '10px', fontWeight: 'bold' }}>IG FEED PREVIEW</div>
            </div>
        )
    }

    if (platform === 'linkedin_mobile') {
        return (
            <div style={overlayStyle}>
                {/* Top Bar */}
                <div style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '60px', background: 'rgba(0, 119, 181, 0.2)' }}></div>
                {/* Bottom Bar (Reactions) */}
                <div style={{ position: 'absolute', bottom: '0', left: '0', width: '100%', height: '50px', background: 'rgba(0, 119, 181, 0.2)' }}></div>
                <div style={{ position: 'absolute', top: '65px', width: '100%', textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '10px', fontWeight: 'bold' }}>LINKEDIN PREVIEW</div>
            </div>
        )
    }

    return null
}

export const PlatformSelector = ({ currentPlatform, onChange }) => {
    return (
        <select
            value={currentPlatform}
            onChange={(e) => onChange(e.target.value)}
            style={{
                width: '100%',
                background: '#18181B',
                border: '1px solid #27272A',
                color: '#F4F4F5',
                padding: '6px',
                fontSize: '11px',
                borderRadius: '4px',
                outline: 'none',
                marginTop: '8px'
            }}
        >
            {Object.entries(platforms).map(([key, config]) => (
                <option key={key} value={key}>{config.label}</option>
            ))}
        </select>
    )
}

export default OverlayGuide
