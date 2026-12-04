import { useEffect, useRef } from "react";

export default function WebGLField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) return undefined;

    let running = !document.hidden;
    let raf = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(`Shader compilation failed: ${message}`);
      }
      return shader;
    };

    try {
      const vertex = compileShader(gl.VERTEX_SHADER, `attribute vec3 a_pos; attribute float a_size; attribute vec3 a_col; uniform mat4 u_mvp; uniform float u_time; varying vec3 v_col; varying float v_alpha; void main(){vec3 pos=a_pos; pos.z+=sin(u_time*.5+a_pos.x*2.0)*.2; gl_Position=u_mvp*vec4(pos,1.0); gl_PointSize=a_size*(2.0/gl_Position.w); v_col=a_col; v_alpha=.4+.4*sin(u_time*.8+a_pos.y*3.0);}`);
      const fragment = compileShader(gl.FRAGMENT_SHADER, `precision mediump float; varying vec3 v_col; varying float v_alpha; void main(){vec2 c=gl_PointCoord-.5; float d=length(c); if(d>.5) discard; gl_FragColor=vec4(v_col,smoothstep(.5,.1,d)*v_alpha);}`);
      const program = gl.createProgram();
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`Program linking failed: ${gl.getProgramInfoLog(program)}`);
      gl.useProgram(program);

      const particleCount = window.innerWidth < 768 ? 96 : window.innerWidth < 1024 ? 260 : 500;
      const positions = new Float32Array(particleCount * 3);
      const sizes = new Float32Array(particleCount);
      const colors = new Float32Array(particleCount * 3);
      const palette = [[.92,.92,.92],[.72,.72,.72],[1,1,1],[.45,.45,.45]];
      for (let i = 0; i < particleCount; i += 1) {
        positions[i * 3] = (Math.random() - .5) * 4;
        positions[i * 3 + 1] = (Math.random() - .5) * 4;
        positions[i * 3 + 2] = (Math.random() - .5) * 4;
        sizes[i] = Math.random() * 6 + 2;
        const color = palette[Math.floor(Math.random() * palette.length)];
        colors.set(color, i * 3);
      }

      const buffers = [];
      const createBuffer = (data, attribute, components) => {
        const buffer = gl.createBuffer();
        buffers.push(buffer);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        const location = gl.getAttribLocation(program, attribute);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, components, gl.FLOAT, false, 0, 0);
      };
      createBuffer(positions, "a_pos", 3);
      createBuffer(sizes, "a_size", 1);
      createBuffer(colors, "a_col", 3);

      const mvpLocation = gl.getUniformLocation(program, "u_mvp");
      const timeLocation = gl.getUniformLocation(program, "u_time");
      let time = 0;

      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.floor(window.innerWidth * ratio);
        height = Math.floor(window.innerHeight * ratio);
        canvas.width = width;
        canvas.height = height;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        gl.viewport(0, 0, width, height);
      };
      const handleMouse = (event) => { mouseX = event.clientX / window.innerWidth; mouseY = event.clientY / window.innerHeight; };
      const handleVisibility = () => {
        if (document.hidden) { running = false; cancelAnimationFrame(raf); }
        else { if (!running) { running = true; raf = requestAnimationFrame(draw); } }
      };

      const perspective = (fov, aspect, near, far) => {
        const f = 1 / Math.tan(fov / 2), range = far - near;
        return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,-(far+near)/range,-1, 0,0,-2*far*near/range,0]);
      };
      const multiply = (a, b) => {
        const result = new Float32Array(16);
        for (let col = 0; col < 4; col += 1) for (let row = 0; row < 4; row += 1) for (let k = 0; k < 4; k += 1) result[col * 4 + row] += a[k * 4 + row] * b[col * 4 + k];
        return result;
      };
      const rotationY = (angle) => { const c=Math.cos(angle), s=Math.sin(angle); return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]); };
      const rotationX = (angle) => { const c=Math.cos(angle), s=Math.sin(angle); return new Float32Array([1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]); };

      function draw() {
        if (!running) return;
        time += 0.008;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        const rx = (mouseY - .5) * .6;
        const ry = (mouseX - .5) * .6 + time * .1;
        const view = multiply(rotationX(rx), rotationY(ry));
        const projection = perspective(.9, width / height, .1, 100);
        const model = new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,-3.5,1]);
        gl.uniformMatrix4fv(mvpLocation, false, multiply(projection, multiply(view, model)));
        gl.uniform1f(timeLocation, time);
        gl.drawArrays(gl.POINTS, 0, particleCount);
        if (running) raf = requestAnimationFrame(draw);
      }

      resize();
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("mousemove", handleMouse, { passive: true });
      document.addEventListener("visibilitychange", handleVisibility);
      raf = requestAnimationFrame(draw);

      return () => {
        running = false;
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", handleMouse);
        document.removeEventListener("visibilitychange", handleVisibility);
        buffers.forEach((buffer) => gl.deleteBuffer(buffer));
        gl.deleteProgram(program);
      };
    } catch (error) {
      console.warn(error.message);
      return undefined;
    }
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", width:"100vw", height:"100vh", opacity:.32 }} />;
}
