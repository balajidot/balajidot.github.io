import { useEffect, useRef } from 'react';
import fragment from './stack.frag?raw';

const vertex = `#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID==1 ? 3. : -1., gl_VertexID==2 ? 3. : -1., 0., 1.);
}`;

function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', {
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  const angle = gl.getUniformLocation(program, 'tilt');
  gl.uniform2f(gl.getUniformLocation(program, 'size'), canvas.width, canvas.height);
  return {
    draw(x, y) {
      gl.uniform2f(angle, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    lost() {
      return gl.isContextLost();
    },
    dispose() {
      gl.deleteProgram(program);
    },
  };
}

export default function Stack() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let renderer,
      frame,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    function render() {
      frame = 0;
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.006) frame = requestAnimationFrame(render);
      else {
        x = tx;
        y = ty;
      }
      renderer.draw(x, y);
      canvas.parentElement.classList.toggle('moving', Boolean(x || y));
    }
    function point(event) {
      if (reduced.matches) return;
      if (renderer === undefined) {
        canvas.width = canvas.height = Math.min(880, Math.round(canvas.clientWidth * 1.65));
        renderer = createRenderer(canvas);
      }
      if (!renderer) return;
      const bounds = canvas.getBoundingClientRect();
      if (renderer.lost()) return;
      tx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      ty = 1 - ((event.clientY - bounds.top) / bounds.height) * 2;
      if (!frame) frame = requestAnimationFrame(render);
    }
    function reset() {
      tx = ty = 0;
      if (renderer && !frame) frame = requestAnimationFrame(render);
    }
    function hide() {
      cancelAnimationFrame(frame);
      frame = x = y = tx = ty = 0;
      canvas.parentElement?.classList.remove('moving');
    }
    function restore() {
      renderer = undefined;
    }
    canvas.addEventListener('webglcontextrestored', restore);
    canvas.addEventListener('pointermove', point);
    canvas.addEventListener('pointerleave', reset);
    canvas.addEventListener('pointercancel', reset);
    canvas.addEventListener('webglcontextlost', hide);
    reduced.addEventListener('change', hide);
    return () => {
      hide();
      renderer?.dispose();
      canvas.removeEventListener('webglcontextrestored', restore);
      canvas.removeEventListener('pointermove', point);
      canvas.removeEventListener('pointerleave', reset);
      canvas.removeEventListener('pointercancel', reset);
      canvas.removeEventListener('webglcontextlost', hide);
      reduced.removeEventListener('change', hide);
    };
  }, []);
  return (
    <div className="art" aria-hidden="true">
      <div className="glow" />
      <svg className="sparks" viewBox="0 0 600 600" fill="none">
        {Array.from({ length: 76 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 241.73) % 594}
            cy={(19 + i * i * 87.11) % 570}
            r={(i % 4) * 0.35 + 0.45}
            fill={i % 3 ? '#5487ff' : '#b7dcff'}
            opacity={0.15 + (i % 6) * 0.114}
          />
        ))}
        {[
          [63, 193],
          [455, 70],
          [555, 356],
          [158, 485],
          [331, 551],
        ].map(([x, y]) => (
          <path
            key={x}
            transform={`translate(${x} ${y})`}
            d="M0 -5 Q.5 -.5 4 0Q.5 .5 0 5Q-.5 .5 -4 0Q-.5 -.5 0 -5"
            fill="#79adff"
          />
        ))}
      </svg>
      <div className="stack">
        <img
          src="/stack.webp"
          width="1120"
          height="1120"
          alt=""
          fetchPriority="high"
          draggable="false"
        />
        <canvas ref={ref} />
      </div>
    </div>
  );
}
