'use client';
import {useEffect,useRef} from 'react';

declare global { interface Window { turnstile?: { render:(element:HTMLElement,options:{sitekey:string,callback:(token:string)=>void,'expired-callback':()=>void,'error-callback':()=>void})=>void } } }

export function TurnstileField({onToken}:{onToken:(token:string)=>void}){
  const container=useRef<HTMLDivElement>(null);
  const siteKey=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const required=process.env.NEXT_PUBLIC_TURNSTILE_REQUIRED==='true';
  useEffect(()=>{
    if(!siteKey||!container.current)return;
    const render=()=>window.turnstile?.render(container.current!,{sitekey:siteKey,callback:onToken,'expired-callback':()=>onToken(''),'error-callback':()=>onToken('')});
    if(window.turnstile){render();return}
    const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;script.defer=true;script.onload=render;document.head.appendChild(script);
    return()=>{script.remove()};
  },[onToken,siteKey]);
  return siteKey?<div ref={container} className="turnstile-field" aria-label="Security verification"/>:required?<p className="form-error">Security verification is temporarily unavailable.</p>:null;
}
