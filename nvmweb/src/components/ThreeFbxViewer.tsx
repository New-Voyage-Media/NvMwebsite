import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader.js";

const ThreeObjViewer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene + Camera
    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(
      45,
      canvasRef.current.clientWidth / canvasRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 5);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(canvasRef.current.clientWidth, canvasRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 3.0;
    controls.enableZoom = true;
    controls.enablePan = false;

    // Load MTL + OBJ
    const mtlLoader = new MTLLoader();
    mtlLoader.load("/reflex-camera/source/reflex-camera-obj/reflex_camera.mtl", (mtl) => {
      mtl.preload();

      const objLoader = new OBJLoader();
      objLoader.setMaterials(mtl);
      objLoader.load("/reflex-camera/source/reflex-camera-obj/reflex_camera.obj", (object) => {
        // Scale down the object to fit better in the scene
        object.scale.setScalar(0.8);
        scene.add(object);

        // Center + scale camera on model
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3()).length();

        controls.target.copy(center);
        camera.position.set(center.x + size, center.y + size * 0.5, center.z + size);
        camera.lookAt(center);
      }, 
      // Progress callback
      (progress) => {
        console.log('Loading progress:', (progress.loaded / progress.total * 100) + '%');
      },
      // Error callback
      (error) => {
        console.error('Error loading OBJ:', error);
        // Fallback: create a simple camera-like geometry
        const geometry = new THREE.BoxGeometry(2, 1.5, 1);
        const material = new THREE.MeshPhongMaterial({ color: 0x333333 });
        const fallbackCamera = new THREE.Mesh(geometry, material);
        scene.add(fallbackCamera);
      });
    }, 
    // Progress callback for MTL
    (progress) => {
      console.log('MTL loading progress:', (progress.loaded / progress.total * 100) + '%');
    },
    // Error callback for MTL
    (error) => {
      console.error('Error loading MTL:', error);
      // Try loading just the OBJ without materials
      const objLoader = new OBJLoader();
      objLoader.load("/reflex-camera/source/reflex-camera-obj/reflex_camera.obj", (object) => {
        object.scale.setScalar(0.8);
        scene.add(object);
        
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3()).length();

        controls.target.copy(center);
        camera.position.set(center.x + size, center.y + size * 0.5, center.z + size);
        camera.lookAt(center);
      });
    });

    // Resize
    const handleResize = () => {
      if (!canvasRef.current) return;
      const { clientWidth, clientHeight } = canvasRef.current;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        background: "transparent",
      }}
    />
  );
};

export default ThreeObjViewer;
