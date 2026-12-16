import { FaJava } from 'react-icons/fa';
import {
  SiApache,
  SiApachekafka,
  SiApollographql,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGraphql,
  SiJavascript,
  SiJest,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSass,
  SiSequelize,
  SiSpringboot,
  SiStyledcomponents,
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
  'Apache Struts': SiApache,
  Struts: SiApache,
  Docker: SiDocker,
  Jest: SiJest,
  'Distributed Systems': Network,
  'Event-Driven': Zap,
  Integrations: Plug,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  Redux: SiRedux,
  'Tailwind CSS': SiTailwindcss,
  Sass: SiSass,
  'Styled Components': SiStyledcomponents,
  Figma: SiFigma,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  GraphQL: SiGraphql,
  'Apollo GraphQL': SiApollographql,
  Firebase: SiFirebase,
  Sequelize: SiSequelize,
  'AI Features': Sparkles,
};

/** Renders the brand or concept icon for a given skill/technology name. */
export function SkillIcon({
  name,
  className = 'h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-300',
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  if (!Icon) return null;
  return <Icon className={className} />;
}
