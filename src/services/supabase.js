import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://lnagkmztnfuervgzgxrz.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxuYWdrbXp0bmZ1ZXJ2Z3pneHJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NTUxODEsImV4cCI6MjA3NjEzMTE4MX0.Yo2npNVDTAnYyPiY-QPnwYlW-lKFUzQdmyfm6tBqxa0";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
