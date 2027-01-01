import { pageMetadata } from "@/lib/site";
import AboutDetail from "@/components/AboutDetail";

export const metadata = pageMetadata({
  title: "Haqqımızda | Quzetti restoranı",
  description:
    "Quzetti restoranı ilə tanış olun: klassik Azərbaycan elementləri ilə müasir dizaynı birləşdirən interyer, qonaqpərvərlik və Bakıdakı məkanımız.",
  path: "/haqqimizda",
});

export default function AboutPage() {
  return <AboutDetail />;
}
