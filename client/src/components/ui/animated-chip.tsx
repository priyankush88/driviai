import { Microchip, Brain, Bot } from "lucide-react";

interface AnimatedChipProps {
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
  icon?: "chip" | "brain" | "bot";
  animation?: "float" | "bounce" | "pulse";
}

export default function AnimatedChip({
  variant = "primary",
  size = "md",
  icon = "chip",
  animation = "float"
}: AnimatedChipProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "bg-gradient-to-r from-drivi-blue to-drivi-light-blue text-white";
      case "secondary":
        return "bg-gradient-to-r from-drivi-orange to-red-500 text-white";
      case "accent":
        return "bg-white text-drivi-blue shadow-lg";
      default:
        return "bg-gradient-to-r from-drivi-blue to-drivi-light-blue text-white";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "p-2 w-10 h-10";
      case "md":
        return "p-3 w-12 h-12";
      case "lg":
        return "p-4 w-16 h-16";
      default:
        return "p-3 w-12 h-12";
    }
  };

  const getAnimationClasses = () => {
    switch (animation) {
      case "float":
        return "animate-float";
      case "bounce":
        return "animate-bounce-slow";
      case "pulse":
        return "animate-pulse-slow";
      default:
        return "animate-float";
    }
  };

  const getIcon = () => {
    const iconSize = size === "sm" ? 16 : size === "md" ? 20 : 24;
    switch (icon) {
      case "chip":
        return <Microchip size={iconSize} />;
      case "brain":
        return <Brain size={iconSize} />;
      case "bot":
        return <Bot size={iconSize} />;
      default:
        return <Microchip size={iconSize} />;
    }
  };

  return (
    <div className={`
      rounded-full flex items-center justify-center chip-glow
      ${getVariantClasses()}
      ${getSizeClasses()}
      ${getAnimationClasses()}
    `}>
      {getIcon()}
    </div>
  );
}
