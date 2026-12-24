// All pictograms on the site come from Lucide (lucide-react), so they share one stroke style.
import {
  Building2, Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudMoon, CloudRain, CloudSnow, CloudSun,
  Landmark, Leaf, Moon, MountainSnow, Snowflake, Sun, Thermometer, TreePalm,
} from "lucide-react";

const WEATHER = {
  sun: Sun, moon: Moon, "cloud-sun": CloudSun, "cloud-moon": CloudMoon, cloud: Cloud, fog: CloudFog,
  drizzle: CloudDrizzle, rain: CloudRain, snow: CloudSnow, snowflake: Snowflake, storm: CloudLightning, unknown: Thermometer,
};

/** Weather pictogram for an icon key from api/weather.js describe(). Decorative: the label is always shown next to it. */
export function WeatherIcon({ name, size = 18, className = "", strokeWidth = 1.75, style }) {
  const Icon = WEATHER[name] ?? Thermometer;
  return <Icon size={size} strokeWidth={strokeWidth} className={`inline-block shrink-0 ${className}`} style={style} aria-hidden />;
}

export const CATEGORY_ICONS = { beaches: TreePalm, mountains: MountainSnow, culture: Landmark, cities: Building2, nature: Leaf };

export function CategoryIcon({ category, size = 18, className = "", strokeWidth = 1.75, style }) {
  const Icon = CATEGORY_ICONS[category] ?? Leaf;
  return <Icon size={size} strokeWidth={strokeWidth} className={`inline-block shrink-0 ${className}`} style={style} aria-hidden />;
}
