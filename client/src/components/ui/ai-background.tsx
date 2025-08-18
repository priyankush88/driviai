import AnimatedChip from "./animated-chip";

interface AIBackgroundProps {
  className?: string;
}

export default function AIBackground({ className = "" }: AIBackgroundProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Floating AI elements */}
      <div className="absolute top-10 left-10">
        <AnimatedChip variant="primary" animation="float" icon="chip" size="sm" />
      </div>
      <div className="absolute top-20 right-20">
        <AnimatedChip variant="secondary" animation="bounce" icon="brain" size="sm" />
      </div>
      <div className="absolute bottom-20 left-20">
        <AnimatedChip variant="accent" animation="pulse" icon="bot" size="sm" />
      </div>
      <div className="absolute bottom-10 right-10">
        <img 
          src="@assets/generated_images/AI_chip_technology_illustration_247d5911.png" 
          alt="AI Chip" 
          className="w-12 h-12 rounded-full animate-float chip-glow opacity-50"
        />
      </div>
      <div className="absolute top-1/2 left-5">
        <img 
          src="@assets/generated_images/AI_neural_network_brain_1d7c5169.png" 
          alt="AI Neural Network" 
          className="w-10 h-10 rounded-full animate-pulse-slow chip-glow opacity-40"
        />
      </div>
      <div className="absolute top-1/3 right-5">
        <AnimatedChip variant="primary" animation="float" icon="chip" size="sm" />
      </div>
      
      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50/20 via-transparent to-orange-50/20 dark:from-blue-950/20 dark:to-orange-950/20"></div>
    </div>
  );
}