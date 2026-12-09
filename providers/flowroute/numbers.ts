import { flowrouteRequest } from "./client";

export async function purchaseFlowrouteNumber(
  phoneNumber: string
) {
  const number = phoneNumber.replace(/^\+/, "");

  if (!/^1\d{10}$/.test(number)) {
    throw new Error("Invalid NANP telephone number");
  }

  return flowrouteRequest(`/numbers/${number}`, {
    method: "POST",
  });
}