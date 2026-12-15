"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Banknote } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Art } from "@/components/art";
import { EmptyCart } from "@/components/empty-cart";
import { Field } from "@/components/field";
import { useAccount, type User } from "@/lib/account";
import { cart, useCart, useReady } from "@/lib/cart";
import {
  checkoutSchema,
  districts,
  saveOrder,
  type CheckoutData,
  type CheckoutInput,
} from "@/lib/order";
import { deliveryFor, money, productImage } from "@/lib/shop";
import { toast } from "@/lib/toast";

const blank: CheckoutInput = {
  name: "",
  mobile: "",
  district: "",
  area: "",
  address: "",
  isGift: false,
  giftNote: "",
};

export function CheckoutForm() {
  const user = useAccount();
  // A new form for each person, so logging out also clears their details.
  return <Form key={user?.email ?? ""} user={user} />;
}

function Form({ user }: { user: User | null }) {
  const ready = useReady();
  const router = useRouter();
  const { items, subtotal } = useCart();
  const [placed, setPlaced] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CheckoutInput, unknown, CheckoutData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { ...blank, name: user?.name ?? "", mobile: user?.mobile ?? "" },
  });
  const [district, isGift] = useWatch({ control, name: ["district", "isGift"] });
  const shipping = district ? deliveryFor(district) : undefined;
  const total = subtotal + (shipping?.fee ?? 0);

  if (!ready || placed)
    return (
      <div className="mt-8 h-96 rounded-lg bg-soft" role="status" aria-label="Loading checkout" />
    );
  if (!items.length) return <EmptyCart />;

  function place(customer: CheckoutData) {
    const chosen = deliveryFor(customer.district);
    try {
      saveOrder({
        id: `SAMPLE-${crypto.getRandomValues(new Uint16Array(1))[0].toString().padStart(5, "0")}`,
        customer,
        items: items.map((i) => ({
          name: i.product.name,
          variant: i.variant.name,
          image: productImage(i.variant),
          qty: i.qty,
          price: i.product.price,
        })),
        subtotal,
        deliveryFee: chosen.fee,
        deliveryDays: chosen.days,
      });
    } catch {
      toast("Your browser blocked saving the order. Allow site data and try again.");
      return;
    }
    setPlaced(true);
    cart.clear();
    router.push("/order");
  }

  const field = (name: keyof CheckoutInput) => ({
    ...register(name),
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(place)}
      className="mt-6 grid gap-10 lg:grid-cols-[1fr_24rem]"
    >
      <div className="max-w-2xl space-y-10">
        <section aria-labelledby="where-title">
          <h2 id="where-title" className="text-xl">
            Where should it go?
          </h2>
          {!user && (
            <p className="mt-1 text-muted">
              No account needed. Have one?{" "}
              <Link href="/login?next=/checkout" className="link text-ink">
                Log in
              </Link>
            </p>
          )}
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name?.message}>
              <input {...field("name")} autoComplete="name" className="field" />
            </Field>
            <Field
              id="mobile"
              label="Mobile number"
              hint="The courier will call this number."
              error={errors.mobile?.message}
            >
              <input
                {...field("mobile")}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="01712 345678"
                className="field"
              />
            </Field>
            <Field id="district" label="District" error={errors.district?.message}>
              <select {...field("district")} autoComplete="address-level1" className="field">
                <option value="">Choose a district</option>
                {districts.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </Field>
            <Field id="area" label="Area or thana" error={errors.area?.message}>
              <input {...field("area")} autoComplete="address-level2" className="field" />
            </Field>
            <div className="sm:col-span-2">
              <Field
                id="address"
                label="Address"
                hint="House, road and a landmark if it helps."
                error={errors.address?.message}
              >
                <textarea
                  {...field("address")}
                  rows={3}
                  autoComplete="street-address"
                  className="field"
                />
              </Field>
            </div>
          </div>
        </section>

        <section aria-labelledby="gift-title">
          <h2 id="gift-title" className="text-xl">
            Is it a gift?
          </h2>
          <label className="mt-2 flex min-h-12 items-center gap-3">
            <input type="checkbox" {...register("isGift")} className="size-6 accent-brand" />
            Yes, add a note to the parcel
          </label>
          {isGift && (
            <div className="mt-3 space-y-4">
              <Field id="giftNote" label="Your note" error={errors.giftNote?.message}>
                <textarea
                  {...field("giftNote")}
                  rows={3}
                  maxLength={200}
                  placeholder="Eid Mubarak! Thinking of you."
                  className="field"
                />
              </Field>
              <p className="rounded-lg border border-line bg-soft p-4">
                <strong>Send this to your own address.</strong> With cash on delivery, whoever opens
                the door pays the courier. If it goes straight to the person, they&apos;ll be asked
                to pay for their own gift.
              </p>
            </div>
          )}
        </section>

        <section aria-labelledby="pay-title">
          <h2 id="pay-title" className="text-xl">
            How you&apos;ll pay
          </h2>
          <div className="mt-3 flex items-center gap-4 rounded-lg border border-ink p-4">
            <Banknote className="size-8 shrink-0 stroke-[1.5]" aria-hidden="true" />
            <p>
              <span className="block font-semibold">Cash on delivery</span>
              Pay the courier when your parcel arrives.
            </p>
          </div>
        </section>
      </div>

      <section
        aria-labelledby="summary-title"
        className="self-start rounded-lg bg-soft p-6 lg:sticky lg:top-36"
      >
        <h2 id="summary-title" className="text-xl">
          Your order
        </h2>
        <ul className="mt-4 space-y-3">
          {items.map((i) => (
            <li key={`${i.slug}-${i.variantId}`} className="flex items-center gap-3">
              <span className="size-14 shrink-0 overflow-hidden rounded">
                <Art src={productImage(i.variant)} alt="" sizes="56px" />
              </span>
              <span className="flex-1 leading-snug">
                {i.qty} × {i.product.name}
                <span className="text-muted"> ({i.variant.name})</span>
              </span>
              <span>{money(i.product.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-1 border-t border-line pt-4" aria-live="polite">
          <p className="flex justify-between gap-4">
            <span>Delivery</span>
            <span className={shipping ? "" : "text-muted"}>
              {shipping ? money(shipping.fee) : "Choose a district"}
            </span>
          </p>
          {shipping && <p className="text-sm text-muted">Arrives in {shipping.days}</p>}
          <p className="flex justify-between gap-4 pt-2 text-xl font-semibold">
            <span>{shipping ? "Total in cash" : "Total before delivery"}</span>
            <span>{money(total)}</span>
          </p>
        </div>
        <button type="submit" className="btn btn-primary mt-5 min-h-12 w-full">
          Place order
        </button>
        <p className="mt-3 text-sm text-muted">
          Preview shop: this doesn&apos;t send a real order, and your details stay in this browser
          tab.
        </p>
      </section>
    </form>
  );
}
