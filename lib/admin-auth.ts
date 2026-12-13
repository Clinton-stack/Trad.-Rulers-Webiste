import {CognitoJwtVerifier} from 'aws-jwt-verify';

type AccessClaims={sub:string;username?:string;scope?:string;['cognito:groups']?:string[]};

const userPoolId=process.env.COGNITO_USER_POOL_ID||'';
const clientId=process.env.COGNITO_USER_POOL_CLIENT_ID||'';
const groupName=process.env.COGNITO_ADMIN_GROUP||'ndmstr-admins';
const verifier=userPoolId&&clientId?CognitoJwtVerifier.create({userPoolId,tokenUse:'access',clientId}):null;

export class AdminAuthError extends Error{status=401}

export async function requireAdmin(request:Request){
  if(!verifier)throw new AdminAuthError('Admin authentication is not configured');
  const header=request.headers.get('authorization')||'';
  const token=header.startsWith('Bearer ')?header.slice(7):'';
  if(!token)throw new AdminAuthError('Authentication required');
  try{
    const claims=await verifier.verify(token) as AccessClaims;
    if(groupName&&!(claims['cognito:groups']||[]).includes(groupName)){
      const error=new AdminAuthError('Admin access required');error.status=403;throw error;
    }
    return claims;
  }catch(error){
    if(error instanceof AdminAuthError)throw error;
    throw new AdminAuthError('Invalid authentication token');
  }
}

export function adminError(error:unknown){
  const status=error instanceof AdminAuthError?error.status:500;
  return {status,message:status===500?'The admin request could not be completed':(error as Error).message};
}
