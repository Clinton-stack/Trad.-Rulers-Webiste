import {NextResponse} from 'next/server';
export async function POST(request:Request){
  const payload=await request.json();
  if(!payload?.name||!payload?.email||!payload?.message)return NextResponse.json({error:'Missing required fields'},{status:400});
  console.info('NDMSTR form submission',{
    kind:payload.kind||'contact',
    title:payload.title||'',
    name:payload.name,
    email:payload.email,
    phone:payload.phone||'',
    organisation:payload.organisation||'',
    state:payload.state||'',
    message:payload.message,
  });
  return NextResponse.json({ok:true});
}
