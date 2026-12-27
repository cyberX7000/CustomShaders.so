precision mediump float;
varying vec2 vTexCoord;
uniform sampler2D uTexture;
uniform vec2 uTexel;
uniform float uStrength;
void main() {
    vec3 c = texture2D(uTexture, vTexCoord).rgb;
    vec3 n = texture2D(uTexture, vTexCoord + vec2(0.0, -uTexel.y)).rgb;
    vec3 s = texture2D(uTexture, vTexCoord + vec2(0.0,  uTexel.y)).rgb;
    vec3 e = texture2D(uTexture, vTexCoord + vec2(uTexel.x, 0.0)).rgb;
    vec3 w = texture2D(uTexture, vTexCoord + vec2(-uTexel.x, 0.0)).rgb;
    vec3 result = c * (1.0 + 4.0*uStrength) - (n+s+e+w)*uStrength;
    gl_FragColor = vec4(clamp(result, 0.0, 1.0), 1.0);
}
