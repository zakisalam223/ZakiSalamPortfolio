uniform float time; 
uniform vec2 resolution;

uniform vec3 color1;
uniform vec3 color2;

void main() {
    // normalizing pixel coordinates
    vec2 uv = gl_FragCoord.xy / resolution;
    uv.x *= resolution.x / resolution.y;

    vec2 unwarpedUV = uv;

    // warping uv coords
    uv.x += sin(uv.y * 100.0 + time) * 0.005;
    uv.y += sin(uv.x * 5.0 + time) * 0.03;

    // making a grid and scrolling its position
    vec2 g = floor((uv + time * 0.05) * 20.0);
    float t = mod(g.x + g.y, 2.0);

    vec3 color = mix(color1, color2, t);

    // // test circle
    // vec2 p = vec2(0.5 * resolution.x / resolution.y, 0.5);
    // float radius = 0.1;
    // float dist = distance(unwarpedUV, p);
    // float shape = 1.0 - step(radius, dist);

    // // overlaying black shape
    // color = mix(color, vec3(0.0), shape);

    gl_FragColor = vec4(color, 1.0);
}