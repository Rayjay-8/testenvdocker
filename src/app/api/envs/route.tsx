import { NextResponse } from "next/server"


export const GET = () => {

    return NextResponse.json({
        a: process.env.NEXT_PUBLIC_aa,
        private: process.env.POSTGRESS
    })
}