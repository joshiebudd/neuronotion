import { HubPage } from "../src/romi/components/hub/HubPage";
import { HUB_BY_SLUG } from "../src/romi/hubs/manifest";

// Hub (pillar) page for ADHD clinic owners. All content lives in src/romi/hubs/manifest.js.
export default function AdhdClinicsHub() {
  return <HubPage hub={HUB_BY_SLUG["adhd-clinics"]} />;
}
