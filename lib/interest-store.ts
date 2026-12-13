import {DynamoDBClient} from '@aws-sdk/client-dynamodb';
import {DynamoDBDocumentClient,GetCommand,PutCommand,QueryCommand,ScanCommand,UpdateCommand} from '@aws-sdk/lib-dynamodb';
import {createHmac,randomUUID,timingSafeEqual} from 'node:crypto';

export type InterestStatus='new'|'invited'|'unsubscribed';

export type InterestRecord={
  id:string;
  kind:'contact'|'registration';
  title:string;
  name:string;
  email:string;
  emailNormalized:string;
  phone:string;
  organisation:string;
  state:string;
  message:string;
  marketingConsent:boolean;
  privacyVersion:string;
  consentAt?:string;
  status:InterestStatus;
  createdAt:string;
  updatedAt:string;
  invitedAt?:string;
  lastInviteKey?:string;
};

const region=process.env.AWS_REGION||process.env.SES_REGION||'eu-central-1';
const tableName=()=>process.env.INTEREST_TABLE_NAME||'';
const client=DynamoDBDocumentClient.from(new DynamoDBClient({region}),{marshallOptions:{removeUndefinedValues:true}});

function requireTable(){
  const name=tableName();
  if(!name)throw new Error('INTEREST_TABLE_NAME is not configured');
  return name;
}

export async function saveInterest(input:Omit<InterestRecord,'id'|'emailNormalized'|'status'|'createdAt'|'updatedAt'>){
  const now=new Date().toISOString();
  const record:InterestRecord={...input,id:randomUUID(),emailNormalized:input.email.trim().toLowerCase(),status:'new',createdAt:now,updatedAt:now};
  await client.send(new PutCommand({TableName:requireTable(),Item:record}));
  return record;
}

export async function listInterests(){
  const response=await client.send(new ScanCommand({
    TableName:requireTable(),
    FilterExpression:'#consent = :true',
    ExpressionAttributeNames:{'#consent':'marketingConsent'},
    ExpressionAttributeValues:{':true':true},
  }));
  return ((response.Items||[]) as InterestRecord[]).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
}

export async function getInterest(id:string){
  const response=await client.send(new GetCommand({TableName:requireTable(),Key:{id}}));
  return response.Item as InterestRecord|undefined;
}

export async function markInterest(id:string,status:InterestStatus,extra:Partial<InterestRecord>={}){
  const now=new Date().toISOString();
  const values:Record<string,unknown>={':status':status,':updatedAt':now};
  const names:Record<string,string>={'#status':'status','#updatedAt':'updatedAt'};
  const assignments=['#status = :status','#updatedAt = :updatedAt'];
  if(extra.invitedAt){names['#invitedAt']='invitedAt';values[':invitedAt']=extra.invitedAt;assignments.push('#invitedAt = :invitedAt')}
  if(extra.lastInviteKey){names['#lastInviteKey']='lastInviteKey';values[':lastInviteKey']=extra.lastInviteKey;assignments.push('#lastInviteKey = :lastInviteKey')}
  await client.send(new UpdateCommand({TableName:requireTable(),Key:{id},UpdateExpression:'SET '+assignments.join(', '),ExpressionAttributeNames:names,ExpressionAttributeValues:values}));
}

export async function markEmailUnsubscribed(email:string){
  const normalized=email.trim().toLowerCase();
  const response=await client.send(new QueryCommand({TableName:requireTable(),IndexName:process.env.INTEREST_EMAIL_INDEX_NAME||'EmailIndex',KeyConditionExpression:'emailNormalized = :email',ExpressionAttributeValues:{':email':normalized}}));
  await Promise.all(((response.Items||[]) as InterestRecord[]).map(item=>markInterest(item.id,'unsubscribed')));
  return response.Items?.length||0;
}

export function createUnsubscribeToken(email:string){
  const secret=process.env.INVITE_UNSUBSCRIBE_SECRET;
  if(!secret)throw new Error('INVITE_UNSUBSCRIBE_SECRET is not configured');
  const payload=Buffer.from(JSON.stringify({email:email.trim().toLowerCase()})).toString('base64url');
  const signature=createHmac('sha256',secret).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifyUnsubscribeToken(token:string){
  const secret=process.env.INVITE_UNSUBSCRIBE_SECRET;
  if(!secret)return undefined;
  const [payload,signature]=token.split('.');
  if(!payload||!signature)return undefined;
  const expected=createHmac('sha256',secret).update(payload).digest('base64url');
  const left=Buffer.from(signature);const right=Buffer.from(expected);
  if(left.length!==right.length||!timingSafeEqual(left,right))return undefined;
  try{
    const parsed=JSON.parse(Buffer.from(payload,'base64url').toString('utf8')) as {email?:string};
    return parsed.email;
  }catch{return undefined}
}
