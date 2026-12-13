import {NextResponse} from 'next/server';
import {markEmailUnsubscribed,verifyUnsubscribeToken} from '../../../lib/interest-store';

export const runtime='nodejs';

export async function GET(request:Request){
  const token=new URL(request.url).searchParams.get('t')||'';
  const email=verifyUnsubscribeToken(token);
  if(!email)return new NextResponse(page('This link is invalid or has expired.',false),{status:400,headers:{'content-type':'text/html;charset=utf-8'}});
  try{await markEmailUnsubscribed(email);return new NextResponse(page('You will no longer receive future Summit invitations.',true),{headers:{'content-type':'text/html;charset=utf-8'}})}
  catch{ return new NextResponse(page('We could not update your preferences right now. Please contact the Summit bureau.',false),{status:503,headers:{'content-type':'text/html;charset=utf-8'}})}
}

function page(message:string,success:boolean){return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>NDMSTR email preferences</title><style>body{margin:0;background:#f1f7ed;color:#102d22;font-family:Arial,sans-serif;display:grid;place-items:center;min-height:100vh;padding:24px}.card{max-width:560px;background:#fff;padding:42px;border-top:5px solid #e4c675;box-shadow:0 12px 40px #102d2220}h1{font-size:30px;margin:0 0 16px}p{line-height:1.6}.${success?'ok':'error'}{color:${success?'#23633d':'#8a2c20'}}a{color:#23633d;font-weight:700}</style></head><body><main class="card"><h1>NDMSTR email preferences</h1><p class="${success?'ok':'error'}">${message}</p><p><a href="https://ndmstr.com">Return to ndmstr.com</a></p></main></body></html>`}
