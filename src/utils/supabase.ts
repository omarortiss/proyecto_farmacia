import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vuznwvblorgesnrjspqq.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1em53dmJsb3JnZXNucmpzcHFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNzM3MzEsImV4cCI6MjA5MTk0OTczMX0.M149GU3m7UqA1l7OiL46q72_3oT03TNJlP73pmIAfqo";

export const supabase = createClient(supabaseUrl, supabaseKey);