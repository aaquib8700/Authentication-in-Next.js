import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken"

export function GET(req:NextRequest){
    const headers=req.headers;
    const authorizationHeader=headers["authorization"];
    const decoded=jwt.decode(authorizationHeader,"secret");
    // const userId=1;


    return NextResponse.json({
        avatarURL:"http://images.google.com/cat.png"
    })
}