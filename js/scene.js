import * as THREE from 'three';

export function initializeScene() {

    // 3D stuff
    let scene, camera, renderer, material;

    init();
    renderer.setAnimationLoop(animate);

    window.addEventListener("resize", onResize);

    function init() {
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth,window.innerHeight);
    }

    function animate(time) {
        
    }

    function onResize() {
        renderer.setSize(window.innerWidth,window.innerHeight);

        // updating camera aspect ratio
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
    }

}
