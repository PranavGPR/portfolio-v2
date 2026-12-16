import { FaJava } from 'react-icons/fa';
import {
  SiApachekafka,
  SiExpress,
  SiFigma,
  SiGraphql,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { Network, Plug, Sparkles, Zap } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Java: FaJava,
  'Spring Boot': SiSpringboot,
  'Apache Kafka': SiApachekafka,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  'Distributed Systems': Network,
  'Event-Driven': Zap,
  Integrations: Plug,
  TypeScript: SiTypescript,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  Redux: SiRedux,
  'Tailwind CSS': SiTailwindcss,
  Figma: SiFigma,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  GraphQL: SiGraphql,
  'AI Features': Sparkles,
};

/** Renders the brand or concept icon for a given skill/technology name. */
export function SkillIcon({ name }: { name: string }) {
  const Icon = ICON_MAP[name];
  if (!Icon) return null;
  return <Icon className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-300" />;
}
