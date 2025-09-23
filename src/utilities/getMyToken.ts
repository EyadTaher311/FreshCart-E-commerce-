import { decode } from 'next-auth/jwt'
import { cookies } from 'next/dist/server/request/cookies'



export default async function getMyToken(){
    try{
    const decodedToken=(await cookies()).get("next-auth.session-token")?.value ||
    (await cookies()).get("__secure-next-auth.session-token")?.value ;

    if(!decodedToken ) return null
    const  token=await decode ({token:decodedToken, secret :process.env.NEXTAUTH_SECRET! })
   return token?.token 
    }
    catch(err){
          console.error("Failed to decode token:", err)
          return null;
    }
}
 