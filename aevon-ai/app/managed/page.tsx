import Link from "next/link";
import {redirect} from "next/navigation";
import {requireOrganization} from "@/lib/auth";
import ManagedForm from "./managed-form";
export default async function Managed(){try{await requireOrganization()}catch{redirect("/login")}return <main className="shell"><header className="top"><Link className="brand" href="/dashboard"><span className="mark">A</span>AEVON AI</Link><Link className="pill" href="/dashboard">← Dashboard</Link></header><div className="hero"><div><div className="eyebrow">Managed automation</div><h1>Let us design your AI operations.</h1><p className="sub">Tell us about the process you want to automate. This creates a request in your workspace for your team to review.</p></div></div><div className="card"><ManagedForm/></div></main>}