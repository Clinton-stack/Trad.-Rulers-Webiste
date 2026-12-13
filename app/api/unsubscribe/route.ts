import {NextResponse} from 'next/server';
import {markEmailUnsubscribed,verifyUnsubscribeToken} from '../../../lib/interest-store';

export const runtime='nodejs';

export async function GET(request:Request){
  const token=new URL(request.url).searchParams.get('t')||'';
  if(!verifyUnsubscribeToken(token))return response(page('This link is invalid or has expired.',false),400);
  return response(page('Please confirm that you want to stop future Summit invitations.',false,token,true));
}

export async function POST(request:Request){
  const form=await request.formData();
  const token=String(form.get('t')||'');
  const email=verifyUnsubscribeToken(token);
  if(!email)return response(page('This link is invalid or has expired.',false),400);
  try{
    await markEmailUnsubscribed(email);
    return response(page('You will no longer receive future Summit invitations.',true));
  }catch{return response(page('We could not update your preferences right now. Please contact the Summit bureau.',false),503)}
}

function response(body:string,status=200){return new NextResponse(body,{status,headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'"}})}
function page(message:string,success:boolean,token?:string,confirm=false){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>NDMSTR email preferences</title><style>body{margin:0;background:#f1f7ed;color:#102d22;font-family:Arial,sans-serif;display:grid;place-items:center;min-height:100vh;padding:24px}.card{max-width:560px;background:#fff;padding:42px;border-top:5px solid #e4c675;box-shadow:0 12px 40px #102d2220}h1{font-size:30px;margin:0 0 16px}p{line-height:1.6}.${success?'ok':'error'}{color:${success?'#23633d':'#8a2c20'}}a{color:#23633d;font-weight:700}.confirm{display:inline-block;background:#e4c675;color:#102d22;border:0;padding:14px 18px;font:inherit;font-weight:700;cursor:pointer}</style></head><body><main class="card"><h1>NDMSTR email preferences</h1><p class="${success?'ok':'error'}">${message}</p>${confirm?`<form method="post"><input type="hidden" name="t" value="${escapeHtml(token||'')}"><button class="confirm" type="submit">Confirm unsubscribe</button></form>`:''}<p><a href="https://ndmstr.com">Return to ndmstr.com</a></p></main></body></html>`}
function escapeHtml(value=''){return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;')}
