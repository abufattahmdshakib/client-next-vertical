"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import { useRef } from "react";

function Model({ mouse }) {
  const { scene } = useGLTF("/3dcartoonrobot11.glb");
  const modelRef = useRef();

  useFrame(() => {
    if (modelRef.current) {
      // initial left rotation maintain kore mouse follow korbe
      modelRef.current.rotation.y += (-1.55 + mouse.x * 0.5 - modelRef.current.rotation.y) * 0.1;
      modelRef.current.rotation.x += (mouse.y * 0.5 - modelRef.current.rotation.x) * 0.1;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={1} position={[0, 0, 0]} />;
}

export default function Hero() {
  const mouse = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  return (
    <div className="mx-auto h-screen w-full rounded-full bg-white" onMouseMove={handleMouseMove}>
      <Canvas camera={{ position: [0, 0, 2.2], fov: 35 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[2, 2, 2]} intensity={2} />
        <Environment preset="city" />
        <Model mouse={mouse.current} />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/headphones3dmodel1.glb");
