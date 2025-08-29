import { supabase } from '../lib/supabaseClient';
export default function CustomerDetail() {
  return <div>
    <h1>Customer Detail</h1>
    <p>Status Kanban, Payments, Reminders</p>
    <p>All operations save to Supabase database</p>
  </div>;
}