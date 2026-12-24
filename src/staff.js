import { useState, useCallback, useContext } from 'react';
import { Alert, Linking, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { createClient } from '@supabase/supabase-js';
import { supabase, URL, KEY } from './db';
import { Session, Screen, Card, Title, Body, Button, Badge, LabeledInput, SegmentedControl, FilterStrip } from './ui';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIMES = ['09:00', '10:30', '12:00', '14:00', '16:30', '18:00'];
const check = ({ error }) => { if (error) Alert.alert(error.message); return !error; };

function Picks({ all, value, onChange }) {
  const set = value ? value.split(',') : [];
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
      {all.map((o) => <Button key={o} compact label={o} variant={set.includes(o) ? 'primary' : 'outline'}
        onPress={() => onChange(all.filter((x) => (x === o) !== set.includes(x)).join(','))} />)}
    </View>
  );
}

function Service({ item, reload }) {
  const [f, setF] = useState(item);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const save = async () => {
    if (!f.name.trim() || !f.speciality.trim() || !(Number(f.fee) > 0) || !f.days || !f.slots) return Alert.alert('Fill in name, speciality, fee, days and times');
    const { hospitals, id, ...v } = f;
    const row = { ...v, fee: Math.round(Number(f.fee)) };
    if (check(await (id ? supabase.from('services').update(row).eq('id', id) : supabase.from('services').insert(row)))) { Alert.alert('Saved'); setOpen(false); reload(); }
  };
  const createLogin = async () => {
    const mail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(mail) || pw.length < 8 || !/\d/.test(pw) || !/[a-z]/i.test(pw)) return Alert.alert('Enter a valid email and a password of 8+ letters and numbers');
    // separate client, so the admin stays logged in
    const temp = createClient(URL, KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'new-doctor' } });
    const res = await temp.auth.signUp({ email: mail, password: pw, options: { data: { name: f.name } } });
    if (!check(res) || !check(await supabase.rpc('make_doctor', { uid: res.data.user.id, sid: f.id, dname: f.name }))) return;
    reload();
    const text = `Your MediConnect login\nEmail: ${mail}\nTemporary password: ${pw}\nPlease change it after logging in.`;
    Linking.openURL(`mailto:${mail}?subject=MediConnect login&body=${encodeURIComponent(text)}`).catch(() => Alert.alert('Send these to the doctor', text));
  };
  return (
    <Card>
      <Title>{item.name || 'New service'}</Title>
      {!!item.id && <Body>{item.speciality}, LKR {item.fee}, {item.hospitals?.name}{'\n'}{item.days} | {item.slots}</Body>}
      {!!item.id && <Badge label={item.active ? 'Active' : 'Deactivated'} tone={item.active ? 'emerald' : 'danger'} />}
      <Button compact variant="secondary" label={open ? 'Close' : item.id ? 'Edit' : 'Add service'} onPress={() => setOpen(!open)} />
      {open && <>
        {!item.id && <FilterStrip label="Type" options={['Doctor', 'Lab test', 'Package']} value={f.type} onChange={(type) => setF({ ...f, type })} />}
        <LabeledInput label="Name" value={f.name} onChangeText={(name) => setF({ ...f, name })} />
        <LabeledInput label="Speciality" value={f.speciality} onChangeText={(speciality) => setF({ ...f, speciality })} />
        <LabeledInput label="Fee (LKR)" keyboardType="numeric" value={String(f.fee)} onChangeText={(fee) => setF({ ...f, fee })} />
        <Body>Hospital ID: 1 Colombo, 2 Jaffna, 3 Kandy</Body>
        <Picks all={['1', '2', '3']} value={String(f.hospital_id)} onChange={(v) => setF({ ...f, hospital_id: Number(v.split(',').pop()) || 1 })} />
        <Body>Available days</Body>
        <Picks all={DAYS} value={f.days} onChange={(days) => setF({ ...f, days })} />
        <Body>Time slots</Body>
        <Picks all={TIMES} value={f.slots} onChange={(slots) => setF({ ...f, slots })} />
        <Button label="Save" onPress={save} />
        {!!item.id && <Button variant={item.active ? 'dangerSoft' : 'secondary'} label={item.active ? 'Deactivate (cancels upcoming bookings)' : 'Reactivate'}
          onPress={async () => check(await supabase.rpc('set_active', { sid: item.id, state: !item.active })) && reload()} />}
        {item.type === 'Doctor' && !!item.id && !item.doctor_id && <>
          <LabeledInput label="Doctor's email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <LabeledInput label="Temporary password" value={pw} onChangeText={setPw} />
          <Button label="Create and send login" onPress={createLogin} />
        </>}
      </>}
    </Card>
  );
}

