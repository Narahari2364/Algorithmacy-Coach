"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { variantBySwitches } from "@/lib/phi";
import { formatPhi } from "@/lib/utils";

export function ConnectionExplorer() {
  const [alternative, setAlternative] = useState(false);
  const reducedMotion = useReducedMotion();
  const model = variantBySwitches("instagram", true, alternative);
  return (
    <MotionConfig reducedMotion="user">
      <section className="connection-explorer" aria-labelledby="connection-title">
        <div className="connection-heading"><div><p className="case-kicker">TRY THE MODEL / INSTAGRAM</p><h3 id="connection-title">Change one thing.<br/><em>See the shift.</em></h3></div><p>When you adapt to the platform, what changes if you keep another way to reach your audience?</p></div>
        <div className="connection-panel">
          <div className="connection-top"><span>SIMPLIFIED THREE-PARTY MODEL</span><span>01 / INTERACTIVE</span></div>
          <div className="connection-diagram" aria-label="You, the ranker, and your audience form a connected model">
            <div className="connection-line" aria-hidden="true" />
            <motion.div className="connection-extra" aria-hidden="true" initial={false} animate={{ opacity: alternative ? 1 : 0 }} transition={{ duration: .3 }} />
            <div className="connection-person"><span>01</span><strong>YOU</strong></div><div className="connection-person connection-ranker"><span>02</span><strong>RANKER</strong></div><div className="connection-person"><span>03</span><strong>AUDIENCE</strong></div>
          </div>
          <div className="connection-controls"><div><span className="connection-label">CHANGE THE CONDITIONS</span><p>Do you have another channel?</p></div><div className="connection-buttons" role="group" aria-label="Alternative channel"><button type="button" aria-pressed={!alternative} onClick={() => setAlternative(false)}>JUST THE APP</button><button type="button" aria-pressed={alternative} onClick={() => setAlternative(true)}>ANOTHER CHANNEL</button></div></div>
          <div className="connection-output" aria-live="polite"><AnimatePresence mode="wait" initial={false}><motion.div key={String(alternative)} initial={{opacity:0,y:reducedMotion ? 0 : 8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reducedMotion ? 0 : -5}} transition={{duration:.18}}><span className="connection-label">THE MODEL’S TIGHTEST CORE</span><h4>{alternative ? "You and the ranker." : "You, the ranker and your audience."}</h4><p>{alternative ? "With another channel, the model’s core becomes smaller." : "With no alternative channel, all three form the model’s tightest core."}</p></motion.div></AnimatePresence><div className="connection-phi"><span>WHOLE-SYSTEM Φ</span><strong>{formatPhi(model.phi)}</strong><small>IN THIS MODEL</small></div></div>
          <p className="connection-disclaimer">A simplified model, not a measurement of Instagram. Both scenarios assume you adapt to the platform.</p>
        </div>
      </section>
    </MotionConfig>
  );
}
