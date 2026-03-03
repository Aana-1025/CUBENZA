import {
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const CubeCanvas = forwardRef((props, ref) => {
  const mountRef = useRef(null);
  const groupRef = useRef(null);

  useImperativeHandle(ref, () => ({
    rotateRightFace,
    rotateRightPrimeFace,
    rotateUpFace,
    rotateUpPrimeFace,
  }));

  function rotateLayer(axis, layerValue, direction) {
    const group = groupRef.current;
    if (!group) return;

    const cubes = group.children.filter(
      (c) => Math.round(c.position[axis]) === layerValue
    );

    const tempGroup = new THREE.Group();
    group.add(tempGroup);
    cubes.forEach((cube) => tempGroup.attach(cube));

    const angle = direction * (Math.PI / 2);
    const duration = 250;
    const start = performance.now();

    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      tempGroup.rotation[axis] = progress * angle;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        tempGroup.rotation[axis] = angle;
        cubes.forEach((cube) => {
          group.attach(cube);
          cube.position.x = Math.round(cube.position.x);
          cube.position.y = Math.round(cube.position.y);
          cube.position.z = Math.round(cube.position.z);
        });
        group.remove(tempGroup);
      }
    }

    requestAnimationFrame(animate);
  }

  function rotateRightFace() { rotateLayer("x", 1, 1); }
  function rotateRightPrimeFace() { rotateLayer("x", 1, -1); }
  function rotateUpFace() { rotateLayer("y", 1, 1); }
  function rotateUpPrimeFace() { rotateLayer("y", 1, -1); }

  useEffect(() => {
    const width = 1000;
    const height = 750;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf7f4ff);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 1000);
    camera.position.set(10, 10, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // 🌟 Premium Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.7);
    keyLight.position.set(15, 25, 12);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 4096;
    keyLight.shadow.mapSize.height = 4096;
    keyLight.shadow.radius = 10;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(-10, 8, -10);
    scene.add(fillLight);

    const group = new THREE.Group();
    groupRef.current = group;

    const size = 1.15;   // 🔥 Bigger cube
    const gap = 0.08;

    const COLORS = {
      FRONT: 0x7ee4b1,  // mint
      RIGHT: 0xff8a8a,  // coral red
      LEFT: 0xffa94d,   // peach orange
      BACK: 0x6bb8ff,   // sky blue
      TOP: 0xfff9e6,    // cream white
      BOTTOM: 0xffe066  // soft lemon
    };

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {

          const body = new THREE.Mesh(
            new THREE.BoxGeometry(size, size, size),
            new THREE.MeshStandardMaterial({
              color: 0xffffff,
              roughness: 0.28,
              metalness: 0.08
            })
          );

          body.castShadow = true;
          body.receiveShadow = true;

          body.position.set(
            x * (size + gap),
            y * (size + gap),
            z * (size + gap)
          );

          group.add(body);

          const stickerGeo = new THREE.PlaneGeometry(0.95, 0.95);
          const offset = size / 2 + 0.02;

          function sticker(color, pos, rot) {
            const mat = new THREE.MeshStandardMaterial({
              color,
              roughness: 0.18,
              metalness: 0.05,
              side: THREE.DoubleSide,
              polygonOffset: true,
              polygonOffsetFactor: -1,
              polygonOffsetUnits: -1
            });

            const s = new THREE.Mesh(stickerGeo, mat);
            s.position.set(...pos);
            s.rotation.set(...rot);
            body.add(s);
          }

          if (z === 1) sticker(COLORS.FRONT, [0, 0, offset], [0, 0, 0]);
          if (x === 1) sticker(COLORS.RIGHT, [offset, 0, 0], [0, -Math.PI/2, 0]);
          if (x === -1) sticker(COLORS.LEFT, [-offset, 0, 0], [0, Math.PI/2, 0]);
          if (z === -1) sticker(COLORS.BACK, [0, 0, -offset], [0, Math.PI, 0]);
          if (y === 1) sticker(COLORS.TOP, [0, offset, 0], [-Math.PI/2, 0, 0]);
          if (y === -1) sticker(COLORS.BOTTOM, [0, -offset, 0], [Math.PI/2, 0, 0]);
        }
      }
    }

    scene.add(group);

    // 🌟 Long soft cinematic shadow
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.ShadowMaterial({ opacity: 0.6 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.8;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    group.rotation.x = 0.6;
    group.rotation.y = 0.6;

    function animate() {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }

    animate();

    return () => renderer.dispose();
  }, []);

  return <div ref={mountRef}></div>;
});

export default CubeCanvas;