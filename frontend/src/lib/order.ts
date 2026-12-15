import { z } from "zod";

export const districts =
  "Bagerhat,Bandarban,Barguna,Barishal,Bhola,Bogura,Brahmanbaria,Chandpur,Chapainawabganj,Chattogram,Chuadanga,Cox's Bazar,Cumilla,Dhaka,Dinajpur,Faridpur,Feni,Gaibandha,Gazipur,Gopalganj,Habiganj,Jamalpur,Jashore,Jhalokathi,Jhenaidah,Joypurhat,Khagrachhari,Khulna,Kishoreganj,Kurigram,Kushtia,Lakshmipur,Lalmonirhat,Madaripur,Magura,Manikganj,Meherpur,Moulvibazar,Munshiganj,Mymensingh,Naogaon,Narail,Narayanganj,Narsingdi,Natore,Netrokona,Nilphamari,Noakhali,Pabna,Panchagarh,Patuakhali,Pirojpur,Rajbari,Rajshahi,Rangamati,Rangpur,Satkhira,Shariatpur,Sherpur,Sirajganj,Sunamganj,Sylhet,Tangail,Thakurgaon".split(
    ",",
  );

/** Accepts 01712345678, +8801712345678 and versions with spaces or dashes. */
export const cleanMobile = (value: string) =>
  value.replace(/[\s-]/g, "").replace(/^\+?88(?=01)/, "");

export const mobileSchema = z
  .string()
  .transform(cleanMobile)
  .pipe(z.string().regex(/^01[3-9]\d{8}$/, "Enter an 11-digit mobile number, like 01712 345678."));

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter the full name for the parcel."),
  mobile: mobileSchema,
  district: z.string().refine((d) => districts.includes(d), "Choose a district."),
  area: z.string().trim().min(2, "Enter the area or thana."),
  address: z.string().trim().min(6, "Enter the house, road and any landmark."),
  isGift: z.boolean(),
  giftNote: z.string().trim().max(200, "Keep the note under 200 characters."),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutData = z.output<typeof checkoutSchema>;

export type Order = {
  id: string;
  customer: CheckoutData;
  items: { name: string; variant: string; image: string; qty: number; price: number }[];
  subtotal: number;
  deliveryFee: number;
  deliveryDays: string;
};

const KEY = "shopend.order";
// Session storage, so a name and address don't stay behind on a shared computer.
export const saveOrder = (order: Order) => sessionStorage.setItem(KEY, JSON.stringify(order));
export const readOrder = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Order | null;
  } catch {
    return null;
  }
};
