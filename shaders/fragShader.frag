uniform float time;
uniform vec2 resolution;

void main() {
    // normalizing pixel coordinates
    vec2 uv = gl_FragCoord.xy / resolution;

    //test colors based on changing time
    float r = 0.5 + 0.5 * sin(time);
    float g = 0.5 + 0.5 * sin(time + 2.0);
    float b = 0.5 + 0.5 * sin(time + 4.0);

    vec3 color = vec3(r, g, b);

    gl_FragColor = vec4(color, 1.0);
}