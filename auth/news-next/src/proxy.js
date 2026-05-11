import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function proxy(requst){
    // console.log(request,"request");

    // const isLoggedIn = false;
    const session = await auth.api.getSession({
        headers:await headers(),
    });
    console.log(session, "session");

    if(session){
        return NextResponse.next();
    }

    
    return NextResponse.redirect(new URL("/login", requst.url));
}
export const config ={
    matcher: ["/career"],
}