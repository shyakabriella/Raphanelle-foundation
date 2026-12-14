import type { Metadata } from "next";
import InformationPage from "@/components/shared/InformationPage";
export const metadata: Metadata = { title: 'Become a Volunteer' };
export default function Page() { return <InformationPage title='Become a Volunteer' text='Share your time, knowledge and skills in support of the foundation’s mission and community initiatives. Contact us to discuss potential volunteer involvement.'/>; }
