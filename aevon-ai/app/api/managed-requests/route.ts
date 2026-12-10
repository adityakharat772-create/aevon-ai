import {NextResponse} from "next/server";
import {z} from "zod";
import {requireOrganization} from "@/lib/auth";
const schema=z.object({title:z.string().trim().min(3).max(120),details:z.string().trim().min(10).max(5000)});
export async function POST(req:Request){try{const {supabase,user,organizationId}=await requireOrganization();const body=schema.parse(await req.json());const {data,error}=await supabase.from("managed_requests").insert({organization_id:organizationId,created_by:user.id,title:body.title,details:body.details}).select("id").single();if(error)throw error;return NextResponse.json({id:data.id});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Request failed"},{status:400});}}