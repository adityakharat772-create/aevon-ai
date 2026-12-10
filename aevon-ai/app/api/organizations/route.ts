import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { z } from "zod";
const schema=z.object({name:z.string().trim().min(2).max(100),industry:z.string().max(100).optional(),service_mode:z.enum(["self_service","managed","both"])});
export async function POST(req:Request){try{const {supabase,user}=await requireUser();const body=schema.parse(await req.json());const {data,error}=await supabase.rpc("create_organization",{org_name:body.name,org_industry:body.industry||"",org_service_mode:body.service_mode});if(error)throw error;return NextResponse.json({organization:data});}catch(e){const msg=e instanceof Error?e.message:"Unknown error";return NextResponse.json({error:msg}, {status:msg==="UNAUTHORIZED"?401:400});}}