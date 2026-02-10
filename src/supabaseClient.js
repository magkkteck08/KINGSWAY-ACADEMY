import { createClient } from '@supabase/supabase-js';

// REPLACE 'https://...' WITH YOUR REAL SUPABASE URL
const supabaseUrl = 'https://xvkuwcwhmtlobldmbrdi.supabase.co'; 

// REPLACE 'eyJ...' WITH YOUR REAL ANON KEY
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2a3V3Y3dobXRsb2JsZG1icmRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3MjY5MzAsImV4cCI6MjA4NjMwMjkzMH0.ozQwX17QMrtL2YMEIU7zdt6PFmGFgqOuP7OZQ6YlJ9w';

export const supabase = createClient(supabaseUrl, supabaseKey);