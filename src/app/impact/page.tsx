import type { Metadata } from "next";
import InformationPage from "@/components/shared/InformationPage";
export const metadata: Metadata = { title: 'Our Progress' };
export default function Page() { return <InformationPage title='Our Progress' text='Raphanelle Foundation was registered on 19 November 2026. It has a nationwide mission, six areas of focus and one proposed flagship project. These are scope and development facts, not measured social impact.'/>; }
