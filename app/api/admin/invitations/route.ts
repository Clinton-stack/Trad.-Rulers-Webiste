import {NextResponse} from 'next/server';
import {PutObjectCommand,S3Client} from '@aws-sdk/client-s3';
import {adminError,requireAdmin} from '../../../../lib/admin-auth';
import {getInterest,markInterest} from '../../../../lib/interest-store';
import {sendInvitation} from '../../../../lib/invitation-email';
import {randomUUID} from 'node:crypto';

export const runtime='nodejs';

export async function POST(request:Request){
  try{
    await requireAdmin(request);
    const form=await request.formData();
    const rawIds=String(form.get('interestIds')||'');
    const ids=JSON.parse(rawIds) as unknown;
    if(!Array.isArray(ids)||ids.length===0||ids.length>50)return NextResponse.json({error:'Select between 1 and 50 opted-in recipients'},{status:400});
    const subject=String(form.get('subject')||'').trim();const message=String(form.get('message')||'').trim();
    if(!subject||subject.length>180||!message||message.length>10000)return NextResponse.json({error:'A valid subject and message are required'},{status:400});
    const attachment=form.get('attachment');
    let key:string|undefined;
    if(attachment instanceof File&&attachment.size>0){
      if(attachment.type!=='application/pdf'||attachment.size>10*1024*1024)return NextResponse.json({error:'The attachment must be a PDF no larger than 10 MB'},{status:400});
      const bucket=process.env.INVITATION_BUCKET;if(!bucket)return NextResponse.json({error:'Invitation storage is not configured'},{status:503});
      key=`invitations/${new Date().toISOString().slice(0,10)}/${randomUUID()}-${safeFilename(attachment.name)}`;
      const s3=new S3Client({region:process.env.AWS_REGION||process.env.SES_REGION||'eu-central-1'});
      await s3.send(new PutObjectCommand({Bucket:bucket,Key:key,Body:new Uint8Array(await attachment.arrayBuffer()),ContentType:'application/pdf',ServerSideEncryption:'AES256'}));
    }
    const uniqueIds=Array.from(new Set(ids.filter((id):id is string=>typeof id==='string')));
    const items=(await Promise.all(uniqueIds.map(id=>getInterest(id)))).filter((item):item is NonNullable<typeof item>=>Boolean(item&&item.marketingConsent&&item.status!=='unsubscribed'));
    if(items.length===0)return NextResponse.json({error:'No eligible opted-in recipients were selected'},{status:400});
    const results=await Promise.allSettled(items.map(async item=>{await sendInvitation({to:item.email,title:item.title,name:item.name,subject,message,key});await markInterest(item.id,'invited',{invitedAt:new Date().toISOString(),lastInviteKey:key});return item.email}));
    const sent=results.filter(result=>result.status==='fulfilled').map(result=>(result as PromiseFulfilledResult<string>).value);
    const failures=results.flatMap((result,index)=>result.status==='rejected'?[{email:items[index].email,error:publicError(result.reason)}]:[]);
    const failed=failures.length;
    if(failed)console.error('NDMSTR invitation delivery failures',failures);
    return NextResponse.json({ok:failed===0,sent:sent.length,failed,failures},{status:failed?207:200});
  }catch(error){const result=adminError(error);return NextResponse.json({error:result.message},{status:result.status})}
}

function safeFilename(filename:string){return filename.replace(/[^a-zA-Z0-9._-]/g,'-').slice(-120)||'invitation.pdf'}
function publicError(error:unknown){
  const message=error instanceof Error?error.message:'';
  if(/not verified|verification required|Email address.*verified/i.test(message))return 'SES is still in sandbox and this recipient is not individually verified. Verify the address in SES or request production access.';
  if(/access.?denied|not authorized/i.test(message))return 'The website AWS role is not allowed to send invitations through SES.';
  if(message)return message.slice(0,300);
  return 'The email provider rejected this invitation';
}
