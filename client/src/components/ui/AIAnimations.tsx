import { useEffect, useState } from "react";

export function FloatingAINodes() {
  const [nodes, setNodes] = useState<Array<{id: number, x: number, y: number, size: number, speed: number}>>([]);

  useEffect(() => {
    const generateNodes = () => {
      const nodeArray = [];
      for (let i = 0; i < 15; i++) {
        nodeArray.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 8 + 4,
          speed: Math.random() * 0.5 + 0.2
        });
      }
      setNodes(nodeArray);
    };
    generateNodes();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {nodes.map((node) => (
        <div
          key={node.id}
          className="absolute rounded-full bg-gradient-to-r from-blue-400/30 to-purple-400/30 animate-pulse"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            width: `${node.size}px`,
            height: `${node.size}px`,
            animation: `float-${node.id} ${4 + node.speed}s ease-in-out infinite`,
          }}
        />
      ))}
      
      {/* Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full">
        {nodes.slice(0, 8).map((node, index) => {
          const nextNode = nodes[(index + 1) % 8];
          return (
            <line
              key={`line-${index}`}
              x1={`${node.x}%`}
              y1={`${node.y}%`}
              x2={`${nextNode?.x}%`}
              y2={`${nextNode?.y}%`}
              stroke="url(#gradient)"
              strokeWidth="1"
              opacity="0.3"
              className="animate-pulse"
            />
          );
        })}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function AIBrainAnimation() {
  return (
    <div className="relative w-64 h-64 mx-auto">
      {/* Central Brain Core */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-2 border-blue-400/40 animate-pulse">
          <div className="w-full h-full rounded-full flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-ping opacity-20"></div>
          </div>
        </div>
      </div>

      {/* Orbiting Elements */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-4 h-4 rounded-full bg-gradient-to-r from-orange-400 to-red-400"
          style={{
            animation: `orbit-${i} ${3 + i * 0.5}s linear infinite`,
            transformOrigin: '128px 128px',
          }}
        />
      ))}

      {/* Data Streams */}
      <div className="absolute inset-0">
        {[...Array(4)].map((_, i) => (
          <div
            key={`stream-${i}`}
            className="absolute w-1 bg-gradient-to-t from-transparent via-cyan-400/60 to-transparent"
            style={{
              height: '100px',
              left: `${20 + i * 20}%`,
              top: '10%',
              animation: `dataStream ${2 + i * 0.3}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function CodeRainEffect() {
  const [drops, setDrops] = useState<Array<{id: number, x: number, delay: number, duration: number}>>([]);

  useEffect(() => {
    const generateDrops = () => {
      const dropArray = [];
      for (let i = 0; i < 20; i++) {
        dropArray.push({
          id: i,
          x: Math.random() * 100,
          delay: Math.random() * 2,
          duration: 3 + Math.random() * 2
        });
      }
      setDrops(dropArray);
    };
    generateDrops();
  }, []);

  const codeChars = ['01', '10', '11', '00', 'AI', '{}', '<>', '[]', '//', '&&'];

  return (
    <div className="absolute inset-0 overflow-hidden opacity-30">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="absolute text-xs font-mono text-green-400 whitespace-nowrap"
          style={{
            left: `${drop.x}%`,
            animation: `fall ${drop.duration}s linear infinite`,
            animationDelay: `${drop.delay}s`,
          }}
        >
          {codeChars.map((char, i) => (
            <div key={i} className="mb-2">
              {char}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function AIParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Particle Grid */}
      <div className="grid grid-cols-8 grid-rows-6 gap-4 h-full w-full p-8">
        {[...Array(48)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-60"
            style={{
              animation: `pulse ${1 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${(i % 8) * 0.1}s`,
            }}
          />
        ))}
      </div>

      {/* Scanning Lines */}
      <div className="absolute inset-0">
        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan opacity-80"></div>
        <div className="w-0.5 h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-scan-vertical opacity-80"></div>
      </div>
    </div>
  );
}