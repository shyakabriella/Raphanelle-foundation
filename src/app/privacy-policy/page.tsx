import type { Metadata } from "next";
import InformationPage from "@/components/shared/InformationPage";
export const metadata: Metadata = { title: 'Privacy Policy' };
export default function Page() { return <InformationPage title='Privacy Policy' text='The foundation’s approved privacy policy has not yet been published. Please contact the foundation for information about privacy practices.'/>; }
