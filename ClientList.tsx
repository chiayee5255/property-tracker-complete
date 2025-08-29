import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
export default function ClientList() {
  const [clients, setClients] = useState([]);
  useEffect(() => { supabase.from('clients').select('*').then(res => setClients(res.data || [])); }, []);
  const addClient = async () => {
    const name = prompt('Client name'); 
    if(name) { await supabase.from('clients').insert({ name }); setClients([...clients,{name}]); }
  };
  return <div>
    <h1>Customer List</h1>
    <button onClick={addClient}>Add Client</button>
    <ul>{clients.map((c,i)=> <li key={i}>{c.name}</li>)}</ul>
  </div>;
}