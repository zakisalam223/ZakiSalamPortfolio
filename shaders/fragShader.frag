uniform float time; 
uniform vec2 resolution;

uniform vec3 color1;
uniform vec3 color2;

void main() {
    // normalizing pixel coordinates
    vec2 uv = gl_FragCoord.xy / resolution;
    uv.x *= resolution.x / resolution.y;

    // warping uv coords
    uv.x += sin(uv.y * 3.0 + time) * 0.01;
    uv.y += sin(uv.x * 3.0 + time) * 0.03;

    // making a grid and scrolling its position
    vec2 g = floor((uv + time * 0.05) * 10.0);
    float t = mod(g.x + g.y, 2.0);

    vec3 color = mix(color1, color2, t);

    gl_FragColor = vec4(color, 1.0);
}