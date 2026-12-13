'use client';

import {FormEvent,useCallback,useState} from 'react';
import {TurnstileField} from './TurnstileField';

type Props={kind:'contact'|'registration'};

export function InquiryForm({kind}:Props){
  const [sent,setSent]=useState(false);const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [turnstileToken,setTurnstileToken]=useState('');
  const onToken=useCallback((token:string)=>setTurnstileToken(token),[]);const captchaRequired=process.env.NEXT_PUBLIC_TURNSTILE_REQUIRED==='true';const captchaConfigured=Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);const captchaBlocked=captchaRequired?(!captchaConfigured||!turnstileToken):(captchaConfigured&&!turnstileToken);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setBusy(true);setError('');const form=event.currentTarget;const values=Object.fromEntries(new FormData(form));
    try{const endpoint=process.env.NEXT_PUBLIC_FORMS_ENDPOINT||'/api/forms';const response=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind,turnstileToken,...values})});const data=await response.json().catch(()=>({})) as {error?:string};if(!response.ok)throw new Error(data.error||'Your message could not be sent');setSent(true);form.reset()}catch(error){setError(error instanceof Error?error.message:'Your message could not be sent right now. Please try again later.')}finally{setBusy(false)}
  }
  if(sent)return <p className="form-success">Thank you. The Summit secretariat will respond to you.</p>;
  return <form className="inquiry-form" onSubmit={submit}><div className="form-row"><label>Title<input name="title" autoComplete="honorific-prefix" placeholder="e.g. Dr, Chief, Mr, Mrs"/></label><label>Name<input name="name" required autoComplete="name"/></label></div><div className="form-row"><label>Email<input name="email" type="email" required autoComplete="email"/></label><label>Phone <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel"/></label></div>{kind==='registration'&&<div className="form-row"><label>Organisation / palace<input name="organisation"/></label><label>State<input name="state"/></label></div>}<label className="form-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><label>Message<textarea name="message" required rows={5} placeholder={kind==='registration'?'Tell us who you represent and that you would like updates about the 14th edition':'How can the secretariat help?'}/></label><label className="consent-row"><input name="marketingConsent" type="checkbox" value="true" required={kind==='registration'}/><span>{kind==='registration'?'I agree to receive information about future Summit editions and invitations.':'I would like to receive future Summit updates and invitations.'} <a href="/privacy" target="_blank" rel="noreferrer">Read the privacy notice</a>{kind==='registration'&&' (required)'}</span></label><TurnstileField onToken={onToken}/><button className="btn gold" disabled={busy||captchaBlocked}>{busy?'Sending…':kind==='registration'?'Register interest ↗':'Send enquiry ↗'}</button>{error&&<p className="form-error">{error}</p>}</form>
}
