import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber/native';
import { OrbitControls, Box, Sphere, Cylinder, Plane } from '@react-three/drei/native';
import { Vector3 } from 'three';

interface Scene3DProps {
  selectedObject: string | null;
  onObjectSelect: (objectId: string) => void;
}

const Scene3D: React.FC<Scene3DProps> = ({ selectedObject, onObjectSelect }) => {
  const [objects, setObjects] = useState([
    { id: 'cube1', type: 'cube', position: [0, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] },
    { id: 'sphere1', type: 'sphere', position: [3, 0, 0], rotation: [0, 0, 0], scale: [1, 1, 1] },
  ]);

  const addObject = (type: string) => {
    const newObject = {
      id: `${type}${Date.now()}`,
      type,
      position: [Math.random() * 10 - 5, Math.random() * 10 - 5, Math.random() * 10 - 5],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
    };
    setObjects([...objects, newObject]);
  };

  const renderObject = (obj: any) => {
    const isSelected = selectedObject === obj.id;
    const color = isSelected ? '#00a8ff' : '#ffffff';

    switch (obj.type) {
      case 'cube':
        return (
          <Box
            key={obj.id}
            args={[1, 1, 1]}
            position={obj.position}
            rotation={obj.rotation}
            scale={obj.scale}
            onClick={() => onObjectSelect(obj.id)}
          >
            <meshStandardMaterial color={color} />
          </Box>
        );
      case 'sphere':
        return (
          <Sphere
            key={obj.id}
            args={[0.5, 32, 32]}
            position={obj.position}
            rotation={obj.rotation}
            scale={obj.scale}
            onClick={() => onObjectSelect(obj.id)}
          >
            <meshStandardMaterial color={color} />
          </Sphere>
        );
      case 'cylinder':
        return (
          <Cylinder
            key={obj.id}
            args={[0.5, 0.5, 1, 32]}
            position={obj.position}
            rotation={obj.rotation}
            scale={obj.scale}
            onClick={() => onObjectSelect(obj.id)}
          >
            <meshStandardMaterial color={color} />
          </Cylinder>
        );
      case 'plane':
        return (
          <Plane
            key={obj.id}
            args={[10, 10]}
            position={obj.position}
            rotation={obj.rotation}
            scale={obj.scale}
            onClick={() => onObjectSelect(obj.id)}
          >
            <meshStandardMaterial color={color} />
          </Plane>
        );
      default:
        return null;
    }
  };

  return (
    <Canvas style={{ flex: 1 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      
      {objects.map(renderObject)}
      
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
    </Canvas>
  );
};

export default Scene3D;
