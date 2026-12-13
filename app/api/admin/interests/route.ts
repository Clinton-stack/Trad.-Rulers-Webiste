import {NextResponse} from 'next/server';
import {adminError,requireAdmin} from '../../../../lib/admin-auth';
import {getInterest,listInterests,markInterest} from '../../../../lib/interest-store';

export const runtime='nodejs';

export async function GET(request:Request){
  try{await requireAdmin(request);return NextResponse.json({items:await listInterests()})}
  catch(error){const result=adminError(error);return NextResponse.json({error:result.message},{status:result.status})}
}

export async function PATCH(request:Request){
  try{
    await requireAdmin(request);
    const body=await request.json() as {id?:string;status?:'new'|'invited'|'unsubscribed'};
    if(!body.id||!body.status)return NextResponse.json({error:'A record id and status are required'},{status:400});
    const item=await getInterest(body.id);
    if(!item)return NextResponse.json({error:'Interest record not found'},{status:404});
    await markInterest(body.id,body.status);
    return NextResponse.json({ok:true});
  }catch(error){const result=adminError(error);return NextResponse.json({error:result.message},{status:result.status})}
}
