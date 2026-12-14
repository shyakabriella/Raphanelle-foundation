import Link from "next/link";
import { site } from "@/constants/site";

export default function InformationPage({ title, text }: { title: string; text: string }) {
  return <article className="mx-auto min-h-[55vh] max-w-4xl px-5 py-20 sm:px-8 sm:py-28"><p className="text-xs font-bold uppercase tracking-[.2em] text-secondary">Raphanelle Foundation</p><h1 className="mt-4 text-4xl font-semibold tracking-tight text-primary sm:text-5xl">{title}</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600">{text}</p><p className="mt-6 text-sm text-slate-600">For enquiries, email <a className="font-semibold text-primary underline" href={`mailto:${site.email}`}>{site.email}</a>.</p><Link href="/" className="mt-8 inline-flex min-h-11 items-center font-semibold text-primary underline">Return to home</Link></article>;
}
