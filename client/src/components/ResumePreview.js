import ATSResume from "./templates/ATSResume";
import ModernResume from "./templates/ModernResume";
import CreativeResume from "./templates/CreativeResume";
import CorporateResume from "./templates/CorporateResume";
import DeveloperResume from "./templates/DeveloperResume";
import ElegantResume from "./templates/ElegantResume";
import FresherResume from "./templates/FresherResume";
import SidebarResume from "./templates/SidebarResume";
import MinimalResume from "./templates/MinimalResume";
import DarkResume from "./templates/DarkResume";
import GradientResume from "./templates/GradientResume";
import GlassResume from "./templates/GlassResume";
import TimelineResume from "./templates/TimelineResume";

function ResumePreview({
  selectedTemplate,
  form,
  photo,
  primaryColor,
  selectedFont,
  photoSize,
  photoFit,
  photoShape,
}) {

  const props = {
    form,
    photo,
    primaryColor,
    selectedFont,
    photoSize,
    photoFit,
    photoShape,
  };

  switch (selectedTemplate) {

    case "modern":
      return <ModernResume {...props} />;

    case "creative":
      return <CreativeResume {...props} />;

    case "corporate":
      return <CorporateResume {...props} />;

    case "developer":
      return <DeveloperResume {...props} />;

    case "elegant":
      return <ElegantResume {...props} />;

    case "fresher":
      return <FresherResume {...props} />;

    case "sidebar":
      return <SidebarResume {...props} />;

    case "minimal":
      return <MinimalResume {...props} />;

    case "dark":
      return <DarkResume {...props} />;

    case "gradient":
      return <GradientResume {...props} />;

    case "glass":
      return <GlassResume {...props} />;

    case "timeline":
      return <TimelineResume {...props} />;

    default:
      return <ATSResume {...props} />;
  }
}

export default ResumePreview;