import { useEffect, useState } from 'react';

export interface DeviceProfile {
  isMobile: boolean;
  isPortrait: boolean;
  webglSupported: boolean;
  isSoftwareGl: boolean;
  prefersReducedMotion: boolean;
}

function detectWebGLProfile(): {
  webglSupported: boolean;
  isSoftwareGl: boolean;
} {
  if (typeof document === 'undefined') {
    return { webglSupported: true, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { webglSupported: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      gpu,
    );
    return { webglSupported: true, isSoftwareGl };
  } catch {
    return { webglSupported: false, isSoftwareGl: true };
  }
}

export function useDeviceProfile(): DeviceProfile {
  const [glInfo] = useState(() => detectWebGLProfile());
  const [viewport, setViewport] = useState(() => {
    if (typeof window === 'undefined') {
      return { width: 1440, height: 900 };
    }
    return { width: window.innerWidth, height: window.innerHeight };
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize, { passive: true });

    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    media?.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', onResize);
      media?.removeEventListener('change', onMotionChange);
    };
  }, []);

  const isMobile = viewport.width < 768;
  const isPortrait = viewport.height > viewport.width;

  return {
    isMobile,
    isPortrait,
    webglSupported: glInfo.webglSupported,
    isSoftwareGl: glInfo.isSoftwareGl,
    prefersReducedMotion,
  };
}
