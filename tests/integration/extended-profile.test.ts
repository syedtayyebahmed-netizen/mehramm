import { describe, it, expect, afterAll } from "vitest";
import { admin, makeUser, cleanup } from "./setup";

afterAll(() => cleanup("ext-"));

describe("extended profile columns + masked view", () => {
  it("a member can save family + preference fields on their own row", async () => {
    const { id, client } = await makeUser("ext-owner@example.com");
    const { error } = await client.from("profiles").update({
      father_name: "Syed Iftikhar", sect: "Shia", education: "Bachelor's", profession: "Engineer",
      sub_lineage: "Zaidi", family_intro: "A Syed family.", pref_looking_for: "female",
      pref_age_min: 24, pref_age_max: 33, pref_cities: ["Karachi", "Lahore"],
    }).eq("id", id);
    expect(error).toBeNull();
  });
  it("the masked view exposes family criteria but NOT father_name or preferences", async () => {
    const { id } = await makeUser("ext-verified@example.com");
    const a = admin();
    await a.from("profiles").update({
      full_name: "Sana Zaidi", date_of_birth: "1996-04-12", gender: "female", city: "Lahore",
      sect: "Shia", education: "Master's", profession: "Teacher", sub_lineage: "Zaidi",
      family_intro: "A Syed family from Lahore.", father_name: "Syed Iftikhar",
      pref_looking_for: "male", status: "verified",
    }).eq("id", id);
    const other = await makeUser("ext-other@example.com");
    const { data } = await other.client.from("public_profiles").select("*").eq("id", id).single();
    expect(data?.sect).toBe("Shia");
    expect(data?.education).toBe("Master's");
    expect(data?.profession).toBe("Teacher");
    expect(data?.sub_lineage).toBe("Zaidi");
    expect(data?.family_intro).toBe("A Syed family from Lahore.");
    expect(data).not.toHaveProperty("father_name");
    expect(data).not.toHaveProperty("pref_looking_for");
  });
});
