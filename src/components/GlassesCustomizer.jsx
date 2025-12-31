import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

// Load 3D model
const Glasses = ({ color }) => {
  const gltf = useGLTF("/assets/glasses.glb"); // path to your model
  return (
    <primitive
      object={gltf.scene}
      scale={2}
      position={[0, 0, 0]}
      rotation={[0, Math.PI, 0]}
    >
      {gltf.scene.traverse((child) => {
        if (child.isMesh) {
          child.material.color.set(color); // Apply color
        }
      })}
    </primitive>
  );
};

const GlassesCustomizer = () => {
  const [color, setColor] = useState("#ffffff"); // default white

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">Customize Your Glasses</h1>

      {/* Color Picker */}
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="mb-4 w-24 h-10 cursor-pointer"
      />

      {/* 3D Canvas */}
      <div className="w-96 h-96 bg-white shadow-lg rounded-lg">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} />
          <OrbitControls />
          <Glasses color={color} />
        </Canvas>
      </div>
    </div>
  );
};

export default GlassesCustomizer;
