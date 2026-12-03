export const site = {
  name: "АМРЕС",
  fullName: "Академска мрежа Републике Србије",
  legalName: "Информационо-комуникациона установа „Академска мрежа Републике Србије – АМРЕС”",
  supportPhone: "+381 11 7158 954",
  phones: ["+381 11 7158 942", "+381 66 8433 107", "+381 11 3370 288"],
  emailGeneral: "kontakt@amres.ac.rs",
  emailHelpdesk: "helpdesk@amres.ac.rs",
  addressLine1: "Булевар краља Александра 90",
  addressLine2: "11111 Београд 17, Србија",
  pib: "107138471",
  mb: "17805142",
  coordinates: { lat: 44.8056, lon: 20.4789 },
  socials: [
    { id: "facebook", label: "Facebook", href: "https://sr-rs.facebook.com/Akademskamreza" },
    { id: "x", label: "X / Twitter", href: "https://twitter.com/akademskamreza" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/akademskamreza" },
  ],
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
