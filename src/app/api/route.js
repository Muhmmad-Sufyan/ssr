import { NextResponse } from "next/server"
import { users } from "../data/db"

export function  GET(){
    return NextResponse.json({data:users})
}


