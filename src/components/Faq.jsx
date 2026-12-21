import WaveEdge from './WaveEdge.jsx';
import { faq } from '../data/profile.js';

export default function Faq() {
  return (
    <section id="questions" data-theme="clair" className="section relative bg-base-100">
      <WaveEdge className="text-nuit" />
      <div className="page grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="titre">Questions <em>fréquentes</em></h2>
        <div className="join join-vertical">
          {faq.map(([question, answer], index) => (
            <details key={question} name="questions" open={index === 0} className="collapse collapse-arrow join-item border border-base-300 open:bg-base-200">
              <summary className="collapse-title pr-12 font-semibold hover:bg-base-200">{question}</summary>
              <div className="collapse-content"><p className="doux max-w-[65ch]">{answer}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
