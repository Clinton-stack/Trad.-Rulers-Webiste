'use client';

import {FormEvent,useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {Amplify} from 'aws-amplify';
import {confirmSignIn,fetchAuthSession,getCurrentUser,signIn,signOut} from 'aws-amplify/auth';

type Interest={id:string;name:string;email:string;title?:string;phone?:string;organisation?:string;state?:string;message:string;createdAt:string;status:'new'|'invited'|'unsubscribed';marketingConsent:boolean};

const CONTACTS_PER_PAGE=10;

const userPoolId=process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID||'';
const clientId=process.env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID||'';
let configured=false;

function configureAuth(){
  if(configured||!userPoolId||!clientId)return;
  Amplify.configure({Auth:{Cognito:{userPoolId,userPoolClientId:clientId,loginWith:{email:true}}}},{ssr:true});
  configured=true;
}

type PasswordFieldProps={label:string;value:string;onChange:(value:string)=>void;autoComplete:string;minLength?:number};

function PasswordField({label,value,onChange,autoComplete,minLength}:PasswordFieldProps){
  const [visible,setVisible]=useState(false);
  return <label>{label}<span className="password-input-wrap"><input type={visible?'text':'password'} value={value} onChange={event=>onChange(event.target.value)} required minLength={minLength} autoComplete={autoComplete}/><button type="button" className="password-toggle" onClick={()=>setVisible(current=>!current)} aria-label={visible?`Hide ${label.toLowerCase()}`:`Show ${label.toLowerCase()}`} title={visible?'Hide password':'Show password'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>{!visible&&<path d="m4 4 16 16"/>}</svg></button></span></label>;
}

export function AdminDashboard(){
  const [authenticated,setAuthenticated]=useState(false);const [checking,setChecking]=useState(true);const [error,setError]=useState('');
  const [username,setUsername]=useState('');const [password,setPassword]=useState('');const [newPassword,setNewPassword]=useState('');const [requiresNewPassword,setRequiresNewPassword]=useState(false);const [busy,setBusy]=useState(false);
  const [items,setItems]=useState<Interest[]>([]);const [selected,setSelected]=useState<string[]>([]);const [filter,setFilter]=useState<'all'|'new'|'invited'|'unsubscribed'>('all');const [stateFilter,setStateFilter]=useState('all');const [query,setQuery]=useState('');const [page,setPage]=useState(1);
  const [subject,setSubject]=useState('Invitation to the National Development Mega-Summit of Traditional Rulers');const [message,setMessage]=useState('The Summit bureau is pleased to share the attached letter with you.');const [attachment,setAttachment]=useState<File|null>(null);const [notice,setNotice]=useState('');
  const attachmentInputRef=useRef<HTMLInputElement>(null);

  const token=useCallback(async()=>{const session=await fetchAuthSession();return session.tokens?.accessToken?.toString()||''},[]);
  const load=useCallback(async()=>{const access=await token();if(!access)throw new Error('Your session has expired');const response=await fetch('/api/admin/interests',{headers:{authorization:`Bearer ${access}`}});const data=await response.json() as {items?:Interest[];error?:string};if(!response.ok)throw new Error(data.error||'Could not load interest records');setItems(data.items||[]);setSelected([]);setPage(1)},[token]);
  useEffect(()=>{
    let active=true;
    async function initialise(){
      configureAuth();
      if(!userPoolId||!clientId){if(active)setChecking(false);return}
      try{
        await getCurrentUser();
        if(!active)return;
        setAuthenticated(true);
        await load();
      }catch{
        if(active)setAuthenticated(false);
      }finally{
        if(active)setChecking(false);
      }
    }
    void initialise();
    return()=>{active=false};
  },[load]);

  async function login(event:FormEvent){
    event.preventDefault();setBusy(true);setError('');
    try{
      const result=await signIn({username,password});
      if(result.nextStep.signInStep==='CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'){
        setRequiresNewPassword(true);
        setPassword('');
        return;
      }
      if(!result.isSignedIn)throw new Error('Complete the Cognito sign-in step before continuing');
      setAuthenticated(true);setPassword('');await load();
    }catch(error){setError(error instanceof Error?error.message:'Sign-in failed')}finally{setBusy(false)}
  }
  async function completeNewPassword(event:FormEvent){
    event.preventDefault();setBusy(true);setError('');
    try{
      const result=await confirmSignIn({challengeResponse:newPassword});
      if(!result.isSignedIn)throw new Error('The new password could not be confirmed');
      setAuthenticated(true);setNewPassword('');setRequiresNewPassword(false);await load();
    }catch(error){setError(error instanceof Error?error.message:'Could not set the new password')}finally{setBusy(false)}
  }
  async function logout(){await signOut();setAuthenticated(false);setItems([]);setSelected([])}
  function toggle(id:string){setSelected(current=>current.includes(id)?current.filter(value=>value!==id):[...current,id])}
  const stateOptions=useMemo(()=>Array.from(new Set(items.map(item=>item.state?.trim()).filter((value):value is string=>Boolean(value)))).sort((left,right)=>left.localeCompare(right)),[items]);
  const visible=useMemo(()=>{const needle=query.trim().toLowerCase();return items.filter(item=>{const statusMatch=filter==='all'?item.status!=='unsubscribed':item.status===filter;const stateMatch=stateFilter==='all'||item.state?.trim()===stateFilter;if(!statusMatch||!stateMatch)return false;if(!needle)return true;return [item.title,item.name,item.email,item.phone,item.organisation,item.state].some(value=>String(value||'').toLowerCase().includes(needle))})},[items,filter,stateFilter,query]);
  const pageCount=Math.max(1,Math.ceil(visible.length/CONTACTS_PER_PAGE));
  const pageItems=useMemo(()=>visible.slice((page-1)*CONTACTS_PER_PAGE,page*CONTACTS_PER_PAGE),[visible,page]);
  useEffect(()=>{setPage(current=>Math.min(current,pageCount))},[pageCount]);
  const selectable=useMemo(()=>visible.filter(item=>item.marketingConsent&&item.status!=='unsubscribed'),[visible]);
  function toggleAll(){const ids=selectable.map(item=>item.id).slice(0,50);const allSelected=ids.length>0&&ids.every(id=>selected.includes(id));setSelected(current=>allSelected?current.filter(id=>!ids.includes(id)):Array.from(new Set([...current,...ids])).slice(0,50))}
  const selectedEligibleCount=useMemo(()=>selected.filter(id=>items.some(item=>item.id===id&&item.marketingConsent&&item.status!=='unsubscribed')).length,[items,selected]);
  function clearAttachment(){setAttachment(null);if(attachmentInputRef.current)attachmentInputRef.current.value=''}
  async function sendInvitations(event:FormEvent){event.preventDefault();if(selectedEligibleCount===0){setError('Select at least one eligible opted-in contact before sending.');return}setBusy(true);setError('');setNotice('');try{const form=new FormData();form.append('interestIds',JSON.stringify(selected));form.append('subject',subject);form.append('message',message);if(attachment)form.append('attachment',attachment);const response=await fetch('/api/admin/invitations',{method:'POST',headers:{authorization:`Bearer ${await token()}`},body:form});const data=await response.json() as {sent?:number;failed?:number;failures?:Array<{email:string;error:string}>;error?:string};if(!response.ok&&response.status!==207)throw new Error(data.error||'Invitation send failed');const details=data.failures?.length?` ${data.failures.map(failure=>`${failure.email}: ${failure.error}`).join(' | ')}`:'';if(data.failed){setError(`${data.failed} invitation(s) failed.${details}`)}setNotice(`${data.sent||0} invitation(s) sent${data.failed?` and ${data.failed} failed`:'.'}`);await load();clearAttachment()}catch(error){setError(error instanceof Error?error.message:'Invitation send failed')}finally{setBusy(false)}}
  if(checking)return <section className="admin-card"><p>Checking administrator access…</p></section>;
  if(!userPoolId||!clientId)return <section className="admin-card admin-setup"><h2>Admin access is not configured</h2><p>The public forms are safe to use, but the dashboard is disabled until the Cognito user pool and client IDs are added to the deployment environment.</p></section>;
  if(!authenticated)return <section className="admin-login-shell"><div className="admin-card admin-login"><span className="admin-kicker">Private workspace</span><h1>NDMSTR ADMIN</h1>{requiresNewPassword?<><p>Your temporary password was accepted. Create a new private password to finish signing in.</p><form onSubmit={completeNewPassword}><PasswordField label="New password" value={newPassword} onChange={setNewPassword} minLength={8} autoComplete="new-password"/><small className="password-help">Minimum 8 characters, with uppercase, lowercase, number and symbol.</small><button className="btn gold" disabled={busy}>{busy?'Saving…':'Set new password'}</button>{error&&<p className="form-error">{error}</p>}</form></>:<><p>Sign in to manage opted-in Summit contacts and invitations.</p><form onSubmit={login}><label>Email<input type="email" value={username} onChange={event=>setUsername(event.target.value)} required autoComplete="username"/></label><PasswordField label="Password" value={password} onChange={setPassword} autoComplete="current-password"/><button className="btn gold" disabled={busy}>{busy?'Signing in…':'Sign in'}</button>{error&&<p className="form-error">{error}</p>}</form></>}</div><div className="admin-login-visual"><img src="/images/hero/hero-rulers-2.JPG" alt="Traditional rulers gathered at the National Development Mega-Summit"/><div className="admin-login-visual-content"><span className="admin-kicker">National unity and development</span><h2>Keep the conversation moving</h2><p>Manage opted-in contacts and share future Summit invitations securely.</p></div></div></section>;
  const allVisibleSelected=selectable.length>0&&selectable.every(item=>selected.includes(item.id));
  const firstVisible=visible.length===0?0:(page-1)*CONTACTS_PER_PAGE+1;
  const lastVisible=Math.min(page*CONTACTS_PER_PAGE,visible.length);
  return <section className="admin-dashboard">
    <div className="admin-heading"><div><span className="admin-kicker">Protected workspace</span><h1>Interest register</h1><p>Search contacts, review consent, and send an invitation to one person, a selection, or every visible opted-in contact.</p></div><button className="btn outline-dark" onClick={logout}>Sign out</button></div>
    <div className="admin-toolbar"><label className="admin-search">Search contacts<input type="search" value={query} onChange={event=>{setQuery(event.target.value);setPage(1)}} placeholder="Name, email, organisation…"/></label><label>Status<select value={filter} onChange={event=>{setFilter(event.target.value as typeof filter);setPage(1)}}><option value="all">All opted-in contacts</option><option value="new">New</option><option value="invited">Already invited</option><option value="unsubscribed">Unsubscribed</option></select></label><label>State<select value={stateFilter} onChange={event=>{setStateFilter(event.target.value);setPage(1)}}><option value="all">All states</option>{stateOptions.map(state=><option key={state} value={state}>{state}</option>)}</select></label><button className="btn outline-dark" onClick={()=>load()}>Refresh</button><button className="btn outline-dark" onClick={toggleAll}>{allVisibleSelected?'Clear visible selection':'Select visible'}</button><span>{selectable.length} eligible · {selectedEligibleCount} selected · max 50 per send</span></div>
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th><span className="sr-only">Select</span></th><th>Person</th><th>Contact</th><th>Organisation</th><th>Phone</th><th>State</th><th>Joined</th><th>Status</th></tr></thead><tbody>{pageItems.map(item=>{const eligible=item.marketingConsent&&item.status!=='unsubscribed';return <tr key={item.id}><td><input type="checkbox" checked={eligible&&selected.includes(item.id)} disabled={!eligible} onChange={()=>toggle(item.id)} aria-label={`Select ${item.name}`}/></td><td><strong>{item.title?`${item.title} `:''}{item.name}</strong><small>{item.message}</small></td><td><a href={`mailto:${item.email}`}>{item.email}</a></td><td>{item.organisation||'—'}</td><td>{item.phone||'—'}</td><td>{item.state||'—'}</td><td>{new Date(item.createdAt).toLocaleDateString('en-NG')}</td><td><span className={`status status-${item.status}`}>{item.status}</span></td></tr>})}{visible.length===0&&<tr><td colSpan={8}>No contacts match this search or filter.</td></tr>}</tbody></table></div>
    <div className="admin-pagination" aria-label="Contact table pagination"><span>Showing {firstVisible}–{lastVisible} of {visible.length} contacts</span><div><button type="button" className="btn outline-dark" onClick={()=>setPage(current=>Math.max(1,current-1))} disabled={page===1}>Previous</button><span aria-live="polite">Page {page} of {pageCount}</span><button type="button" className="btn outline-dark" onClick={()=>setPage(current=>Math.min(pageCount,current+1))} disabled={page===pageCount}>Next</button></div></div>
    <form className="admin-invite" onSubmit={sendInvitations}><div><span className="admin-kicker">Send a future invitation</span><h2>Send a message</h2><p>Send a message to selected contacts, with an optional PDF letter. Each person receives an individual email.</p><p className="admin-selection-note">{selectedEligibleCount?`${selectedEligibleCount} eligible contact(s) selected for this send.`:'Select at least one eligible contact above before sending.'}</p></div><div className="admin-invite-fields"><label>Subject<input value={subject} onChange={event=>setSubject(event.target.value)} required maxLength={180}/></label><label>Message<textarea value={message} onChange={event=>setMessage(event.target.value)} required rows={6} maxLength={10000}/></label><label>PDF letter <span className="admin-file-row"><input ref={attachmentInputRef} type="file" accept="application/pdf" onChange={event=>setAttachment(event.target.files?.[0]||null)}/><button type="button" className="admin-file-clear" onClick={clearAttachment} disabled={!attachment}>Remove file</button></span><small>{attachment?`${attachment.name} · optional attachment`:'Optional attachment — messages can be sent without a file'}</small></label><button className="btn gold" disabled={busy||selectedEligibleCount===0}>{busy?'Sending…':selectedEligibleCount===0?'Select a contact first':'Send invitation ↗'}</button></div></form>{notice&&<p className="form-success">{notice}</p>}{error&&<p className="form-error">{error}</p>}
  </section>;
}
