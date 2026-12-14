import type { Metadata } from "next";
import InformationPage from "@/components/shared/InformationPage";
export const metadata: Metadata = { title: 'Terms of Use' };
export default function Page() { return <InformationPage title='Terms of Use' text='The foundation’s approved terms of use have not yet been published.'/>; }
