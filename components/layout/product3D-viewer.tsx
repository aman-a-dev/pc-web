"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { Suspense } from "react";

// Map product IDs to GLB model paths
const modelMap: Record<number, string> = {
  1: "/models/laptop-1.glb",
  2: "/models/laptop-2.glb",
  3: "/models/laptop-3.glb",
  4: "/models/laptop-4.glb",
  5: "/models/laptop-1.glb",
  6: "/models/laptop-2.glb",
  7: "/models/laptop-3.glb",
  8: "/models/laptop-4.glb",
  9: "/models/laptop-1.glb",
};

function Model({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);
  return <primitive object={scene} scale={1.5} />;
}

export default function Product3DViewer({ productId }: { productId: number }) {
  const modelPath = modelMap[productId] || "/models/default.glb";

  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [2, 2, 5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <Model modelPath={modelPath} />
        </Suspense>
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          autoRotate
          autoRotateSpeed={1.5}
        />
      </Canvas>
    </div>
  );
}
