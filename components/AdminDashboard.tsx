'use client';

import {FormEvent,useCallback,useEffect,useMemo,useState} from 'react';
import {Amplify} from 'aws-amplify';
import {confirmSignIn,fetchAuthSession,getCurrentUser,signIn,signOut} from 'aws-amplify/auth';

type Interest={id:string;name:string;email:string;title?:string;phone?:string;organisation?:string;state?:string;message:string;createdAt:string;status:'new'|'invited'|'unsubscribed';marketingConsent:boolean};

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
  const [items,setItems]=useState<Interest[]>([]);const [selected,setSelected]=useState<string[]>([]);const [filter,setFilter]=useState<'all'|'new'|'invited'>('all');
  const [subject,setSubject]=useState('Invitation to the National Development Mega-Summit of Traditional Rulers');const [message,setMessage]=useState('The Summit bureau is pleased to share the attached letter with you.');const [attachment,setAttachment]=useState<File|null>(null);const [notice,setNotice]=useState('');

  const token=useCallback(async()=>{const session=await fetchAuthSession();return session.tokens?.accessToken?.toString()||''},[]);
  const load=useCallback(async()=>{const access=await token();if(!access)throw new Error('Your session has expired');const response=await fetch('/api/admin/interests',{headers:{authorization:`Bearer ${access}`}});const data=await response.json() as {items?:Interest[];error?:string};if(!response.ok)throw new Error(data.error||'Could not load interest records');setItems(data.items||[]);setSelected([])},[token]);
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
  const visible=useMemo(()=>items.filter(item=>filter==='all'||item.status===filter),[items,filter]);
  function toggleAll(){setSelected(selected.length===visible.length?[]:visible.map(item=>item.id))}
  async function sendInvitations(event:FormEvent){event.preventDefault();if(!attachment||selected.length===0)return;setBusy(true);setError('');setNotice('');try{const form=new FormData();form.append('interestIds',JSON.stringify(selected));form.append('subject',subject);form.append('message',message);form.append('attachment',attachment);const response=await fetch('/api/admin/invitations',{method:'POST',headers:{authorization:`Bearer ${await token()}`},body:form});const data=await response.json() as {sent?:number;failed?:number;error?:string};if(!response.ok&&response.status!==207)throw new Error(data.error||'Invitation send failed');setNotice(`${data.sent||0} invitation(s) sent${data.failed?`; ${data.failed} failed`:'.'}`);await load()}catch(error){setError(error instanceof Error?error.message:'Invitation send failed')}finally{setBusy(false)}}
  if(checking)return <section className="admin-card"><p>Checking administrator access…</p></section>;
  if(!userPoolId||!clientId)return <section className="admin-card admin-setup"><h2>Admin access is not configured</h2><p>The public forms are safe to use, but the dashboard is disabled until the Cognito user pool and client IDs are added to the deployment environment.</p></section>;
  if(!authenticated)return <section className="admin-card admin-login"><h1>NDMSTR ADMIN</h1>{requiresNewPassword?<><p>Your temporary password was accepted. Create a new private password to finish signing in.</p><form onSubmit={completeNewPassword}><PasswordField label="New password" value={newPassword} onChange={setNewPassword} minLength={8} autoComplete="new-password"/><button className="btn gold" disabled={busy}>{busy?'Saving…':'Set new password'}</button>{error&&<p className="form-error">{error}</p>}</form></>:<><p>Sign in to manage opted-in Summit contacts and invitations.</p><form onSubmit={login}><label>Email<input type="email" value={username} onChange={event=>setUsername(event.target.value)} required autoComplete="username"/></label><PasswordField label="Password" value={password} onChange={setPassword} autoComplete="current-password"/><button className="btn gold" disabled={busy}>{busy?'Signing in…':'Sign in'}</button>{error&&<p className="form-error">{error}</p>}</form></>}</section>;
  return <section className="admin-dashboard"><div className="admin-heading"><div><span className="admin-kicker">Protected workspace</span><h1>Interest register</h1><p>Only people who opted in to future Summit updates appear here.</p></div><button className="btn outline-dark" onClick={logout}>Sign out</button></div><div className="admin-toolbar"><label>Show<select value={filter} onChange={event=>setFilter(event.target.value as typeof filter)}><option value="all">All opted-in contacts</option><option value="new">New</option><option value="invited">Already invited</option></select></label><button className="btn outline-dark" onClick={()=>load()}>Refresh</button><button className="btn outline-dark" onClick={toggleAll}>{selected.length===visible.length&&visible.length?'Clear selection':'Select visible'}</button><span>{selected.length} selected · {visible.length} visible</span></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th><span className="sr-only">Select</span></th><th>Person</th><th>Contact</th><th>Organisation</th><th>Joined</th><th>Status</th></tr></thead><tbody>{visible.map(item=><tr key={item.id}><td><input type="checkbox" checked={selected.includes(item.id)} onChange={()=>toggle(item.id)} aria-label={`Select ${item.name}`}/></td><td><strong>{item.title?`${item.title} `:''}{item.name}</strong><small>{item.message}</small></td><td><a href={`mailto:${item.email}`}>{item.email}</a>{item.phone&&<small>{item.phone}</small>}</td><td>{item.organisation||'—'}{item.state&&<small>{item.state}</small>}</td><td>{new Date(item.createdAt).toLocaleDateString('en-NG')}</td><td><span className={`status status-${item.status}`}>{item.status}</span></td></tr>)}{visible.length===0&&<tr><td colSpan={6}>No opted-in contacts match this filter.</td></tr>}</tbody></table></div><form className="admin-invite" onSubmit={sendInvitations}><div><span className="admin-kicker">Send a future invitation</span><h2>Attach a letter</h2><p>Each selected person receives an individual email. Their addresses are never exposed to other recipients.</p></div><div className="admin-invite-fields"><label>Subject<input value={subject} onChange={event=>setSubject(event.target.value)} required maxLength={180}/></label><label>Message<textarea value={message} onChange={event=>setMessage(event.target.value)} required rows={6} maxLength={10000}/></label><label>PDF letter<input type="file" accept="application/pdf" onChange={event=>setAttachment(event.target.files?.[0]||null)} required/><small>Private S3 storage · maximum 10 MB</small></label><button className="btn gold" disabled={busy||selected.length===0||!attachment}>{busy?'Sending…':'Send invitation ↗'}</button></div></form>{notice&&<p className="form-success">{notice}</p>}{error&&<p className="form-error">{error}</p>}</section>;
}
