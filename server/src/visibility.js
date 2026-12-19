import { Company } from "./models/Company.js";
import { User } from "./models/User.js";

// Jobs the public can see: published, by an approved company whose account is not
// blocked
export const publicJobs = async () => {
  const blocked = await User.find({ role: "company", isBlocked: true }).distinct("_id");
  const companies = await Company.find({
    status: "approved",
    owner: { $nin: blocked },
  }).distinct("_id");
  return { status: "published", company: { $in: companies } };
};

export const PUBLIC_COMPANY = "name website industry location about";
