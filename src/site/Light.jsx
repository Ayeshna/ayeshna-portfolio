import { useEffect, useRef } from 'react'

/* Slow moving green light behind the portrait, matched to its rim light.
   Drawn small and scaled up, so it stays cheap. Falls back to the CSS glow. */
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(17.,9.);a*=.48;}return v;}
void main(){
 vec2 u=gl_FragCoord.xy/r;vec2 p=u;p.x*=r.x/r.y;
 p+=m*.05;
 vec2 q=vec2(f(p*1.1+t*.05),f(p*1.1+vec2(5.2,1.3)-t*.04));
 float s=f(vec2(p.x*1.5+q.x*2.2,p.y*.55+q.y*1.6)+t*.03);
 float fold=pow(smoothstep(.34,.78,s),1.7);
 float edge=pow(1.-abs(s*2.-1.04),9.)*.55;
 vec2 c=(u-vec2(.5+m.x*.03,.52))*vec2(1.25*min(r.x/r.y,1.4)/1.4,1.15);
 float pool=exp(-dot(c,c)*4.6);
 vec3 bg=vec3(.031,.035,.047);
 vec3 deep=vec3(.02,.20,.12),mid=vec3(.06,.46,.22),hot=vec3(.353,1.,.082);
 float k=(fold*.85+.16)*pool;
 vec3 col=bg+deep*k*1.5+mid*fold*pool*.62+hot*edge*pool*pool*.42;
 col*=mix(.35,1.,smoothstep(0.,.35,u.y));
 col+=(h(gl_FragCoord.xy+fract(t))-.5)*.022;
 gl_FragColor=vec4(col,1.);
}`

export default function Light() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return
    const sh = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.bindAttribLocation(prog, 0, 'p')
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0)
    const U = (k) => gl.getUniformLocation(prog, k)
    const [ur, ut, um] = [U('r'), U('t'), U('m')]
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let seen = true
    const want = [0, 0]
    const at = [0, 0]
    const size = () => {
      const k = Math.min(0.6, 900 / c.clientWidth)
      c.width = Math.max(1, Math.round(c.clientWidth * k))
      c.height = Math.max(1, Math.round(c.clientHeight * k))
      gl.viewport(0, 0, c.width, c.height)
    }
    const draw = (ms) => {
      at[0] += (want[0] - at[0]) * 0.04
      at[1] += (want[1] - at[1]) * 0.04
      gl.uniform2f(ur, c.width, c.height)
      gl.uniform1f(ut, 12 + ms / 1000)
      gl.uniform2f(um, at[0], at[1])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      c.dataset.on = ''
    }
    const loop = (ms) => {
      draw(ms)
      raf = seen ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => {
      want[0] = (e.clientX / window.innerWidth) * 2 - 1
      want[1] = 1 - (e.clientY / window.innerHeight) * 2
    }
    const ro = new ResizeObserver(() => {
      size()
      if (still) draw(0)
    })
    ro.observe(c)
    size()
    let io
    if (still) draw(0)
    else {
      raf = requestAnimationFrame(loop)
      window.addEventListener('pointermove', move, { passive: true })
      io = new IntersectionObserver(([e]) => {
        seen = e.isIntersecting
        if (seen && !raf) raf = requestAnimationFrame(loop)
      })
      io.observe(c)
    }
    return () => {
      seen = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io?.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [])
  return <canvas ref={ref} className="stage__light" aria-hidden="true" />
}
