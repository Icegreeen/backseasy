export type DarkBgId =
  | "light-slit"
  | "eclipse"
  | "eclipse-top"
  | "orbital-ring"
  | "fluted-glass"
  | "liquid-silk"
  | "volumetric-rays"
  | "waves-3d"
  | "aurora-curtain"
  | "horizon-grid"
  | "caustics-pool"
  | "prism-beam"
  | "event-vortex"
  | "sonar-ripples"
  | "magnetic-field"
  | "starfield-warp"
  | "obsidian-caustics"
  | "gravitational-lens"
  | "ferrofluid-chrome"
  | "monochrome-prism"
  | "mirror-horizon"
  | "carbon-ribbon"
  | "cathedral-slit"
  | "lunar-crescent"
  | "hero-crown"
  | "anamorphic-flare"
  | "dark-water-drops"
  | "brushed-titanium"
  | "smoke-veil"
  | "optical-halo"
  | "pulsar-jet"
  | "silk-moire";

export interface ShaderParams {
  baseColor: string;
  accentColor: string;
  speed: number;
  intensity: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  mouseInfluence: boolean;
  grain: number;
}

export interface DarkShaderItem {
  id: DarkBgId;
  name: string;
  engine: "WebGL" | "Canvas 2D";
  desc: string;
  defaults: ShaderParams;
  fragment?: string;
}

export const VERTEX_SHADER = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const GLSL_HEADER = `
precision highp float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform vec3 uBaseColor;
uniform vec3 uAccentColor;
uniform float uSpeed;
uniform float uIntensity;
uniform float uScale;
uniform vec2 uOffset;
uniform float uMouseInfluence;
uniform float uGrain;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

vec3 applyGrain(vec3 col, vec2 fragCoord) {
  float g = (hash21(fragCoord + fract(uTime * 17.3)) - 0.5) * uGrain * 0.16;
  return max(col + g, 0.0);
}
`;

