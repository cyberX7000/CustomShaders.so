precision mediump float;
varying vec2 vTexCoord;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uStrength;
void main() {
    vec3 scene = texture2D(uScene, vTexCoord).rgb;
    vec3 bloom = texture2D(uBloom, vTexCoord).rgb;
    gl_FragColor = vec4(scene + bloom * uStrength, 1.0);
}
