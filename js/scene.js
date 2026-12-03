import * as THREE from 'three';

export async function initializeScene() {

    const base = import.meta.env.BASE_URL;

    const [vertShader, fragShader] = await Promise.all([
        fetch(`${base}shaders/vertShader.vert`).then(res => res.text()),
        fetch(`${base}shaders/fragShader.frag`).then(res => res.text())
    ]);

    // getting stuff from css
    const styles = getComputedStyle(document.documentElement);
    const background1 = styles.getPropertyValue('--background1').trim();
    const background2 = styles.getPropertyValue('--background2').trim();


    let scene, camera, renderer, material;

    init();
    renderer.setAnimationLoop(animate);

    function init() {
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        document.getElementById("shader-background").appendChild(renderer.domElement);

        material = new THREE.ShaderMaterial({

            uniforms: {
                time: { value: 0 },
                resolution: { value: renderer.getDrawingBufferSize(new THREE.Vector2(window.innerWidth, window.innerHeight)) },
                color1: { value: new THREE.Color(background1) },
                color2: { value: new THREE.Color(background2) }
            },

            vertexShader: vertShader,
            fragmentShader: fragShader
        });


        const geometry = new THREE.PlaneGeometry(2, 2);
        const plane = new THREE.Mesh(geometry, material);
        scene.add(plane);

        window.addEventListener("resize", onResize);

    }

    function animate(time) {
        material.uniforms.time.value = time / 1000;
        renderer.render(scene, camera);
    }

    function onResize() {
        renderer.setSize(window.innerWidth, window.innerHeight);
        material.uniforms.resolution.value.set(renderer.getDrawingBufferSize(window.innerWidth, window.innerHeight));
    }

    return {
        scene,
        camera,
        renderer,
        material,

        // cleanup
        destroy() {

            renderer.setAnimationLoop(null);

            window.removeEventListener('resize', onResize);

            material.dispose();
            renderer.dispose();

            renderer.domElement.remove();
        }
    }



}