export const LIGHT_SLIT_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  float horizon = 0.34 + uOffset.y * 0.35 + m.y * 0.08;
  float dy = (uv.y - horizon) * uScale;

  // Razor-sharp horizontal light slit
  float slit = exp(-abs(dy) * 78.0) * 1.4;
  float halo = exp(-abs(dy) * 10.5) * 0.55;

  // Soft rising mist above horizon
  float above = smoothstep(-0.02, 0.04, dy);
  float mistNoise = fbm(vec2(uv.x * 3.4 * uScale + uOffset.x * 2.0 + m.x * 0.5, uv.y * 2.2 - t * 0.18));
  float mist = above * exp(-max(dy, 0.0) * 3.6) * (0.45 + 0.75 * mistNoise);

  // Subtle horizontal width taper
  float xFade = smoothstep(0.0, 0.22, uv.x) * smoothstep(1.0, 0.78, uv.x);
  float energy = (slit + halo * 0.85 + mist * 0.75) * (0.35 + 0.65 * xFade) * uIntensity;

  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.65, 1.35, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const ECLIPSE_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  vec2 center = vec2(uOffset.x * 0.6 + m.x * 0.14, -0.78 + uOffset.y * 0.45 + m.y * 0.1);
  vec2 p = (uv - center) / max(uScale, 0.25);
  float r = length(p);
  float angle = atan(p.y, p.x);

  float radius = 0.72;
  float dist = abs(r - radius);
  float coronaNoise = fbm(vec2(angle * 3.5 + t * 0.22, r * 4.0 - t * 0.15));

  float rim = exp(-dist * 52.0) * 1.35;
  float corona = smoothstep(radius - 0.02, radius + 0.03, r) * exp(-max(r - radius, 0.0) * 6.5) * (0.55 + 0.8 * coronaNoise);
  float darkCore = smoothstep(radius - 0.01, radius + 0.015, r);

  float glow = (rim + corona * 0.85) * uIntensity;
  vec3 col = uBaseColor * darkCore;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.6, 1.4, glow)) * glow;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const ECLIPSE_TOP_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  vec2 center = vec2(uOffset.x * 0.6 + m.x * 0.14, 0.78 + uOffset.y * 0.45 + m.y * 0.1);
  vec2 p = (uv - center) / max(uScale, 0.25);
  float r = length(p);
  float angle = atan(p.y, p.x);

  float radius = 0.72;
  float dist = abs(r - radius);
  float coronaNoise = fbm(vec2(angle * 3.5 - t * 0.22, r * 4.0 - t * 0.15));

  float rim = exp(-dist * 52.0) * 1.35;
  float corona = smoothstep(radius - 0.02, radius + 0.03, r) * exp(-max(r - radius, 0.0) * 6.5) * (0.55 + 0.8 * coronaNoise);
  float darkCore = smoothstep(radius - 0.01, radius + 0.015, r);

  float glow = (rim + corona * 0.85) * uIntensity;
  vec3 col = uBaseColor * darkCore;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.6, 1.4, glow)) * glow;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const ORBITAL_RING_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  vec2 p = (uv - uOffset * 0.45) / max(uScale, 0.25);

  // Subtle 3D tilt rotation reacting to mouse
  float tilt = -0.28 + m.x * 0.22;
  float c = cos(tilt), s = sin(tilt);
  p = mat2(c, -s, s, c) * p;

  // Perspective ellipse compression
  float squash = 2.65 + m.y * 0.45;
  vec2 ep = vec2(p.x, p.y * squash);
  float r = length(ep);
  float angle = atan(ep.y, ep.x);

  float ringRadius = 0.54;
  float d = abs(r - ringRadius);

  // Specular pulse racing along the orbital rim
  float pulse = pow(0.5 + 0.5 * cos(angle - t * 1.45), 6.0);
  float pulse2 = pow(0.5 + 0.5 * cos(angle + t * 0.7 + 2.4), 10.0) * 0.55;

  float coreRing = exp(-d * 68.0) * (0.55 + 1.35 * pulse + pulse2);
  float halo = exp(-d * 13.0) * (0.28 + 0.65 * pulse);

  // Depth fade on back half of tilted ring
  float depth = smoothstep(-0.35, 0.25, -p.y);
  float energy = (coreRing + halo) * (0.55 + 0.45 * depth) * uIntensity;

  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.65, 1.5, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const FLUTED_GLASS_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  // Vertical architectural glass flutes
  float ribs = 26.0 * uScale;
  float ribPhase = fract(uv.x * ribs + uOffset.x * 2.0);
  float ribNormal = sin((ribPhase - 0.5) * 3.14159);
  float refractedX = uv.x + ribNormal * 0.028;

  // Sweeping silver/accent light bands behind the glass
  float band1 = exp(-pow((refractedX - (0.32 + sin(t * 0.35) * 0.16 + m.x * 0.18)) * 5.2, 2.0));
  float band2 = exp(-pow((refractedX - (0.68 + cos(t * 0.28) * 0.18 + m.x * 0.12)) * 4.2, 2.0)) * 0.75;
  float vFade = smoothstep(0.0, 0.28, uv.y + uOffset.y * 0.25) * smoothstep(1.0, 0.12, uv.y);

  // Subtle specular edge on each flute
  float bevel = pow(max(0.0, 1.0 - abs(ribPhase - 0.5) * 2.0), 3.0) * 0.22;
  float light = (band1 + band2) * (0.45 + 0.55 * vFade) + bevel * (band1 + band2 + 0.15);
  float energy = light * uIntensity;

  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(0.94, 0.97, 1.0), smoothstep(0.55, 1.25, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const LIQUID_SILK_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.25;

  vec2 p = (uv - uOffset * 0.4) * (1.8 * uScale) + m * 0.45;

  // Domain-warped FBM for obsidian liquid silk
  vec2 q = vec2(
    fbm(p + vec2(0.0, t)),
    fbm(p + vec2(5.2, 1.3 - t * 0.8))
  );
  vec2 r = vec2(
    fbm(p + 3.2 * q + vec2(1.7, 9.2) + t * 0.6),
    fbm(p + 3.2 * q + vec2(8.3, 2.8) - t * 0.5)
  );
  float f = fbm(p + 2.8 * r);

  // Specular ridge highlights on silk folds
  float ridge = pow(smoothstep(0.35, 0.92, f), 2.4);
  float sheen = smoothstep(0.45, 0.82, length(q)) * 0.35;
  float energy = (ridge * 0.95 + sheen * 0.45) * uIntensity;

  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(0.95, 0.96, 1.0), smoothstep(0.5, 1.1, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const VOLUMETRIC_RAYS_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  vec2 origin = vec2(0.5 + uOffset.x * 0.45 + m.x * 0.22, 1.12 + uOffset.y * 0.25 + m.y * 0.1);
  vec2 delta = uv - origin;
  float angle = atan(delta.y, delta.x);
  float dist = length(delta);

  float rayA = sin(angle * (14.0 * uScale) + t * 0.45) * 0.5 + 0.5;
  float rayB = sin(angle * (23.0 * uScale) - t * 0.32 + 1.4) * 0.5 + 0.5;
  float rays = pow(rayA * 0.65 + rayB * 0.35, 4.0);

  float dust = 0.75 + 0.35 * fbm(vec2(angle * 4.0, dist * 3.0 - t * 0.2));
  float falloff = exp(-dist * 1.45) * smoothstep(0.0, 0.45, uv.y + 0.15);
  float energy = rays * dust * falloff * 1.55 * uIntensity;

  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.65, 1.4, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const AURORA_CURTAIN_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.35;

  float x = (uv.x - 0.5 - uOffset.x * 0.35) * uScale;
  float wave1 = sin(x * 4.2 + t + fbm(vec2(x * 2.5, t * 0.6)) * 2.4) * 0.18;
  float wave2 = cos(x * 6.0 - t * 0.8 + fbm(vec2(x * 3.1 + 4.0, -t * 0.5)) * 2.0) * 0.14;

  float y1 = uv.y - (0.56 + uOffset.y * 0.25 + m.y * 0.1 + wave1);
  float y2 = uv.y - (0.44 + uOffset.y * 0.25 + m.y * 0.08 + wave2);

  float streak1 = fbm(vec2(x * 8.5 + m.x * 0.8, uv.y * 1.6 - t * 0.5));
  float streak2 = fbm(vec2(x * 11.0 - m.x * 0.5, uv.y * 2.0 + t * 0.4));

  float curtain1 = exp(-abs(y1) * 7.5) * smoothstep(-0.18, 0.25, y1 + 0.14) * (0.45 + 0.85 * streak1);
  float curtain2 = exp(-abs(y2) * 9.0) * smoothstep(-0.15, 0.25, y2 + 0.12) * (0.35 + 0.8 * streak2);

  float energy = (curtain1 + curtain2 * 0.72) * uIntensity;
  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(0.95, 0.99, 1.0), smoothstep(0.55, 1.3, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const HORIZON_GRID_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  float horizon = 0.54 + uOffset.y * 0.25 + m.y * 0.08;
  float dy = horizon - uv.y;

  vec3 col = uBaseColor;

  if (dy > 0.002) {
    float z = 0.28 / dy;
    float gx = (uv.x - 0.5 - uOffset.x * 0.35 - m.x * 0.15) * z * 2.2 * uScale;
    float gz = z * 1.4 * uScale + t * 1.2;

    vec2 grid = abs(fract(vec2(gx, gz) - 0.5) - 0.5) / max(vec2(0.015, 0.02), vec2(0.014 * z * 0.18));
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);
    float fade = exp(-z * 0.14) * smoothstep(0.0, 0.08, dy);
    float pulse = 0.7 + 0.3 * sin(gz * 0.6 - t * 2.2);

    col += uAccentColor * line * fade * pulse * 0.95 * uIntensity;
  }

  // Horizon atmospheric glow
  float hGlow = exp(-abs(uv.y - horizon) * 28.0) * 0.95 * uIntensity;
  float hMist = exp(-abs(uv.y - horizon) * 6.5) * 0.32 * uIntensity;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.55, 1.2, hGlow)) * (hGlow + hMist);

  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const CAUSTICS_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.55;

  vec2 p = (uv - uOffset * 0.35) * (2.6 * uScale) + m * 0.6;
  vec2 i = p;
  float c = 0.0;
  float inten = 0.045;

  for (int n = 0; n < 4; n++) {
    float tn = t * (1.0 - (2.4 / float(n + 1)));
    i = p + vec2(cos(tn - i.x) + sin(tn + i.y), sin(tn - i.y) + cos(tn + i.x));
    c += 1.0 / max(length(vec2(p.x / (sin(i.x + tn) / inten), p.y / (cos(i.y + tn) / inten))), 0.001);
  }
  c /= 4.0;
  c = 1.17 - pow(c, 1.4);
  float caustic = pow(abs(c), 8.0);
  float vignette = exp(-dot(uv, uv) * 1.15);

  float energy = caustic * vignette * 0.95 * uIntensity;
  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.5, 1.2, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const PRISM_BEAM_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  vec2 p = (uv - uOffset * 0.4) / max(uScale, 0.25);
  float angle = -0.52 + sin(t * 0.25) * 0.06 + m.x * 0.16;
  float ca = cos(angle), sa = sin(angle);
  vec2 rp = mat2(ca, -sa, sa, ca) * p;

  float spread = smoothstep(-0.6, 0.85, rp.x) * 0.11;
  float rBand = exp(-abs(rp.y - spread * 1.1) * 26.0);
  float gBand = exp(-abs(rp.y) * 28.0);
  float bBand = exp(-abs(rp.y + spread * 1.1) * 26.0);

  float core = exp(-abs(rp.y) * 65.0) * smoothstep(0.35, -0.5, rp.x);
  float soft = exp(-abs(rp.y) * 6.5) * 0.35;

  vec3 prism = vec3(rBand * 1.05, gBand * 0.95, bBand * 1.15);
  vec3 tinted = mix(prism * (uAccentColor + 0.35), uAccentColor * (gBand + soft), 0.38);

  vec3 col = uBaseColor + (tinted + vec3(core * 0.95) + uAccentColor * soft) * uIntensity;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const EVENT_VORTEX_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  vec2 p = (uv - uOffset * 0.45 - m * 0.16) / max(uScale, 0.25);
  float r = length(p);
  float a = atan(p.y, p.x);

  // Swirling gravitational filaments
  float swirl = a + 2.4 / (r + 0.18) - t * 0.85;
  float arms = fbm(vec2(cos(swirl) * 2.2 + r * 3.0, sin(swirl) * 2.2 - t * 0.2));
  float ring = exp(-abs(r - 0.32) * 22.0) * 1.15;
  float disk = smoothstep(0.16, 0.26, r) * exp(-r * 2.6) * (0.45 + 1.1 * arms);
  float hole = smoothstep(0.16, 0.21, r);

  float energy = (ring + disk) * hole * uIntensity;
  vec3 col = uBaseColor * hole;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.65, 1.4, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const SONAR_RIPPLES_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed;

  vec2 c = uOffset * 0.45 + m * 0.22;
  float r = length(uv - c) / max(uScale, 0.25);

  float wave = sin(r * 26.0 - t * 2.6);
  float rings = pow(max(0.0, wave), 10.0) * exp(-r * 2.1);
  float pulse = exp(-abs(fract(r * 1.4 - t * 0.28) - 0.5) * 32.0) * exp(-r * 1.4);
  float centerDot = exp(-r * 18.0) * 0.7;

  float energy = (rings * 0.9 + pulse * 0.75 + centerDot) * uIntensity;
  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.6, 1.3, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const MAGNETIC_FIELD_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.6;

  vec2 p = (uv - uOffset * 0.4) / max(uScale, 0.25);
  vec2 p1 = vec2(-0.34, 0.0) + m * 0.18;
  vec2 p2 = vec2(0.34, 0.0) - m * 0.18;

  float a1 = atan(p.y - p1.y, p.x - p1.x);
  float a2 = atan(p.y - p2.y, p.x - p2.x);
  float flux = a1 - a2;

  float lines = pow(abs(sin(flux * 10.0 + t)), 14.0);
  float glow = exp(-length(p - p1) * 4.5) + exp(-length(p - p2) * 4.5);
  float vignette = exp(-dot(p, p) * 1.1);

  float energy = (lines * vignette * 1.05 + glow * 0.45) * uIntensity;
  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.6, 1.35, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const STARFIELD_WARP_SHADER = `${GLSL_HEADER}
float starLayer(vec2 uv, float scale, float t) {
  vec2 gv = fract(uv * scale) - 0.5;
  vec2 id = floor(uv * scale);
  float n = hash21(id);
  vec2 offs = vec2(n - 0.5, fract(n * 34.12) - 0.5) * 0.65;
  float d = length(gv - offs);
  float twinkle = 0.65 + 0.35 * sin(t * 2.5 + n * 62.8);
  return smoothstep(0.06, 0.005, d) * twinkle * step(0.58, n);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.22;

  vec2 p = (uv - uOffset * 0.35) / max(uScale, 0.25);
  float stars = 0.0;

  for (int i = 0; i < 4; i++) {
    float fi = float(i) + 1.0;
    float depth = fract(fi * 0.25 - t);
    float s = mix(14.0, 2.2, depth);
    float fade = smoothstep(0.0, 0.2, depth) * smoothstep(1.0, 0.65, depth);
    stars += starLayer(p * s + m * fi * 0.25 + fi * 13.7, 1.0, uTime * uSpeed) * fade;
  }

  float nebula = fbm(p * 2.2 + vec2(t * 0.4, -t * 0.3)) * exp(-dot(p, p) * 1.4) * 0.32;
  float energy = (stars * 1.35 + nebula) * uIntensity;

  vec3 col = uBaseColor;
  col += mix(uAccentColor, vec3(1.0), smoothstep(0.35, 1.1, stars)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const OBSIDIAN_CAUSTICS_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.24;

  vec2 p = (uv - uOffset * 0.4 - m * 0.14) * (2.4 * uScale);
  vec2 w1 = vec2(fbm(p + vec2(t, -t * 0.7)), fbm(p + vec2(-t * 0.6, t * 0.8) + 3.1));
  float n1 = fbm(p * 1.45 + w1 * 2.1);
  float n2 = fbm(p * 2.1 - w1 * 1.7 + vec2(t * 0.5, 1.8));

  // Razor-sharp liquid light filaments on pure obsidian
  float ridge1 = exp(-abs(n1 - 0.52) * 34.0);
  float ridge2 = exp(-abs(n2 - 0.50) * 26.0) * 0.65;
  float poolFocus = exp(-dot(uv - uOffset * 0.3 - m * 0.18, uv - uOffset * 0.3 - m * 0.18) * 2.6);
  float energy = (ridge1 + ridge2) * poolFocus * 1.35 * uIntensity;

  vec3 silver = vec3(0.85, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.35, 1.15, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const GRAVITATIONAL_LENS_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.22;

  vec2 center = uOffset * 0.4 + m * 0.18;
  vec2 p = (uv - center) / max(uScale, 0.25);
  float r = length(p);

  // Spherical dark glass / Einstein ring refraction
  float lensR = 0.34;
  float refractAmt = (lensR * lensR) / max(r * r + 0.015, 0.02);
  vec2 bent = p * (1.0 - refractAmt * 0.42);

  // Thin luminous background plane bent around the dark sphere
  float planeY = bent.y + sin(bent.x * 2.2 + t) * 0.05;
  float bentLight = exp(-abs(planeY) * 26.0) * smoothstep(0.18, 0.36, r);
  float einsteinRim = exp(-abs(r - lensR) * 62.0) * (0.75 + 0.35 * cos(atan(p.y, p.x) * 2.0 - t * 1.4));
  float innerGlass = smoothstep(lensR, lensR - 0.02, r) * exp(-abs(r - lensR * 0.88) * 28.0) * 0.28;
  float vignette = exp(-dot(uv, uv) * 1.25);

  float energy = (bentLight * 0.85 + einsteinRim * 1.2 + innerGlass) * vignette * uIntensity;
  vec3 silver = vec3(0.85, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.5, 1.25, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const FERROFLUID_SHADER = `${GLSL_HEADER}
