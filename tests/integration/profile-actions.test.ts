import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

afterAll(() => cleanup("pa-"));

describe("profile row is owner-updatable to pending via basic+cnic", () => {
  it("owner can update their own profile basic fields", async () => {
    const { id, client } = await makeUser("pa-owner@example.com");
    const { error } = await client.from("profiles").update({
      full_name: "Ahmed Raza Zaidi", date_of_birth: "1994-04-12", gender: "male", marital_status: "never_married", city: "Lahore",
    }).eq("id", id);
    expect(error).toBeNull();
    const a = admin();
    const { data } = await a.from("profiles").select("full_name").eq("id", id).single();
    expect(data?.full_name).toBe("Ahmed Raza Zaidi");
  });
});
