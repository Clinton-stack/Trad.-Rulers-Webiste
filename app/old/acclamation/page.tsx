import { OldLayout } from "../../../components/OldLayout";
import { voices } from "../../../components/convoke-data";

export default function OldAcclamation() { return <OldLayout active="ACCLAMATION"><section className="old-page"><h2>ACCLAMATION</h2><p className="old-lead">Voices and leaders who have helped shape the national conversation around traditional institutions, unity and development.</p><div className="old-voice-grid">{voices.map((voice, index) => <article key={voice.name}><div className="old-portrait"><img src={`/images/${voice.image}`} alt={voice.name} /><span>0{index + 1}</span></div><h3>{voice.name}</h3><p>{voice.role}</p><a href="/old/summit">View summit history →</a></article>)}</div></section></OldLayout>; }
