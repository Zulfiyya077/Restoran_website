import { cookies } from "next/headers";
import { defaultLocale, isLocale, type Locale } from "./index";
import { LANG_COOKIE } from "./index";

export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return isLocale(value) ? value : defaultLocale;
}
