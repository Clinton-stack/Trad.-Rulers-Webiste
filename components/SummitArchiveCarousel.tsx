'use client';
import {useState} from 'react';
import {Arrow,Photo} from './convoke-shared';

const editions=[
 {year:'2008',title:'Inaugural gathering',venue:'Yar’Adua Centre · Abuja',image:'archive/2008/inaugural.jpg',description:'The first national gathering opened the Summit’s continuing conversation around traditional leadership and national development.'},
 {year:'2018',title:'10th edition with Vice President Osinbajo',venue:'Abuja',image:'archive/2018/summit-gathering.JPG',description:'The tenth edition brought traditional rulers and national stakeholders together for another major exchange of ideas and experience.'},
 {year:'2026',title:'13th edition',venue:'Yar’Adua Centre · Abuja',image:'archive/2026/01.JPG',description:'The 13th edition was held on 30 November 2026 under the theme “Maximizing the Potentials of Traditional Rulers as Key Influencers of National Prosperity.”',communique:'/communique/13th-national-development-mega-summit-communique.pdf'},
];

export function SummitArchiveCarousel(){
 const [index,setIndex]=useState(2); const edition=editions[index];
 const move=(step:number)=>setIndex((index+step+editions.length)%editions.length);
 return <div className="summit-carousel" aria-label="Summit editions archive">
  <div className="carousel-tabs" role="tablist" aria-label="Select a Summit edition">{editions.map((item,itemIndex)=><button key={item.year} role="tab" aria-selected={itemIndex===index} className={itemIndex===index?'active':''} onClick={()=>setIndex(itemIndex)}><strong>{item.year}</strong><span>{item.title}</span></button>)}</div>
  <div className="carousel-stage"><div className="carousel-image"><Photo key={edition.image} file={edition.image} alt={itemAlt(edition.title)}/><span className="carousel-count">{String(index+1).padStart(2,'0')} / {String(editions.length).padStart(2,'0')}</span></div><div className="carousel-copy"><span className="carousel-year">{edition.year}</span><h3>{edition.title}</h3><p className="carousel-venue">{edition.venue}</p><p>{edition.description}</p><div className="carousel-actions"><button className="carousel-arrow" onClick={()=>move(-1)} aria-label="Previous edition">←</button><button className="carousel-arrow" onClick={()=>move(1)} aria-label="Next edition">→</button>{edition.communique?<a className="btn gold" href={edition.communique} target="_blank" rel="noreferrer">Read communiqué <Arrow/></a>:<span className="archive-note">Historical communiqué to be added</span>}</div></div></div>
 </div>;
}
function itemAlt(title:string){return 'Group photograph from the '+title}
