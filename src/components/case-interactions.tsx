"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Braces, Layers3, CircleDot, ArrowUpRight } from "lucide-react";

const stages = [
  { label: "01 / OFFLINE", title: "Model & compute", Icon: Braces, short: "Turn the platform into a model.", detail: "Three-node Boolean models are analyzed with the algorithmacy-lab classifier and PyPhi. The resulting structural verdicts are computed ahead of time." },
  { label: "02 / IN THE APP", title: "Look up & score", Icon: Layers3, short: "Bring two readings together.", detail: "The app looks up precomputed Φ results for the selected model. Separately, the six-question prototype rubric is scored in your browser." },
  { label: "03 / GUIDANCE", title: "Explore & reflect", Icon: CircleDot, short: "See what changes, then reflect.", detail: "What-if controls select a different precomputed structural variant. The public demo uses pre-written coaching tips, so no live model call is needed." },
];

export function CaseProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const reduce = useReducedMotion();
  return <motion.div aria-hidden="true" className="case-reading-progress" style={{ scaleX: reduce ? scrollYProgress : smooth }} />;
}

export function CaseReveal({ children }: { children: ReactNode }) {
  return <motion.div className="case-reveal" initial={{ y: 22 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function HeroOrbits() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 650], [0, 65]);
  const rotate = useTransform(scrollY, [0, 650], [0, 12]);
  const reduce = useReducedMotion();
  return <motion.div className="case-hero-visual" aria-hidden="true" style={reduce ? undefined : { y, rotate }}><div className="case-orbit orbit-outer"/><div className="case-orbit orbit-inner"/><span className="case-node node-you">YOU</span><span className="case-node node-them">THEM</span><span className="case-node node-algo">THE<br/>ALGORITHM</span><span className="case-visual-caption">A FIELD GUIDE TO<br/>THE SPACE BETWEEN ↗</span></motion.div>;
}

export function InteractivePipeline() {
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  const stage = stages[selected];
  return <MotionConfig reducedMotion="user"><div className="pipeline-interactive">
    <p className="pipeline-hint">SELECT A STEP TO EXPLORE <span>↗</span></p>
    <div className="pipeline-choices" role="group" aria-label="Architecture stages">
      {stages.map(({ label, title, Icon, short }, index) => <motion.button key={title} type="button" className="pipeline-choice" aria-pressed={selected === index} onClick={() => setSelected(index)} whileHover={reduce ? undefined : { y: -4 }} whileTap={reduce ? undefined : { scale: 0.99 }}>
        <span className="pipeline-choice-top">{label}<ArrowUpRight size={15} aria-hidden="true" /></span><Icon className="pipeline-icon" aria-hidden="true"/><strong>{title}</strong><span className="pipeline-short">{short}</span>
      </motion.button>)}
    </div>
    <div className="pipeline-detail" aria-live="polite"><AnimatePresence mode="wait" initial={false}><motion.div key={selected} initial={{opacity:0,y:reduce ? 0 : 7}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduce ? 0 : -5}} transition={{duration:.16}}><span>{stage.label} / HOW IT WORKS</span><p>{stage.detail}</p></motion.div></AnimatePresence><div className="pipeline-index" aria-hidden="true">0{selected + 1} <span>/ 03</span></div></div>
  </div></MotionConfig>;
}
