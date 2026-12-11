import {NextResponse} from 'next/server';
import {SESv2Client,SendEmailCommand} from '@aws-sdk/client-sesv2';

export const runtime='nodejs';

const ses=new SESv2Client({region:process.env.SES_REGION||process.env.AWS_REGION||'eu-central-1'});
const recipients=(process.env.FORM_RECIPIENT||'mekarans@yahoo.com,clintonemenari1@gmail.com').split(',').map(value=>value.trim()).filter(Boolean);
const recentRequests=new Map<string,number[]>();
const windowMs=10*60*1000;
const maxRequests=5;

export async function POST(request:Request){
  if(request.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return NextResponse.json({error:'JSON requests only'},{status:415});
  const body=await request.text();
  if(body.length>20000)return NextResponse.json({error:'Request is too large'},{status:413});
  let payload:Record<string,string>;
  try{payload=JSON.parse(body)}catch{return NextResponse.json({error:'Invalid JSON payload'},{status:400});}
  if(!payload?.name||!payload?.email||!payload?.message)return NextResponse.json({error:'Missing required fields'},{status:400});
  if(payload.website)return NextResponse.json({ok:true});
  if(!/^\S+@\S+\.\S+$/.test(payload.email)||payload.name.length>160||payload.message.length>5000)return NextResponse.json({error:'Invalid form values'},{status:400});
  const ip=(request.headers.get('x-forwarded-for')||request.headers.get('x-real-ip')||'unknown').split(',')[0].trim();
  const now=Date.now();
  const requests=(recentRequests.get(ip)||[]).filter(timestamp=>now-timestamp<windowMs);
  if(requests.length>=maxRequests)return NextResponse.json({error:'Too many requests. Please try again later.'},{status:429});
  requests.push(now);recentRequests.set(ip,requests);
  if(process.env.TURNSTILE_SECRET_KEY){
    if(!payload.turnstileToken)return NextResponse.json({error:'Security verification required'},{status:403});
    const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY,response:payload.turnstileToken,remoteip:ip})});
    const result=await verification.json() as {success?:boolean};
    if(!verification.ok||!result.success)return NextResponse.json({error:'Security verification failed'},{status:403});
  }
  const normalised={
    kind:payload.kind||'contact',
    title:payload.title||'',
    name:payload.name,
    email:payload.email,
    phone:payload.phone||'',
    organisation:payload.organisation||'',
    state:payload.state||'',
    message:payload.message,
  };

  if(process.env.SES_FORM_ENABLED!=='true'||!process.env.FORM_SENDER){
    console.error('NDMSTR form delivery is not configured: set SES_FORM_ENABLED=true and FORM_SENDER');
    return NextResponse.json({error:'Email delivery is temporarily unavailable'},{status:503});
  }
  {
    const formType=normalised.kind==='registration'?'Register interest':'Contact enquiry';
    const subject=`NDMSTR ${formType}: ${normalised.title?`${normalised.title} `:''}${normalised.name}`;
    const rows=[
      ['Form',formType],['Title',normalised.title],['Name',normalised.name],['Email',normalised.email],
      ['Phone',normalised.phone],['Organisation / palace',normalised.organisation],['State',normalised.state],['Message',normalised.message],
    ].map(([label,value])=>`<tr><th style="text-align:left;padding:8px 14px 8px 0">${escapeHtml(label)}</th><td style="padding:8px 0">${escapeHtml(value||'Not provided')}</td></tr>`).join('');
    const text=[
      `NDMSTR ${formType}`,`Title: ${normalised.title||'Not provided'}`,`Name: ${normalised.name}`,`Email: ${normalised.email}`,
      `Phone: ${normalised.phone||'Not provided'}`,`Organisation / palace: ${normalised.organisation||'Not provided'}`,
      `State: ${normalised.state||'Not provided'}`,'','Message:',normalised.message,
    ].join('\n');
    const clientEmail=normalised.email;
    try{
      await ses.send(new SendEmailCommand({
        FromEmailAddress:process.env.FORM_SENDER,
        Destination:{ToAddresses:recipients},
        ReplyToAddresses:[clientEmail],
        Content:{Simple:{Subject:{Data:subject,Charset:'UTF-8'},Body:{Text:{Data:text,Charset:'UTF-8'},Html:{Data:`<div style="font-family:Arial,sans-serif;color:#102d22"><h2>${escapeHtml(subject)}</h2><table>${rows}</table></div>`,Charset:'UTF-8'}}}},
      }));
    }catch(error){
      const deliveryError=error as {name?:string;message?:string};
      console.error('NDMSTR form delivery failed',deliveryError.name||'UnknownError',deliveryError.message||'Unknown error');
      return NextResponse.json({error:'Email delivery is temporarily unavailable'},{status:502});
    }
  }
  return NextResponse.json({ok:true});
}

function escapeHtml(value=''){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;')}
