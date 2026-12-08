import {
  BookOpen,
  Building2,
  Dumbbell,
  Flower2,
  Guitar,
  Heart,
  Mic,
  Moon,
  Music2,
  Rocket,
  Sparkles,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

export function ProjectIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: ProjectItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'music':
      return <Music2 className={className} />;
    case 'mic':
      return <Mic className={className} />;
    case 'spa':
      return <Flower2 className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'dumbbell':
      return <Dumbbell className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'guitar':
      return <Guitar className={className} />;
    case 'moon':
      return <Moon className={className} />;
    case 'building':
      return <Building2 className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
  }
}
