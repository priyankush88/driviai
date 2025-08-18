import { Zap, Target, Rocket } from "lucide-react";

interface AIBackgroundProps {
  className?: string;
}

export default function AIBackground({ className = "" }: AIBackgroundProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Professional floating elements */}
      <div className="absolute top-10 left-10">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg flex items-center justify-center animate-float opacity-30">
          <Zap className="h-4 w-4 text-white" />
        </div>
      </div>
      <div className="absolute top-20 right-20">
        <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg shadow-lg flex items-center justify-center animate-bounce opacity-30">
          <Target className="h-4 w-4 text-white" />
        </div>
      </div>
      <div className="absolute bottom-20 left-20">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-lg flex items-center justify-center animate-pulse opacity-30">
          <Rocket className="h-4 w-4 text-white" />
        </div>
      </div>
      <div className="absolute bottom-10 right-10">
        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-float chip-glow opacity-50 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
          </svg>
        </div>
      </div>
      <div className="absolute top-1/2 left-5">
        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-pulse chip-glow opacity-40 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>
      <div className="absolute top-1/3 right-5">
        <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow-lg flex items-center justify-center animate-float opacity-30">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
      </div>
      
      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-transparent to-orange-50/20 dark:from-blue-950/20 dark:to-orange-950/20"></div>
    </div>
  );
}