export function Staff({ route }) {
  const admin = route.params.role === 'admin';
  const { user } = useContext(Session);
  const tabs = admin ? ['Bookings', 'Services', 'Alerts'] : ['Requests', 'Schedule', 'Alerts'];
  const [tab, setTab] = useState(tabs[0]);
  const [data, setData] = useState({ appts: [], services: [], notes: [] });
  const [pw, setPw] = useState('');
  const load = useCallback(async () => {
    const [a, s, n] = await Promise.all([
      supabase.from('appointments').select('*, services(name), profiles!user_id(name,history)').order('date').order('slot'),
      supabase.from('services').select('*, hospitals(name)').order('id'),
      supabase.from('notifications').select('*').eq('user_id', user.id).order('id', { ascending: false }),
    ]);
    if (check(a) && check(s) && check(n)) setData({ appts: a.data, services: s.data, notes: n.data });
  }, []);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const setStatus = async (id, status) => check(await supabase.from('appointments').update({ status }).eq('id', id)) && load();
  const list = data.appts.filter((a) => tab !== 'Requests' || a.status === 'Pending').filter((a) => tab !== 'Schedule' || a.status !== 'Pending');
  const changePw = async () => {
    if (pw.length < 8 || !/\d/.test(pw) || !/[a-z]/i.test(pw)) return Alert.alert('Use 8+ characters with letters and numbers');
    if (check(await supabase.auth.updateUser({ password: pw, data: { password_changed: true } }))) { setPw(''); Alert.alert('Password changed'); }
  };
  return (
    <Screen>
      <SegmentedControl options={tabs} value={tab} onChange={(t) => { setTab(t); load(); }} />
      {(tab === 'Bookings' || tab === 'Requests' || tab === 'Schedule') && <>
        {!list.length && <Body>Nothing here yet.</Body>}
        {list.map((a) => (
          <Card key={a.id}>
            <Title>{a.profiles?.name}</Title>
            <Body>{a.services?.name}{'\n'}{a.date} at {a.slot}, {a.mode}</Body>
            {!admin && !!a.profiles?.history && <Body>History: {a.profiles.history}</Body>}
            <Badge label={a.status} tone={a.status === 'Confirmed' ? 'emerald' : a.status === 'Pending' ? 'amber' : 'muted'} />
            {a.status === 'Pending' && <><Button compact label="Accept" onPress={() => setStatus(a.id, 'Confirmed')} />
              <Button compact variant="dangerSoft" label="Reject" onPress={() => setStatus(a.id, 'Rejected')} /></>}
            {a.status === 'Confirmed' && <Button compact variant="secondary" label="Mark completed" onPress={() => setStatus(a.id, 'Completed')} />}
            {admin && ['Pending', 'Confirmed'].includes(a.status) && <Button compact variant="dangerSoft" label="Cancel booking" onPress={() => setStatus(a.id, 'Cancelled')} />}
          </Card>
        ))}
      </>}
      {tab === 'Services' && <>
        <Service item={{ type: 'Doctor', name: '', speciality: '', fee: '', hospital_id: 1, days: '', slots: '' }} reload={load} />
        {data.services.map((s) => <Service key={`${s.id}-${s.active}-${s.doctor_id}`} item={s} reload={load} />)}
      </>}
      {tab === 'Alerts' && data.notes.map((n) => <Card key={n.id}><Body>{n.message}</Body></Card>)}
      {!admin && !user.user_metadata?.password_changed && <><LabeledInput label="New password" secureTextEntry value={pw} onChangeText={setPw} /><Button variant="secondary" label="Change password" onPress={changePw} /></>}
      <Button variant="dangerSoft" label="Log out" onPress={() => supabase.auth.signOut()} />
    </Screen>
  );
}
