import { motion } from 'framer-motion';
import { FaCss3Alt, FaJava } from 'react-icons/fa';
import {
  SiApache,
  SiApachecassandra,
  SiApachehbase,
  SiApachekafka,
  SiApollographql,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiMongodb,
  SiMongoose,
  SiMui,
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
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiZoho,
} from 'react-icons/si';
import { Code2, Database, FileText, Network, Plug, Sparkles, Zap } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Java: FaJava,
  'Spring Boot': SiSpringboot,
  'Apache Kafka': SiApachekafka,
  'Apache HBase': SiApachehbase,
  'Apache Cassandra': SiApachecassandra,
  'Apache Struts': SiApache,
  Struts: SiApache,
  'Zoho CRM': SiZoho,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  Docker: SiDocker,
  Jest: SiJest,
  Swagger: SiSwagger,
  'Distributed Systems': Network,
  'Event-Driven': Zap,
  Integrations: Plug,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  'React.js': SiReact,
  'Next.js': SiNextdotjs,
  Redux: SiRedux,
  'Redux.js': SiRedux,
  'Tailwind CSS': SiTailwindcss,
  HTML: SiHtml5,
  CSS: FaCss3Alt,
  Sass: SiSass,
  'Styled Components': SiStyledcomponents,
  MaterialUI: SiMui,
  '@react-pdf/renderer': FileText,
  Figma: SiFigma,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  Mongoose: SiMongoose,
  GraphQL: SiGraphql,
  'Apollo GraphQL': SiApollographql,
  Firebase: SiFirebase,
  Sequelize: SiSequelize,
  SQL: Database,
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
  const Icon = ICON_MAP[name] ?? Code2;
  return <Icon className={className} />;
}

/** Inline icon-led tech spec strip with tactile spring hover micro-animation. */
export function TechSpecList({
  items,
  className = 'mt-5 border-t border-slate-900/10 pt-3.5 dark:border-white/10',
}: {
  items: string[];
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-700 dark:text-white/80 ${className}`}
    >
      {items.map((item) => (
        <motion.span
          key={item}
          whileHover={{ y: -2, scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className="group/tech inline-flex cursor-default items-center gap-1.5 rounded-md px-1 py-0.5 transition-colors duration-200 hover:bg-sky-500/8 hover:text-sky-700 dark:hover:bg-sky-400/10 dark:hover:text-sky-300"
        >
          <SkillIcon
            name={item}
            className="h-3.5 w-3.5 shrink-0 text-sky-600 transition-transform duration-200 group-hover/tech:scale-110 group-hover/tech:-rotate-6 dark:text-sky-300"
          />
          <span>{item}</span>
        </motion.span>
      ))}
    </div>
  );
}
