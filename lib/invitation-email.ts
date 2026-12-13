import {GetObjectCommand,S3Client} from '@aws-sdk/client-s3';
import {SendEmailCommand,SESv2Client} from '@aws-sdk/client-sesv2';
import {createUnsubscribeToken} from './interest-store';

const region=process.env.AWS_REGION||process.env.SES_REGION||'eu-central-1';
const ses=new SESv2Client({region});
const s3=new S3Client({region});

async function bodyBytes(body:unknown){
  if(!body)return new Uint8Array();
  if(body instanceof Uint8Array)return body;
  if(typeof (body as AsyncIterable<Uint8Array>)[Symbol.asyncIterator]==='function'){
    const chunks:Uint8Array[]=[];
    for await(const chunk of body as AsyncIterable<Uint8Array>)chunks.push(chunk);
    const size=chunks.reduce((total,chunk)=>total+chunk.length,0);const output=new Uint8Array(size);let offset=0;
    for(const chunk of chunks){output.set(chunk,offset);offset+=chunk.length}
    return output;
  }
  return new Uint8Array(await new Response(body as BodyInit).arrayBuffer());
}

function encodeHeader(value:string){return value.replace(/[\r\n]/g,' ').trim()}
function wrapBase64(value:string){return value.match(/.{1,76}/g)?.join('\r\n')||''}
function escapeHtml(value:string){return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;')}

export async function sendInvitation({to,title,name,subject,message,key}:{to:string;title?:string;name:string;subject:string;message:string;key?:string}){
  const bucket=process.env.INVITATION_BUCKET;
  const sender=process.env.FORM_SENDER;
  if(!sender)throw new Error('Invitation sender is not configured');
  let encoded='';let filename='summit-invitation.pdf';
  if(key){
    if(!bucket)throw new Error('Invitation storage is not configured');
    const file=await s3.send(new GetObjectCommand({Bucket:bucket,Key:key}));
    const bytes=await bodyBytes(file.Body);encoded=wrapBase64(Buffer.from(bytes).toString('base64'));filename=key.split('/').pop()||filename;
  }
  const boundary=`ndmstr-${Date.now()}`;
  const unsubscribe=`https://ndmstr.com/api/unsubscribe?t=${encodeURIComponent(createUnsubscribeToken(to))}`;
  const recipientName=[title,name].filter(Boolean).join(' ')||'participant';
  const plain=`Dear ${recipientName},\n\n${message}\n\nYou are receiving this because you asked to receive information about a future National Development Mega-Summit. To stop future invitations: ${unsubscribe}\n`;
  const html=`<div style="font-family:Arial,sans-serif;color:#102d22;line-height:1.55"><p>Dear ${escapeHtml(recipientName)},</p><p>${escapeHtml(message).replaceAll('\n','<br>')}</p><p style="font-size:12px;color:#52735a">You are receiving this because you asked to receive information about a future National Development Mega-Summit. <a href="${unsubscribe}">Stop future invitations</a>.</p></div>`;
  const alternative=[
    '--alt','Content-Type: text/plain; charset="UTF-8"','Content-Transfer-Encoding: 8bit','',plain,'',
    '--alt','Content-Type: text/html; charset="UTF-8"','Content-Transfer-Encoding: 8bit','',html,'',
    '--alt--',
  ];
  const raw=[
    `From: ${encodeHeader(sender)}`,`To: ${encodeHeader(to)}`,`Subject: ${encodeHeader(subject)}`,'MIME-Version: 1.0',key?`Content-Type: multipart/mixed; boundary="${boundary}"`:'Content-Type: multipart/alternative; boundary="alt"','',
    ...(key?[`--${boundary}`,'Content-Type: multipart/alternative; boundary="alt"','',...alternative,'',`--${boundary}`,'Content-Type: application/pdf',`Content-Disposition: attachment; filename="${filename.replace(/["\r\n]/g,'_')}"`,'Content-Transfer-Encoding: base64','',encoded,'',`--${boundary}--`]:alternative),
  ].join('\r\n');
  await ses.send(new SendEmailCommand({FromEmailAddress:sender,Destination:{ToAddresses:[to]},ConfigurationSetName:process.env.SES_CONFIGURATION_SET||undefined,Content:{Raw:{Data:Buffer.from(raw)}}}));
}
