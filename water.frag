precision mediump float;
varying vec2 vTexCoord;
uniform sampler2D uWaterTexture;
uniform float uTime;
uniform vec2 uTexel;
void main() {
    vec2 uv = vTexCoord;
    uv.x += sin(uv.y * 35.0 + uTime) * uTexel.x * 2.0;
    uv.y += cos(uv.x * 29.0 + uTime * 0.8) * uTexel.y * 1.5;
    gl_FragColor = texture2D(uWaterTexture, uv);
}