float ferroHeight(vec2 p, float t) {
  vec2 q = vec2(fbm(p + vec2(t * 0.4, -t * 0.3)), fbm(p + vec2(4.2 - t * 0.3, t * 0.4)));
  float f = fbm(p * 1.4 + q * 2.2);
  return pow(smoothstep(0.28, 0.88, f), 1.9);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.22;

  vec2 p = (uv - uOffset * 0.35) * (2.2 * uScale);
  float eps = 0.014;
  float h = ferroHeight(p, t);
  float hx = ferroHeight(p + vec2(eps, 0.0), t);
  float hy = ferroHeight(p + vec2(0.0, eps), t);

  vec3 normal = normalize(vec3((h - hx) * 7.5, (h - hy) * 7.5, 1.0));
  vec3 lightDir = normalize(vec3(-0.45 + m.x * 0.9, 0.55 + m.y * 0.8, 0.65));
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));

  float spec = pow(max(dot(normal, halfVec), 0.0), 42.0);
  float rim = pow(1.0 - max(normal.z, 0.0), 3.2) * h;
  float vignette = exp(-dot(uv, uv) * 1.6);

  float energy = (spec * 1.35 + rim * 0.55) * vignette * uIntensity;
  vec3 silver = vec3(0.85, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.35, 1.1, spec)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const MONOCHROME_PRISM_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.2;

  vec2 p = (uv - uOffset * 0.35) / max(uScale, 0.25);
  float baseAngle = -0.44 + sin(t) * 0.04 + m.x * 0.14;

  // 3 subtle architectural refraction planes (monochrome + single cool accent)
  float c1 = cos(baseAngle), s1 = sin(baseAngle);
  vec2 p1 = mat2(c1, -s1, s1, c1) * p;

  float c2 = cos(baseAngle + 0.09), s2 = sin(baseAngle + 0.09);
  vec2 p2 = mat2(c2, -s2, s2, c2) * (p - vec2(0.06, -0.02));

  float c3 = cos(baseAngle - 0.08), s3 = sin(baseAngle - 0.08);
  vec2 p3 = mat2(c3, -s3, s3, c3) * (p + vec2(0.05, 0.02));

  float beam1 = exp(-abs(p1.y) * 58.0) * 1.15;
  float beam2 = exp(-abs(p2.y) * 28.0) * smoothstep(-0.2, 0.55, p2.x) * 0.55;
  float beam3 = exp(-abs(p3.y) * 18.0) * smoothstep(-0.15, 0.65, p3.x) * 0.35;
  float veil = exp(-abs(p1.y) * 8.0) * 0.22;
  float vignette = exp(-dot(uv, uv) * 1.15);

  vec3 silver = vec3(0.86, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += (silver * (beam1 + veil) + mix(uAccentColor, silver, 0.45) * (beam2 + beam3)) * vignette * uIntensity;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const MIRROR_HORIZON_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.28;

  float horizon = 0.50 + uOffset.y * 0.25 + m.y * 0.06;
  float dy = uv.y - horizon;
  float xCenter = 0.5 + uOffset.x * 0.35 + m.x * 0.14;
  float dx = (uv.x - xCenter) * (uResolution.x / max(uResolution.y, 1.0)) * uScale;

  // Razor-sharp distant horizon line
  float line = exp(-abs(dy) * 95.0) * exp(-dx * dx * 2.8) * 1.35;
  float skyGlow = smoothstep(-0.01, 0.03, dy) * exp(-max(dy, 0.0) * 12.0) * exp(-dx * dx * 2.2) * 0.45;

  // Shimmering dark liquid water reflection below horizon
  float below = smoothstep(0.01, -0.02, dy);
  float waterDepth = max(-dy, 0.001);
  float ripple = sin(dx * 16.0 + fbm(vec2(dx * 3.5, waterDepth * 18.0 - t * 1.4)) * 5.2) * 0.5 + 0.5;
  float shimmer = below * exp(-waterDepth * 6.5) * exp(-dx * dx * (3.5 - waterDepth * 2.2)) * (0.3 + 0.9 * pow(ripple, 3.0));

  float energy = (line + skyGlow + shimmer * 0.85) * uIntensity;
  vec3 silver = vec3(0.86, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.45, 1.2, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const CARBON_RIBBON_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.25;

  vec2 p = (uv - uOffset * 0.35) / max(uScale, 0.25);
  float curve = sin(p.x * 2.1 + t) * 0.18 + cos(p.x * 1.2 - t * 0.7) * 0.1 + m.y * 0.12;
  float d = p.y - curve;

  // Sculptural ribbon width & grazing rim light
  float width = 0.13 + 0.05 * sin(p.x * 2.8 - t * 0.9);
  float topEdge = exp(-abs(d - width) * 62.0) * 1.25;
  float botEdge = exp(-abs(d + width) * 44.0) * 0.45;
  float sheen = exp(-pow(d / max(width, 0.05), 2.0) * 2.2) * (0.25 + 0.75 * pow(0.5 + 0.5 * sin(p.x * 2.2 - t * 1.3 + m.x * 2.5), 4.0));
  float xFade = exp(-p.x * p.x * 0.85);

  float energy = (topEdge + botEdge + sheen * 0.45) * xFade * uIntensity;
  vec3 silver = vec3(0.85, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.45, 1.2, topEdge)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const CATHEDRAL_SLIT_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.22;

  float axisX = 0.5 + uOffset.x * 0.35 + m.x * 0.14;
  float dx = (uv.x - axisX) * (uResolution.x / max(uResolution.y, 1.0)) * uScale;

  // Crisp vertical monolith slit with asymmetric volumetric spill
  float slit = exp(-abs(dx) * 85.0) * 1.35;
  float rightSpill = smoothstep(-0.01, 0.02, dx) * exp(-max(dx, 0.0) * 5.2);
  float mist = 0.55 + 0.55 * fbm(vec2(dx * 3.5 - t * 0.35, uv.y * 2.4 + uOffset.y * 1.5 - t * 0.15));
  float yFade = smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.72, uv.y);

  float energy = (slit + rightSpill * mist * 0.65) * (0.25 + 0.75 * yFade) * uIntensity;
  vec3 silver = vec3(0.86, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.55, 1.25, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const LUNAR_CRESCENT_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.2;

  vec2 p = (uv - uOffset * 0.4) / max(uScale, 0.25);
  float r = length(p);
  float radius = 0.42;

  // Offset shadow sphere creating a razor-sharp illuminated crescent rim
  vec2 shadowOffset = vec2(-0.075 + sin(t) * 0.018 + m.x * 0.06, 0.045 + cos(t * 0.8) * 0.015 + m.y * 0.06);
  float shadowR = length(p - shadowOffset);

  float moonMask = smoothstep(radius + 0.008, radius - 0.006, r);
  float crescent = moonMask * smoothstep(radius - 0.04, radius + 0.015, shadowR);
  float rimGlow = exp(-abs(r - radius) * 44.0) * smoothstep(radius - 0.06, radius + 0.04, shadowR) * 1.15;
  float corona = smoothstep(radius - 0.02, radius + 0.04, r) * exp(-max(r - radius, 0.0) * 9.5) * smoothstep(radius - 0.05, radius + 0.12, shadowR) * 0.55;

  float energy = (crescent * 0.85 + rimGlow + corona) * uIntensity;
  vec3 silver = vec3(0.86, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.45, 1.2, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const HERO_CROWN_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.2;

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 origin = vec2(0.5 + uOffset.x * 0.35 + m.x * 0.14, 1.06 + uOffset.y * 0.18 + m.y * 0.05);
  vec2 d = vec2((uv.x - origin.x) * aspect, uv.y - origin.y) / max(uScale, 0.25);

  // Sculpted overhead stage dome keeping center-bottom dark for hero H1 readability
  float cone = exp(-abs(d.x) * (3.2 + max(-d.y, 0.0) * 1.4)) * exp(-max(-d.y, 0.0) * 3.8);
  float topCrest = exp(-abs(uv.y - 0.985) * 75.0) * exp(-d.x * d.x * 2.6) * 1.1;
  float drift = 0.72 + 0.28 * fbm(vec2(d.x * 2.6 + t * 0.5, d.y * 2.2 - t * 0.3));
  float rays = pow(0.5 + 0.5 * sin(atan(d.y, d.x) * 10.0 + t * 0.6), 4.0) * 0.35 + 0.65;

  float energy = (cone * drift * rays * 1.05 + topCrest) * uIntensity;
  vec3 silver = vec3(0.85, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.45, 1.15, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const ANAMORPHIC_FLARE_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.25;

  vec2 center = vec2(uOffset.x * 0.45 + m.x * 0.22, 0.22 + uOffset.y * 0.35 + m.y * 0.1);
  vec2 p = (uv - center) / max(uScale, 0.25);

  // Cinema-grade horizontal anamorphic streak
  float breathe = 0.9 + 0.1 * sin(t * 1.4);
  float streak = exp(-abs(p.y) * 72.0) * exp(-abs(p.x) * 1.55) * 1.3 * breathe;
  float wideGlow = exp(-abs(p.y) * 14.0) * exp(-abs(p.x) * 2.2) * 0.42;
  float core = exp(-length(p) * 14.0) * 1.25;
  float ghost1 = exp(-length(p - vec2(0.32, 0.0)) * 18.0) * 0.38;
  float ghost2 = exp(-length(p + vec2(0.28, 0.0)) * 22.0) * 0.28;

  float energy = (streak + wideGlow + core + ghost1 + ghost2) * uIntensity;
  vec3 silver = vec3(0.86, 0.93, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.5, 1.35, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const DARK_WATER_DROPS_SHADER = `${GLSL_HEADER}
float dropRipple(vec2 p, vec2 c, float phase) {
  float age = fract(phase);
  float r = length(p - c);
  float front = age * 0.72;
  float ring = exp(-abs(r - front) * 44.0) * sin((r - front) * 55.0) * 0.5 + exp(-abs(r - front) * 32.0);
  float fade = smoothstep(0.0, 0.08, age) * pow(1.0 - age, 2.2);
  return max(ring, 0.0) * fade;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.18;

  // Perspective surface positioned in the lower half so hero typography above stays clean
  vec2 p = (uv - vec2(uOffset.x * 0.35 + m.x * 0.14, -0.24 + uOffset.y * 0.25 + m.y * 0.08)) / max(uScale, 0.25);
  vec2 sp = vec2(p.x, p.y * 2.4);

  float r1 = dropRipple(sp, vec2(-0.28, 0.02), t);
  float r2 = dropRipple(sp, vec2(0.26, -0.06), t + 0.37);
  float r3 = dropRipple(sp, vec2(0.02, 0.12), t + 0.71);

  float surfaceMask = exp(-dot(p * vec2(1.0, 1.5), p * vec2(1.0, 1.5)) * 1.4);
  float energy = (r1 + r2 + r3) * surfaceMask * 0.95 * uIntensity;

  vec3 silver = vec3(0.85, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.4, 1.1, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const BRUSHED_TITANIUM_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.16;

  vec2 p = (uv - uOffset * 0.35 - m * 0.15) / max(uScale, 0.25);
  float angle = atan(p.y, p.x);
  float r = length(p);

  // Anisotropic brushed metal sheen sweeping glacially over pure black
  float lobe = pow(0.5 + 0.5 * cos(angle * 2.0 - t * 1.1 - m.x * 1.8), 5.0);
  float microBrush = 0.88 + 0.12 * noise(vec2(r * 140.0, angle * 12.0));
  float radialFocus = smoothstep(0.05, 0.38, r) * exp(-r * 1.85);
  float rimArc = exp(-abs(r - 0.52) * 28.0) * lobe * 0.65;

  float energy = (lobe * radialFocus * microBrush * 0.85 + rimArc) * uIntensity;
  vec3 silver = vec3(0.84, 0.90, 0.98);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, 0.58) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const SMOKE_VEIL_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.18;

  vec2 p = (uv - uOffset * 0.35 - m * 0.14) / max(uScale, 0.25);
  float warp = fbm(vec2(p.x * 1.9 + t * 0.6, p.y * 1.4 - t * 0.35));
  float drift = p.y - (warp - 0.5) * 0.72 + sin(p.x * 1.5 - t) * 0.08;

  // Single ultra-fine backlit laminar smoke veil on pure #000000
  float veilCore = exp(-abs(drift) * 18.0) * 0.95;
  float veilRim = exp(-abs(drift - 0.03) * 48.0) * 0.85;
  float detail = 0.5 + 0.65 * fbm(vec2(p.x * 4.2 - t, p.y * 3.2 + warp * 2.0));
  float vignette = exp(-dot(p, p) * 1.35);

  float energy = (veilCore * detail + veilRim * 0.75) * vignette * uIntensity;
  vec3 silver = vec3(0.86, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.4, 1.2, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const OPTICAL_HALO_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.2;

  vec2 c = uOffset * 0.4 + m * 0.16;
  vec2 p = (uv - c) / max(uScale, 0.25);
  float r = length(p);
  float a = atan(p.y, p.x);

  // Double internal optical lens reflection ring
  float angleGlow = 0.55 + 0.45 * cos(a - t * 0.9 - m.x * 1.4);
  float outerRing = exp(-abs(r - 0.46) * 54.0) * (0.65 + 0.75 * angleGlow);
  float innerRing = exp(-abs(r - 0.34) * 40.0) * (0.35 + 0.55 * cos(a + t * 0.7 + 1.8));
  float causticArc = exp(-abs(r - 0.46) * 12.0) * pow(max(0.0, cos(a - t * 0.9)), 6.0) * 0.55;

  float energy = (outerRing + max(innerRing, 0.0) * 0.6 + causticArc) * uIntensity;
  vec3 silver = vec3(0.86, 0.93, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.5, 1.25, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const PULSAR_JET_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.28;

  vec2 center = uOffset * 0.4 + m * 0.16;
  vec2 p = (uv - center) / max(uScale, 0.25);
  float r = length(p);

  // Slow relativistic rotation of twin bipolar pulsar jets
  float ang = -0.62 + sin(t * 0.65) * 0.22 + m.x * 0.25;
  float ca = cos(ang), sa = sin(ang);
  vec2 rp = mat2(ca, -sa, sa, ca) * p;

  // Twin razor-sharp bipolar jets flaring slightly outward
  float jetWidth = 0.012 + abs(rp.x) * 0.085;
  float jetCore = exp(-abs(rp.y) / jetWidth) * exp(-abs(rp.x) * 1.45) * 1.2;
  float jetHalo = exp(-abs(rp.y) / (jetWidth * 3.8)) * exp(-abs(rp.x) * 1.9) * 0.42;

  // Tiny equatorial magnetic ring perpendicular to the jets
  vec2 ep = vec2(rp.x * 3.2, rp.y);
  float eqRing = exp(-abs(length(ep) - 0.24) * 52.0) * 0.72;
  float core = exp(-r * 24.0) * 1.45;
  float pulse = 0.88 + 0.12 * sin(t * 2.4 - r * 8.0);

  float energy = (jetCore * pulse + jetHalo + eqRing + core) * uIntensity;
  vec3 silver = vec3(0.86, 0.93, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.5, 1.35, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const SILK_MOIRE_SHADER = `${GLSL_HEADER}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 m = (uMouse - 0.5) * uMouseInfluence;
  float t = uTime * uSpeed * 0.22;

  vec2 p = (uv - uOffset * 0.35) / max(uScale, 0.25);

  // Two ultra-fine curved optical lattices creating luxury watch-dial moire
  float r1 = length(p - vec2(-0.18 + sin(t) * 0.08 + m.x * 0.14, 0.06 + m.y * 0.1));
  float r2 = length(p - vec2(0.18 - cos(t * 0.85) * 0.08 - m.x * 0.14, -0.06 - m.y * 0.1));

  float wave1 = sin(r1 * 56.0 - t * 1.6);
  float wave2 = sin(r2 * 54.0 + t * 1.2);

  // Interference crest where the two silk lattices constructively align
  float interference = pow(max(0.0, wave1 * wave2), 5.0);
  float softEnvelope = exp(-dot(p, p) * 1.65);
  float rimSheen = exp(-abs(r1 - r2) * 14.0) * softEnvelope * 0.35;

  float energy = (interference * softEnvelope * 1.25 + rimSheen) * uIntensity;
  vec3 silver = vec3(0.86, 0.92, 1.0);
  vec3 col = uBaseColor;
  col += mix(uAccentColor, silver, smoothstep(0.45, 1.15, energy)) * energy;
  col = applyGrain(col, gl_FragCoord.xy);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const DARK_SHADER_ITEMS: DarkShaderItem[] = [
  {
    id: "light-slit",
    name: "Light Slit",
    engine: "WebGL",
    desc: "Minimalist razor-sharp horizon line with soft rising luminous mist.",
    fragment: LIGHT_SLIT_SHADER,
    defaults: { baseColor: "#040406", accentColor: "#e2e8f0", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.25 },
  },
  {
    id: "eclipse",
    name: "Eclipse",
    engine: "WebGL",
    desc: "Lower horizon eclipse arc with a fluid solar corona.",
    fragment: ECLIPSE_SHADER,
    defaults: { baseColor: "#030305", accentColor: "#ff9d2e", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.25 },
  },
  {
    id: "eclipse-top",
    name: "Eclipse Top",
    engine: "WebGL",
    desc: "Inverted top-edge eclipse horizon with descending corona.",
    fragment: ECLIPSE_TOP_SHADER,
    defaults: { baseColor: "#030305", accentColor: "#94a3b8", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.25 },
  },
  {
    id: "orbital-ring",
    name: "Orbital Ring",
    engine: "WebGL",
    desc: "Tilted 3D ring floating in pure black with a racing specular pulse.",
    fragment: ORBITAL_RING_SHADER,
    defaults: { baseColor: "#020203", accentColor: "#e2e8f0", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "fluted-glass",
    name: "Fluted Glass",
    engine: "WebGL",
    desc: "Vertical architectural glass flutes refracting sweeping silver-blue light.",
    fragment: FLUTED_GLASS_SHADER,
    defaults: { baseColor: "#04060a", accentColor: "#7dd3fc", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "liquid-silk",
    name: "Liquid Silk",
    engine: "WebGL",
    desc: "Obsidian fluid silk texture with domain-warped FBM and metallic sheen.",
    fragment: LIQUID_SILK_SHADER,
    defaults: { baseColor: "#040406", accentColor: "#cbd5e1", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "volumetric-rays",
    name: "Volumetric Rays",
    engine: "WebGL",
    desc: "High-contrast volumetric light beams cutting through pure black.",
    fragment: VOLUMETRIC_RAYS_SHADER,
    defaults: { baseColor: "#020203", accentColor: "#f8fafc", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.25 },
  },
  {
    id: "waves-3d",
    name: "3D Waves",
    engine: "Canvas 2D",
    desc: "Ultra-dark 3D perspective topographic mesh with smooth mouse tilt.",
    defaults: { baseColor: "#030305", accentColor: "#e2e8f0", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.15 },
  },
  {
    id: "aurora-curtain",
    name: "Aurora Curtain",
    engine: "WebGL",
    desc: "Silky vertical northern-lights ribbons drifting effortlessly over obsidian.",
    fragment: AURORA_CURTAIN_SHADER,
    defaults: { baseColor: "#030508", accentColor: "#22d6c6", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "horizon-grid",
    name: "Horizon Grid",
    engine: "WebGL",
    desc: "Infinite dark architectural perspective grid fading into a glowing horizon.",
    fragment: HORIZON_GRID_SHADER,
    defaults: { baseColor: "#030305", accentColor: "#ff9d2e", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "caustics-pool",
    name: "Caustics Pool",
    engine: "WebGL",
    desc: "Hypnotic liquid-light caustic filaments shimmering in deep dark water.",
    fragment: CAUSTICS_SHADER,
    defaults: { baseColor: "#020508", accentColor: "#7dd3fc", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "prism-beam",
    name: "Prism Beam",
    engine: "WebGL",
    desc: "Optical diagonal light beam splitting into clean chromatic dispersion.",
    fragment: PRISM_BEAM_SHADER,
    defaults: { baseColor: "#020204", accentColor: "#e2e8f0", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "event-vortex",
    name: "Event Vortex",
    engine: "WebGL",
    desc: "Procedural swirling accretion disk pulling starlight into a dark center.",
    fragment: EVENT_VORTEX_SHADER,
    defaults: { baseColor: "#020203", accentColor: "#ff9d2e", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "sonar-ripples",
    name: "Sonar Ripples",
    engine: "WebGL",
    desc: "Concentric minimalist acoustic rings pulsing outward from the cursor.",
    fragment: SONAR_RIPPLES_SHADER,
    defaults: { baseColor: "#030406", accentColor: "#94a3b8", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "magnetic-field",
    name: "Magnetic Field",
    engine: "WebGL",
    desc: "Flowing dipole magnetic field lines bending smoothly toward your cursor.",
    fragment: MAGNETIC_FIELD_SHADER,
    defaults: { baseColor: "#030306", accentColor: "#a78bfa", speed: 1.0, intensity: 1.0, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "starfield-warp",
    name: "Starfield Warp",
    engine: "WebGL",
    desc: "Multi-layer parallax cosmic dust and starlight gliding through deep space.",
    fragment: STARFIELD_WARP_SHADER,
    defaults: { baseColor: "#020305", accentColor: "#e2e8f0", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.18 },
  },
  {
    id: "obsidian-caustics",
    name: "Obsidian Caustics",
    engine: "WebGL",
    desc: "Liquid underwater caustic light filaments emerging strictly from pure black.",
    fragment: OBSIDIAN_CAUSTICS_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#0db7ff", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "gravitational-lens",
    name: "Gravitational Lens",
    engine: "WebGL",
    desc: "Dark spherical glass lens bending a thin horizon light arc into an Einstein ring.",
    fragment: GRAVITATIONAL_LENS_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#d8e8ff", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "ferrofluid-chrome",
    name: "Ferrofluid Chrome",
    engine: "WebGL",
    desc: "Slow-motion dark metallic ferrofluid catching sculpted studio key light.",
    fragment: FERROFLUID_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#cbd5e1", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "monochrome-prism",
    name: "Monochrome Prism",
    engine: "WebGL",
    desc: "Thin optical beam refracting cleanly across 3 architectural glass planes.",
    fragment: MONOCHROME_PRISM_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#0db7ff", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "mirror-horizon",
    name: "Mirror Horizon",
    engine: "WebGL",
    desc: "Razor-thin distant light line shimmering over dark liquid water.",
    fragment: MIRROR_HORIZON_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#ff9d2e", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "carbon-ribbon",
    name: "Carbon Ribbon",
    engine: "WebGL",
    desc: "Sculpted dark silk-carbon ribbon lit by a grazing silver studio rim.",
    fragment: CARBON_RIBBON_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#e2e8f0", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "cathedral-slit",
    name: "Cathedral Slit",
    engine: "WebGL",
    desc: "Vertical architectural light shaft slicing through a pitch-black monolith.",
    fragment: CATHEDRAL_SLIT_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#d8e8ff", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "lunar-crescent",
    name: "Lunar Crescent",
    engine: "WebGL",
    desc: "Minimalist illuminated crescent rim emerging from pure black void.",
    fragment: LUNAR_CRESCENT_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#0db7ff", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "hero-crown",
    name: "Hero Crown",
    engine: "WebGL",
    desc: "Overhead keynote stage spotlight leaving a dark center for crisp hero H1 typography.",
    fragment: HERO_CROWN_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#d8e8ff", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "anamorphic-flare",
    name: "Anamorphic Flare",
    engine: "WebGL",
    desc: "Cinema-grade horizontal lens flare stretching thinly across pure black for hero headers.",
    fragment: ANAMORPHIC_FLARE_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#0db7ff", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "dark-water-drops",
    name: "Dark Water Drops",
    engine: "WebGL",
    desc: "Slow-motion specular ripples in the lower third, keeping upper hero copy razor-legible.",
    fragment: DARK_WATER_DROPS_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#cbd5e1", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "brushed-titanium",
    name: "Brushed Titanium",
    engine: "WebGL",
    desc: "Apple Pro-style anisotropic brushed titanium sheen sweeping glacially across #000000.",
    fragment: BRUSHED_TITANIUM_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#ff9d2e", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "smoke-veil",
    name: "Smoke Veil",
    engine: "WebGL",
    desc: "Single backlit laminar smoke veil drifting slowly across pure obsidian #000000.",
    fragment: SMOKE_VEIL_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#d8e8ff", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.22 },
  },
  {
    id: "optical-halo",
    name: "Optical Halo",
    engine: "WebGL",
    desc: "Camera-lens optical caustic ring with double glass internal reflection in pure black.",
    fragment: OPTICAL_HALO_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#0db7ff", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "pulsar-jet",
    name: "Pulsar Jet",
    engine: "WebGL",
    desc: "Relativistic twin bipolar light jets & equatorial ring spinning in pure #000000.",
    fragment: PULSAR_JET_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#0db7ff", speed: 1.0, intensity: 1.05, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
  {
    id: "silk-moire",
    name: "Silk Moiré",
    engine: "WebGL",
    desc: "Optical silk interference waves shifting subtly like a luxury watch dial in #000000.",
    fragment: SILK_MOIRE_SHADER,
    defaults: { baseColor: "#000000", accentColor: "#e2e8f0", speed: 1.0, intensity: 1.1, scale: 1.0, offsetX: 0, offsetY: 0, mouseInfluence: true, grain: 0.2 },
  },
];

export function hexToRgbNormalized(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [1, 1, 1];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}
