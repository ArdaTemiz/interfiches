import Accueil from "@/components/Accueil";
import { fiches } from "@/content/fiches";

export default function Page() {
  return <Accueil fiches={fiches} />;
}
