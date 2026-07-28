import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://teaikrruiuvwmvdfrayu.supabase.co";
const supabasePublishableKey = "sb_publishable_6ThOE6bB6wcJ1lWM0KDXPg_MKKalesf";

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);
