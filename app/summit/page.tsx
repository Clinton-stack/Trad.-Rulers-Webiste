import type { Metadata } from 'next';
import {ConvokeSubpage} from '../../components/ConvokeSubpage';
import {Label,Photo} from '../../components/convoke-shared';
import {SummitYearExplorer} from '../../components/SummitYearExplorer';

export const metadata: Metadata = {
  title: 'Summit Archive',
  description: 'Explore photographs, editions and communiqués from the National Development Mega-Summit of Traditional Rulers in Nigeria.',
  alternates: { canonical: '/summit' },
};

export default function Summit(){return <ConvokeSubpage pageClass="summit-page" eyebrow="Summit archive" title={<>SUMMIT<br/>ARCHIVE</>} lead="Explore the editions, people and shared recommendations that have shaped the National Development Mega-Summit of Traditional Rulers since 2008." image="archive/2018/summit-gathering.JPG" imageAlt="Traditional rulers gathered at the Summit"><section className="section summit-archive-section"><Label>Summit timeline</Label><h2>EVERY YEAR<br/>LEAVES A RECORD</h2><p className="summit-intro">Select a year to browse its available photographs and download the corresponding communique. More historical photographs can be added to each edition as the archive is received.</p><SummitYearExplorer/></section><section className="band venue"><div className="section venue-grid"><div><Label>Where we meet</Label><h2>ABUJA<br/>AND BEYOND</h2><p>The Summit has traditionally been hosted in Abuja, including Yar’Adua Centre and Merit House for the 2018 edition. The next host state will be announced when confirmed.</p></div><div className="image-frame"><Photo file="archive/2018/yaradua-centre-rulers.JPG" alt="Yar’Adua Centre, Abuja"/></div></div></section></ConvokeSubpage>}
