import { LuBrain, LuBrainCircuit, LuDatabase, LuEye, LuLanguages, LuMessagesSquare, LuSparkles } from 'react-icons/lu';
import { SiC, SiCss, SiFastapi, SiFlask, SiGit, SiGithub, SiHtml5, SiJupyter, SiMediapipe, SiMysql, SiNumpy, SiOpencv, SiPandas, SiPython, SiReact, SiScikitlearn, SiSqlite } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import Section from './Section.jsx';
import { skills } from '../data/portfolio.js';

const icons = {
  python: SiPython, c: SiC, sql: LuDatabase, brain: LuBrain, circuit: LuBrainCircuit, lang: LuLanguages, sparkles: LuSparkles, chat: LuMessagesSquare, eye: LuEye,
  numpy: SiNumpy, pandas: SiPandas, sklearn: SiScikitlearn, opencv: SiOpencv, mediapipe: SiMediapipe, fastapi: SiFastapi, flask: SiFlask, react: SiReact,
  html: SiHtml5, css: SiCss, mysql: SiMysql, sqlite: SiSqlite, git: SiGit, github: SiGithub, vscode: VscVscode, jupyter: SiJupyter,
};

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <dl className="skills">
        {skills.map(([group, items]) => (
          <div key={group} className="reveal">
            <dt className="label">{group}</dt>
            <dd>
              <ul>
                {items.map(([name, key]) => {
                  const Icon = icons[key];
                  return <li key={name}><Icon aria-hidden="true" />{name}</li>;
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
