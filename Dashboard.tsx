import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
export default function Dashboard() {
  const [reminders, setReminders] = useState([]);
  useEffect(() => {
    supabase.from('reminders').select('*').then(res => setReminders(res.data || []));
  }, []);
  return <div>
    <h1>Dashboard</h1>
    <h2>Upcoming Reminders</h2>
    <ul>{reminders.map(r => <li key={r.id}>{r.title} - {r.date}</li>)}</ul>
  </div>;
}