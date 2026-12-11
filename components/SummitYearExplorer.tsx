'use client';

import {useState} from 'react';
import {Arrow, Photo} from './convoke-shared';

type Edition = { year:string; title:string; venue:string; description:string; photos:string[]; communique?:string; period:string; };

const editions:Edition[] = [
  { year:'2008', title:'Inaugural gathering', venue:'Yar’Adua Centre · Abuja', description:'The inaugural gathering opened the Mega-Summit as a nation-unifying platform for traditional rulers.', photos:['archive/2008/inaugural.jpg','archive/2008/trad-pics-04.jpg','archive/2008/trad-pics-03.JPG','archive/2008/trad-pics-13.JPG','archive/2008/trad-pics-15.JPG','archive/2008/trad-pics-20.JPG','archive/2008/trad-pics-29.JPG','archive/2008/trad-pics-28.JPG','archive/2008/trad-pics-34.JPG','archive/2008/trad-pics-32.JPG','archive/2008/trad-pics-33.JPG','archive/2008/trad-pics-38.JPG','archive/2008/trad-pics-40.JPG','archive/2008/trad-pics-42.JPG','archive/2008/trad-pics-44.JPG','archive/2008/trad-pics-41.JPG'], communique:'/communique/1st%20communique.pdf', period:'founding' },
  { year:'2018', title:'10th edition with Vice President Osinbajo', venue:'Abuja · Merit House', description:'The tenth edition brought traditional rulers and national stakeholders together for another major exchange of ideas and experience.', photos:['archive/2018/IMG_0202.JPG','archive/2018/DSC_0666.JPG','archive/2018/DSC_0141.JPG','archive/2018/IMG_0181.JPG','archive/2018/IMG_0186.JPG','archive/2018/DSC_0621.JPG','archive/2018/DSC_0686.JPG'], communique:'/communique/communique_9th.pdf', period:'recent' },
  { year:'2026', title:'13th edition', venue:'Yar’Adua Centre · Abuja', description:'The 13th edition was held on 30 November 2026 under the theme “Maximizing the Potentials of Traditional Rulers as Key Influencers of National Prosperity.”', photos:['archive/2026/DSC_5702.JPG','archive/2026/DSC_5474.JPG','archive/2026/DSC_5851.JPG','archive/2026/DSC_0078-1.JPG','archive/2026/DSC_0095-1.JPG','archive/2026/Copy-of-DSC_0072.jpg','archive/2026/Copy-of-DSC_5493.JPG','archive/2026/Copy-of-DSC_5494-1.JPG','archive/2026/Copy-of-DSC_5789.JPG','archive/2026/Copy-of-DSC_5814.JPG','archive/2026/Copy-of-DSC_5883.JPG','archive/2026/Copy-of-DSC_5887.JPG'], communique:'/communique/13th-national-development-mega-summit-communique.pdf', period:'current' },
];

const periods = [
  { id:'founding', label:'2008–2017', title:'Founding editions', description:'The first years of the national conversation.' },
  { id:'recent', label:'2018–2025', title:'Recent editions', description:'A continuing forum for leadership and national development.' },
  { id:'current', label:'2026', title:'Current edition', description:'The latest chapter at Yar’Adua Centre, Abuja.' },
];

const historicalCommuniques = [
  ['1st edition · 2008','/communique/1st%20communique.pdf'],
  ['2nd edition','/communique/2ND%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS.pdf'],
  ['3rd edition','/communique/THIRD%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS%2030TH.pdf'],
  ['4th edition','/communique/COMMUNIQUE%20ISSUED%20AT%20THE%20FOURTH%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS%20HELD%20MARCH%2029.pdf'],
  ['5th edition','/communique/COMMUNIQUE%20ISSUED%20AT%20THE%205th%20NATIONAL%20DEVELOPMENT%20SUMMIT%20OF%20TRADITIONAL%20RULERS%20HELD%20MAY%202.pdf'],
  ['6th edition','/communique/6th.pdf'],
  ['7th edition','/communique/7th.pdf'],
  ['8th edition','/communique/8th.pdf'],
  ['9th edition','/communique/communique_9th.pdf'],
];

export function SummitYearExplorer(){
  const [editionIndex,setEditionIndex]=useState(2);
  const [photoIndex,setPhotoIndex]=useState(0);
  const edition=editions[editionIndex];
  const selectEdition=(next:number)=>{setEditionIndex(next);setPhotoIndex(0)};
  const move=(step:number)=>setPhotoIndex(index=>(index+step+edition.photos.length)%edition.photos.length);
  return <div className="year-explorer">
    <div className="archive-heading"><div><span className="year-kicker">Edition index</span><h3>Choose a year to explore</h3></div><span className="archive-status">{edition.photos.length} photographs · {edition.year}</span></div>
    <div className="archive-periods">{periods.map(period => <section className="archive-period" key={period.id}><div className="archive-period-heading"><span>{period.label}</span><div><h4>{period.title}</h4><p>{period.description}</p></div></div><div className="year-timeline" role="tablist" aria-label={`Choose a Summit edition from ${period.label}`}>{editions.map((item,index)=>item.period===period.id?<button key={item.year} role="tab" aria-selected={index===editionIndex} className={index===editionIndex?'active':''} onClick={()=>selectEdition(index)}><span>{item.year}</span><small>{item.title}</small></button>:null)}</div></section>)}</div>
    <div className="year-feature"><div className="year-photo"><Photo key={edition.photos[photoIndex]} file={edition.photos[photoIndex]} alt={`${edition.year} Summit photograph ${photoIndex+1}`} priority/><span className="year-photo-count">{String(photoIndex+1).padStart(2,'0')} / {String(edition.photos.length).padStart(2,'0')}</span><div className="year-photo-controls"><button onClick={()=>move(-1)} aria-label="Previous photograph">←</button><button onClick={()=>move(1)} aria-label="Next photograph">→</button></div></div><div className="year-detail"><span className="year-kicker">{edition.year} · Summit archive</span><h3>{edition.title}</h3><p className="year-venue">{edition.venue}</p><p>{edition.description}</p><div className="year-actions">{edition.communique?<a className="btn gold" href={edition.communique} download>{edition.year==='2026'?'Download signed communiqué':'Download communiqué'} <Arrow/></a>:<span className="year-unavailable">Communiqué not yet available for this edition</span>}<span>{edition.photos.length} photographs in this archive</span></div></div></div>
    <div className="year-thumbnails" aria-label={`${edition.year} photo gallery`}>{edition.photos.map((photo,index)=><button key={photo} className={index===photoIndex?'active':''} onClick={()=>setPhotoIndex(index)} aria-label={`View photograph ${index+1}`}><Photo file={photo} alt=""/></button>)}</div>
    <div className="archive-downloads"><div><span className="year-kicker">Communiqué archive</span><h3>Read the record from earlier editions</h3></div><div className="archive-download-list">{historicalCommuniques.map(([label,file])=><a key={file} href={file} download>{label}<Arrow/></a>)}</div></div>
  </div>;
}
