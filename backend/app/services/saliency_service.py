import cv2
import numpy as np
import requests
from PIL import Image
import io
import base64

class SaliencyService:
    def __init__(self):
        pass

    def generate_saliency_map(self, image_url: str) -> str:
        # 1. Download Image
        try:
            response = requests.get(image_url, stream=True)
            response.raise_for_status()
            image_bytes = response.content
        except Exception as e:
            raise Exception(f"Failed to download image: {e}")

        # 2. Convert to OpenCV format
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise Exception("Failed to decode image")

        # Resize for processing speed (keep aspect ratio, max dim 128)
        # Spectral Residual works well on small images
        height, width = img.shape[:2]
        small_size = 64
        img_small = cv2.resize(img, (small_size, small_size))
        
        # 3. Spectral Residual Algorithm
        gray = cv2.cvtColor(img_small, cv2.COLOR_BGR2GRAY)
        
        # FFT
        dft = cv2.dft(np.float32(gray), flags=cv2.DFT_COMPLEX_OUTPUT)
        dft_shift = np.fft.fftshift(dft)
        
        # Log Amplitude Spectrum
        magnitude_spectrum = 20 * np.log(cv2.magnitude(dft_shift[:, :, 0], dft_shift[:, :, 1]) + 1e-10)
        
        # Spectral Residual
        # Local Average of Log Spectrum
        avg_spectrum = cv2.boxFilter(magnitude_spectrum, -1, (3, 3))
        spectral_residual = magnitude_spectrum - avg_spectrum
        
        # Reconstruct (Inverse FFT)
        # Use valid phase, but replace magnitude with residual
        f_shift = dft_shift.copy()
        real_part = dft_shift[:, :, 0]
        imag_part = dft_shift[:, :, 1]
        
        # We need to reconstruct complex number from (exp(residual) * phase)? 
        # Actually standard SR: S(f) = R(f) * exp(i * Phase(f))
        # R(f) = exp(SpectralResidual)
        
        # But Phase information is preserved from original image
        # phase = arctan(imag/real)
        # complex = magnitude * (cos(phase) + i*sin(phase))
        
        # Simplified:
        # The paper says: reconstruct using Spectral Residual as magnitude and original Phase
        # But we can just do: InverseDFT( exp(SR + i*Phase) )
        
        # Let's use the explicit math:
        # P = Phase = angle(real, imag)
        # M = exp(spectral_residual)
        # New Real = M * cos(P)
        # New Imag = M * sin(P)
        
        phase = np.arctan2(imag_part, real_part)
        exp_sr = np.exp(spectral_residual)
        
        new_real = exp_sr * np.cos(phase)
        new_imag = exp_sr * np.sin(phase)
        
        new_dft_shift = np.dstack([new_real, new_imag])
        new_dft = np.fft.ifftshift(new_dft_shift)
        img_back = cv2.idft(new_dft)
        img_back = cv2.magnitude(img_back[:, :, 0], img_back[:, :, 1])
        
        # 4. Post-processing
        # Square the result
        saliency_map = img_back ** 2
        
        # Gaussian Blur
        saliency_map = cv2.GaussianBlur(saliency_map, (9, 9), 2.5)
        
        # Normalize to 0-255
        cv2.normalize(saliency_map, saliency_map, 0, 255, cv2.NORM_MINMAX)
        saliency_map = np.uint8(saliency_map)
        
        # Resize back to original size
        saliency_map_full = cv2.resize(saliency_map, (width, height))
        
        # Apply JET colormap
        heatmap = cv2.applyColorMap(saliency_map_full, cv2.COLORMAP_JET)
        
        # Overlay on original image (50% opacity)
        overlay = cv2.addWeighted(img, 0.6, heatmap, 0.4, 0)
        
        # 5. Convert back to base64
        _, buffer = cv2.imencode('.png', overlay)
        base64_str = base64.b64encode(buffer).decode('utf-8')
        
        return f"data:image/png;base64,{base64_str}"
