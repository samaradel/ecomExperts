import { Camera, Radio, Shield, Sparkles, type LucideIcon } from 'lucide-react';

const STEP_ICONS: Record<string, LucideIcon> = {
  camera: Camera,
  shield: Shield,
  radio: Radio,
  sparkles: Sparkles,
};

export function getStepIcon(iconName: string): LucideIcon {
  return STEP_ICONS[iconName] ?? Camera;
}
