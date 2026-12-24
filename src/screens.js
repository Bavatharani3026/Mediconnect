import { useEffect, useContext, useState, useCallback } from 'react';
import {
  Alert,
  Linking,
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from './db';
import { notify, cancelReminder } from './notify';
import {
  Session,
  C,
  shadow,
  Card,
  Badge,
  IconBox,
  Divider,
  Button,
  LabeledInput,
  SearchInput,
  SegmentedControl,
  FilterStrip,
  EmptyState,
  Avatar,
  StatTile,
  SectionHeader,
} from './ui';
import {
  IconMedicalLogo,
  IconUser,
  IconMail,
  IconLock,
  IconShield,
  IconCross,
  IconFlask,
  IconMapPin,
  IconPhone,
  IconClock,
  IconCalendar,
  IconBuilding,
  IconVideo,
  IconCheck,
  IconChevronRight,
  IconHeart,
  IconAlert,
  IconSparkle,
  IconHelp,
  IconBell,
  IconClipboard,
  IconLogOut,
  IconRefresh,
  IconClose,
  IconSearch,
} from './icons';

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SLOTS = ['09:00', '10:30', '14:00', '16:30'];

const formatFee = (fee) => {
  const n = Number(fee);
  return Number.isFinite(n) ? n.toLocaleString() : fee;
};

const parseIsoParts = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return {
    dayName: DAYS[dt.getDay()],
    dayNum: String(d).padStart(2, '0'),
    month: MONTHS[m - 1] || '',
  };
};

const serviceMeta = (type) => {
  if (type === 'Lab test') {
    return {
      tone: 'indigo',
      bg: C.indigoSoft,
      color: C.indigo,
      icon: <IconFlask size={20} color={C.indigo} />,
    };
  }
  if (type === 'Package') {
    return {
      tone: 'emerald',
      bg: C.emeraldSoft,
      color: C.emerald,
      icon: <IconShield size={20} color={C.emerald} />,
    };
  }
  return {
    tone: 'teal',
    bg: C.primarySoft,
    color: C.primary,
    icon: <IconCross size={18} color={C.primary} />,
  };
};

function HeroBanner({ title, subtitle, right, children, compact = false }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.hero, { paddingTop: insets.top + (compact ? 14 : 18) }, compact && s.heroCompact]}>
      <View style={s.heroGlowOne} />
      <View style={s.heroGlowTwo} />
      <View style={s.heroTopRow}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={s.heroTitle}>{title}</Text>
          {subtitle ? <Text style={s.heroSub}>{subtitle}</Text> : null}
        </View>
        {right}
      </View>
      {children}
    </View>
  );
}

// Reload data each time a screen is shown
function useRows(query, map = (r) => r) {
  const [rows, setRows] = useState([]);
  const load = useCallback(async () => {
    const { data, error } = await query();
    if (error) return Alert.alert('Could not load data', error.message);
    setRows(data.map(map));
  }, []);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  return [rows, load];
}

export function Auth() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState('Log in');
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [pw, setPw] = useState('');
  const submit = async () => {
    const email = login.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) return Alert.alert('Enter a valid email address');
    if (pw.length < 8 || !/\d/.test(pw) || !/[a-z]/i.test(pw)) return Alert.alert('Password needs 8+ characters with letters and numbers');
    if (mode === 'Register' && name.trim().length < 3) return Alert.alert('Enter your full name');
    const { data, error } = mode === 'Register'
      ? await supabase.auth.signUp({ email, password: pw, options: { data: { name: name.trim() } } })
      : await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) return Alert.alert(error.message);
    if (mode === 'Register' && data.session) notify(data.user.id, 'Welcome! Seasonal health check-up offers and vaccination drives are now open.');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: C.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={{ flex: 1, backgroundColor: C.bg }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: Math.max(insets.bottom, 20) + 20 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.authHero, { paddingTop: insets.top + 34 }]}>
          <View style={s.authOrbOne} />
          <View style={s.authOrbTwo} />
          <IconMedicalLogo size={58} />
          <Text style={s.authBrand}>MediConnect</Text>
          <Text style={s.authTagline}>
            Quality healthcare & instant booking{'\n'}across Sri Lanka
          </Text>
        </View>

        <View style={s.authBody}>
          <View style={s.authCard}>
            <SegmentedControl
              options={['Log in', 'Register']}
              value={mode}
              onChange={setMode}
              style={{ marginBottom: 20 }}
            />

            <Text style={s.authCardTitle}>
              {mode === 'Register' ? 'Create patient account' : 'Welcome back'}
            </Text>
            <Text style={s.authCardSub}>
              {mode === 'Register'
                ? 'Book specialists, lab tests & wellness packages.'
                : 'Sign in to manage your appointments.'}
            </Text>

            {mode === 'Register' && (
              <LabeledInput
                label="FULL NAME"
                placeholder="Full name"
                value={name}
                onChangeText={setName}
                icon={<IconUser size={16} color={C.muted} />}
              />
            )}

            <LabeledInput
              label="EMAIL ADDRESS"
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={login}
              onChangeText={setLogin}
              icon={<IconMail size={16} color={C.muted} />}
            />

            <LabeledInput
              label="PASSWORD"
              placeholder="Password"
              secureTextEntry
              value={pw}
              onChangeText={setPw}
              icon={<IconLock size={16} color={C.muted} />}
              hint={mode === 'Register' ? 'Use 8+ characters with letters and numbers' : undefined}
            />

            <Button
              label={mode}
              onPress={submit}
              style={{ marginTop: 10 }}
              rightIcon={<IconChevronRight size={14} color="#FFFFFF" />}
            />
          </View>

          <View style={s.trustRow}>
            <View style={s.trustItem}>
              <IconShield size={15} color={C.emerald} />
              <Text style={s.trustText}>Partner Hospitals</Text>
            </View>
            <View style={s.trustDot} />
            <View style={s.trustItem}>
              <IconClock size={15} color={C.primary} />
              <Text style={s.trustText}>Easy Reminders</Text>
            </View>
            <View style={s.trustDot} />
            <View style={s.trustItem}>
              <IconCheck size={14} color={C.primaryBright} />
              <Text style={s.trustText}>Instant Book</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Browse({ navigation }) {
  const [q, setQ] = useState('');
  const [type, setType] = useState('All');
  const [city, setCity] = useState('All');
  const [spec, setSpec] = useState('All');
  const [day, setDay] = useState('Any');
  const [showFilters, setShowFilters] = useState(false);

  const [rows] = useRows(
    () => supabase.from('services').select('*, hospitals(name,city,phone)').eq('active', true),
    (r) => ({ ...r, hospital: r.hospitals.name, city: r.hospitals.city, phone: r.hospitals.phone }));

  const list = rows.filter((r) =>
    (type === 'All' || r.type === type) && (city === 'All' || r.city === city) && (spec === 'All' || r.speciality === spec) &&
    (day === 'Any' || r.days.includes(day)) && `${r.name} ${r.speciality} ${r.hospital}`.toLowerCase().includes(q.trim().toLowerCase()));

  const hospitalCount = new Set(rows.map((r) => r.hospital)).size;
  const cityCount = new Set(rows.map((r) => r.city)).size;
  const activeExtraCount = (city !== 'All' ? 1 : 0) + (spec !== 'All' ? 1 : 0) + (day !== 'Any' ? 1 : 0);
  const hasAnyFilter = Boolean(q.trim()) || type !== 'All' || activeExtraCount > 0;
  const clearFilters = () => { setQ(''); setType('All'); setCity('All'); setSpec('All'); setDay('Any'); };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <HeroBanner
          title="MediConnect"
          subtitle="Find doctors, lab tests & check-ups"
          right={<IconMedicalLogo size={42} />}
        >
          <View style={s.heroStatsRow}>
            <View style={s.heroStatPill}>
              <Text style={s.heroStatNum}>{rows.length}</Text>
              <Text style={s.heroStatLbl}>Services</Text>
            </View>
            <View style={s.heroStatPill}>
              <Text style={s.heroStatNum}>{hospitalCount}</Text>
              <Text style={s.heroStatLbl}>Partner Hospitals</Text>
            </View>
            <View style={s.heroStatPill}>
              <Text style={s.heroStatNum}>{cityCount}</Text>
              <Text style={s.heroStatLbl}>Cities</Text>
            </View>
          </View>
        </HeroBanner>

        <View style={s.searchFloatWrap}>
          <SearchInput
            placeholder="Search doctor, test or hospital"
            value={q}
            onChangeText={setQ}
          />
        </View>

        <View style={s.bodyPad}>
          <View style={s.typeBarWrap}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingRight: 16 }}>
              {['All', 'Doctor', 'Lab test', 'Package'].map((opt) => {
                const active = type === opt;
                return (
                  <Pressable
                    key={opt}
                    onPress={() => setType(opt)}
                    style={({ pressed }) => [
                      s.typePill,
                      active && s.typePillActive,
                      pressed && { opacity: 0.78 },
                    ]}
                  >
                    <Text style={[s.typePillText, active && s.typePillTextActive]}>{opt}</Text>
                  </Pressable>
                );
              })}
              <Pressable
                onPress={() => setShowFilters((v) => !v)}
                style={[
                  s.filterToggleBtn,
                  (showFilters || activeExtraCount > 0) && s.filterToggleBtnActive,
                ]}
              >
                <Text style={[
                  s.filterToggleText,
                  (showFilters || activeExtraCount > 0) && { color: C.primary },
                ]}>
                  {showFilters ? 'Hide filters' : 'Filters'}{activeExtraCount > 0 ? ` (${activeExtraCount})` : ''}
                </Text>
              </Pressable>
            </ScrollView>
          </View>

          {showFilters && (
            <Card style={s.filterPanel}>
              <FilterStrip
                label="Location"
                options={['All', 'Colombo', 'Jaffna', 'Kandy']}
                value={city}
                onChange={setCity}
              />
              <FilterStrip
                label="Speciality"
                options={['All', ...new Set(rows.map((r) => r.speciality))]}
                value={spec}
                onChange={setSpec}
              />
              <FilterStrip
                label="Available Day"
                options={['Any', ...DAYS]}
                value={day}
                onChange={setDay}
                activeTone="emerald"
              />
            </Card>
          )}

          <SectionHeader
            title={`Available services (${list.length})`}
            style={{ marginTop: 14, marginBottom: 10 }}
            right={hasAnyFilter ? (
              <Pressable onPress={clearFilters} hitSlop={8}>
                <Text style={s.resetLink}>Clear all</Text>
              </Pressable>
            ) : null}
          />

          {!list.length && (
            <EmptyState
              icon={<IconSearch size={24} color={C.primary} />}
              title="No matches found"
              message="Try removing a filter or searching with a different keyword."
              action={hasAnyFilter ? (
                <Button compact variant="secondary" label="Clear filters" onPress={clearFilters} />
              ) : null}
            />
          )}

          {list.map((r) => {
            const meta = serviceMeta(r.type);
            return (
              <Card key={r.id} style={s.serviceCard}>
                <View style={s.serviceTop}>
                  <IconBox bg={meta.bg} size={46} radius={14}>
                    {meta.icon}
                  </IconBox>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <Badge label={r.type || 'Service'} tone={meta.tone} />
                      <Text style={s.feeText}>LKR {formatFee(r.fee)}</Text>
                    </View>
                    <Text style={s.serviceName}>{r.name}</Text>
                    <Text style={s.serviceSpec}>{r.speciality}</Text>
                  </View>
                </View>

                <View style={s.metaRow}>
                  <IconMapPin size={14} color={C.primary} />
                  <Text style={s.metaText}>{r.hospital}, {r.city}</Text>
                </View>
                <View style={[s.metaRow, { marginTop: 5 }]}>
                  <IconPhone size={13} color={C.muted} />
                  <Text style={[s.metaText, { color: C.muted }]}>{r.phone}</Text>
                </View>

                <View style={s.availBox}>
                  <View style={s.daysRow}>
                    {DAYS.map((d) => {
                      const on = r.days?.includes(d);
                      return (
                        <View key={d} style={[s.dayDot, on && s.dayDotOn]}>
                          <Text style={[s.dayDotText, on && s.dayDotTextOn]}>{d.slice(0, 2)}</Text>
                        </View>
                      );
                    })}
                  </View>
                  <View style={s.slotsLine}>
                    <IconClock size={13} color={C.secondary} />
                    <Text style={s.slotsLineText}>{r.slots.split(',').join('  ·  ')}</Text>
                  </View>
                </View>

                <Button
                  label="Book appointment"
                  compact
                  onPress={() => navigation.navigate('Book', { service: r })}
                  rightIcon={<IconChevronRight size={13} color="#FFFFFF" />}
                  style={{ marginTop: 12 }}
                />
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

export function Book({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { user } = useContext(Session);
  const { service, appointment } = route.params;
  const dates = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; })
    .filter((d) => service.days.includes(DAYS[d.getDay()])).map(iso);
  const [date, setDate] = useState(null);
  const [slot, setSlot] = useState(null);
  const [mode, setMode] = useState('In-person');
  const [taken, setTaken] = useState([]);

  const pickDate = async (d) => {
    setDate(d); setSlot(null);
    const { data, error } = await supabase.rpc('taken_slots', { sid: service.id, d });
    if (error) return Alert.alert(error.message);
    setTaken(data);
  };

  const confirm = async () => {
    if (!date || !slot) return Alert.alert('Choose a date and a time');
    const values = { service_id: service.id, date, slot, mode };
    const table = supabase.from('appointments');
    const { data, error } = await (appointment ? table.update(values).eq('id', appointment) : table.insert(values)).select('id').single();
    if (error) return Alert.alert(error.code === '23505' ? 'That time is already booked. Pick another.' : error.message);
    if (appointment) await cancelReminder(data.id);
    const remindAt = new Date(new Date(`${date}T${slot}:00`).getTime() - 2 * 3600 * 1000);
    notify(user.id, `Booking #${data.id} requested: ${service.name}, ${date} at ${slot}`, remindAt);
    Alert.alert(appointment ? 'Reschedule requested' : 'Booking requested. Waiting for approval.');
    navigation.goBack();
  };

  const meta = serviceMeta(service.type);
  const openSlots = service.slots.split(',').filter((t) => !taken.includes(t));
  const modeOptions = service.type === 'Doctor' ? ['In-person', 'Online'] : ['In-person'];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.bg }}
      contentContainerStyle={{ padding: 16, paddingBottom: Math.max(insets.bottom, 20) + 28 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Card style={s.bookHeroCard}>
        <View style={s.serviceTop}>
          <IconBox bg={meta.bg} size={50} radius={14}>
            {meta.icon}
          </IconBox>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Badge label={service.type || 'Service'} tone={meta.tone} />
              {appointment ? <Badge label="Rescheduling" tone="amber" dot /> : null}
            </View>
            <Text style={[s.serviceName, { fontSize: 17 }]}>{service.name}</Text>
            <Text style={s.serviceSpec}>{service.speciality}</Text>
          </View>
        </View>
        {service.hospital ? (
          <>
            <Divider style={{ marginVertical: 12 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={[s.metaRow, { marginTop: 0, flex: 1 }]}>
                <IconMapPin size={14} color={C.primary} />
                <Text style={s.metaText}>{service.hospital}{service.city ? `, ${service.city}` : ''}</Text>
              </View>
              <Text style={s.feeText}>LKR {formatFee(service.fee)}</Text>
            </View>
          </>
        ) : (
          <View style={{ marginTop: 10 }}>
            <Text style={s.feeText}>LKR {formatFee(service.fee)}</Text>
          </View>
        )}
      </Card>

      <Card>
        <View style={s.stepHeader}>
          <View style={s.stepNum}><Text style={s.stepNumText}>1</Text></View>
          <View>
            <Text style={s.stepTitle}>Select a date</Text>
            <Text style={s.stepSub}>Upcoming available clinic days</Text>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingTop: 6, paddingBottom: 2 }}>
          {dates.map((d) => {
            const p = parseIsoParts(d);
            const active = date === d;
            return (
              <Pressable
                key={d}
                onPress={() => pickDate(d)}
                style={({ pressed }) => [
                  s.dateCard,
                  active && s.dateCardActive,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={[s.dateDay, active && s.dateTextActive]}>{p.dayName}</Text>
                <Text style={[s.dateNum, active && s.dateTextActive]}>{p.dayNum}</Text>
                <Text style={[s.dateMon, active && s.dateTextActive]}>{p.month}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </Card>

      <Card>
        <View style={s.stepHeader}>
          <View style={s.stepNum}><Text style={s.stepNumText}>2</Text></View>
          <View>
            <Text style={s.stepTitle}>Select a time slot</Text>
            <Text style={s.stepSub}>{date ? `Open slots for ${date}` : 'Tap a date first to check availability'}</Text>
          </View>
        </View>
        {openSlots.length === 0 ? (
          <View style={s.noSlotsBox}>
            <Text style={s.noSlotsText}>All time slots are booked on this date. Please pick another date.</Text>
          </View>
        ) : (
          <View style={s.slotGrid}>
            {openSlots.map((t) => {
              const active = slot === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setSlot(t)}
                  style={({ pressed }) => [
                    s.slotTile,
                    active && s.slotTileActive,
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <IconClock size={15} color={active ? '#FFFFFF' : C.primary} />
                  <Text style={[s.slotTileText, active && { color: '#FFFFFF' }]}>{t}</Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </Card>

      <Card>
        <View style={s.stepHeader}>
          <View style={s.stepNum}><Text style={s.stepNumText}>3</Text></View>
          <View>
            <Text style={s.stepTitle}>Consultation type</Text>
            <Text style={s.stepSub}>
              {service.type === 'Doctor' ? 'Choose how you prefer to consult' : 'In-person visit required for this service'}
            </Text>
          </View>
        </View>
        <View style={s.modeRow}>
          {modeOptions.map((m) => {
            const active = mode === m;
            const isOnline = m === 'Online';
            return (
              <Pressable
                key={m}
                onPress={() => setMode(m)}
                style={[s.modeCard, active && s.modeCardActive]}
              >
                <IconBox
                  bg={active ? C.primary : C.primarySoft}
                  size={38}
                  radius={12}
                  style={{ marginBottom: 8 }}
                >
                  {isOnline
                    ? <IconVideo size={18} color={active ? '#FFFFFF' : C.primary} />
                    : <IconBuilding size={18} color={active ? '#FFFFFF' : C.primary} />}
                </IconBox>
                <Text style={[s.modeTitle, active && { color: C.primaryDark }]}>{m}</Text>
                <Text style={s.modeSub}>{isOnline ? 'Video consultation' : 'Visit hospital'}</Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card style={s.summaryCard}>
        <Text style={s.summaryLabel}>BOOKING SUMMARY</Text>
        <View style={s.summaryRow}>
          <Text style={s.summaryKey}>Date & time</Text>
          <Text style={s.summaryVal}>{date && slot ? `${date}  ·  ${slot}` : 'Not selected yet'}</Text>
        </View>
        <View style={s.summaryRow}>
          <Text style={s.summaryKey}>Consultation</Text>
          <Text style={s.summaryVal}>{mode}</Text>
        </View>
        <Divider style={{ marginVertical: 10 }} />
        <View style={s.summaryRow}>
          <Text style={[s.summaryKey, { fontWeight: '700', color: C.text }]}>Consultation fee</Text>
          <Text style={[s.feeText, { fontSize: 18 }]}>LKR {formatFee(service.fee)}</Text>
        </View>
        <Button
          label={appointment ? 'Confirm reschedule' : 'Confirm booking'}
          onPress={confirm}
          icon={<IconCheck size={15} color="#FFFFFF" />}
          style={{ marginTop: 14 }}
        />
      </Card>
    </ScrollView>
  );
}

export function Bookings({ navigation }) {
  const { user } = useContext(Session);
  const [rows, load] = useRows(
    () => supabase.from('appointments').select('*, services(*)').eq('user_id', user.id).order('date', { ascending: false }),
    (a) => ({ ...a.services, aid: a.id, date: a.date, slot: a.slot, mode: a.mode, status: a.status }));

  const cancel = (r) => Alert.alert('Cancel this appointment?', r.name, [
    { text: 'Keep it' },
    { text: 'Cancel appointment', style: 'destructive', onPress: async () => {
      const { error } = await supabase.from('appointments').update({ status: 'Cancelled' }).eq('id', r.aid);
      if (error) return Alert.alert(error.message);
      await cancelReminder(r.aid);
      load();
    } },
  ]);

  useEffect(() => {
    rows.filter((r) => r.status === 'Cancelled' || r.status === 'Rejected').forEach((r) => cancelReminder(r.aid));
  }, [rows]);

  const now = new Date();
  const upcomingCount = rows.filter((r) => new Date(`${r.date}T${r.slot}:00`) >= now && ['Pending', 'Confirmed'].includes(r.status)).length;
  const pastCount = rows.filter((r) => new Date(`${r.date}T${r.slot}:00`) < now && r.status === 'Confirmed').length;
  const cancelledCount = rows.filter((r) => r.status === 'Cancelled').length;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <HeroBanner
          compact
          title="My Bookings"
          subtitle="Track, reschedule or cancel appointments"
          right={
            <IconBox bg="rgba(255,255,255,0.16)" size={42} radius={13}>
              <IconCalendar size={20} color="#FFFFFF" />
            </IconBox>
          }
        />

        <View style={s.statsOverlap}>
          <StatTile value={upcomingCount} label="Upcoming" color={C.primary} />
          <StatTile value={pastCount} label="Past" color={C.secondary} />
          <StatTile value={cancelledCount} label="Cancelled" color={C.danger} />
        </View>

        <View style={s.bodyPad}>
          {!rows.length && (
            <EmptyState
              icon={<IconCalendar size={26} color={C.primary} />}
              title="No appointments yet"
              message="Browse doctors, lab tests, and health check-up packages to book your first visit."
              action={
                <Button
                  compact
                  label="Browse services"
                  onPress={() => navigation.navigate('Browse')}
                />
              }
            />
          )}

          {rows.map((r) => {
            const past = new Date(`${r.date}T${r.slot}:00`) < new Date();
            const label = past && r.status === 'Confirmed' ? 'Past' : r.status;
            const tone = label === 'Confirmed' ? 'emerald' : label === 'Pending' ? 'amber' : label === 'Cancelled' || label === 'Rejected' ? 'danger' : 'muted';
            const accent = label === 'Confirmed' ? C.emerald : label === 'Cancelled' ? C.danger : C.muted;
            return (
              <Card key={r.aid} accentColor={accent} style={{ paddingLeft: 18 }}>
                <View style={s.bookingTopRow}>
                  <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                    <Badge label={label} tone={tone} dot />
                    <Badge label={r.mode} tone="teal" />
                  </View>
                  <Text style={s.feeText}>LKR {formatFee(r.fee)}</Text>
                </View>

                <Text style={[s.serviceName, { marginTop: 10 }]}>{r.name}</Text>

                <View style={s.ticketBox}>
                  <View style={s.ticketItem}>
                    <IconCalendar size={14} color={C.primary} />
                    <Text style={s.ticketText}>{r.date}</Text>
                  </View>
                  <View style={s.ticketDivider} />
                  <View style={s.ticketItem}>
                    <IconClock size={14} color={C.primary} />
                    <Text style={s.ticketText}>{r.slot}</Text>
                  </View>
                </View>

                {!past && ['Pending', 'Confirmed'].includes(r.status) && (
                  <View style={s.bookingActions}>
                    <Button
                      compact
                      variant="secondary"
                      label="Reschedule"
                      icon={<IconRefresh size={13} color={C.primary} />}
                      onPress={() => navigation.navigate('Book', { service: r, appointment: r.aid })}
                      style={{ flex: 1, marginTop: 0 }}
                    />
                    <Button
                      compact
                      variant="dangerSoft"
                      label="Cancel"
                      icon={<IconClose size={12} color={C.danger} />}
                      onPress={() => cancel(r)}
                      style={{ flex: 1, marginTop: 0 }}
                    />
                  </View>
                )}
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const alertStyleFor = (msg = '') => {
  const lower = msg.toLowerCase();
  if (lower.includes('confirmed') || lower.includes('booking #')) {
    return { bg: C.primarySoft, icon: <IconCalendar size={18} color={C.primary} />, label: 'BOOKING', tone: 'teal' };
  }
  if (lower.includes('welcome') || lower.includes('offer') || lower.includes('vaccination') || lower.includes('seasonal')) {
    return { bg: C.amberSoft, icon: <IconSparkle size={18} color={C.amber} />, label: 'OFFER', tone: 'amber' };
  }
  return { bg: C.indigoSoft, icon: <IconBell size={18} color={C.indigo} />, label: 'UPDATE', tone: 'indigo' };
};

export function Alerts() {
  const [rows] = useRows(() => supabase.from('notifications').select('*').order('id', { ascending: false }));
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <HeroBanner
          compact
          title="Alerts"
          subtitle="Confirmations, reminders & health offers"
          right={
            <IconBox bg="rgba(255,255,255,0.16)" size={42} radius={13}>
              <IconBell size={20} color="#FFFFFF" />
            </IconBox>
          }
        />

        <View style={[s.bodyPad, { paddingTop: 16 }]}>
          <SectionHeader
            title={`Notifications (${rows.length})`}
            style={{ marginBottom: 12, marginTop: 0 }}
          />

          {!rows.length && (
            <EmptyState
              icon={<IconBell size={25} color={C.primary} />}
              title="All caught up"
              message="Your booking confirmations, reminders, and wellness offers will appear here."
            />
          )}

          {rows.map((n) => {
            const st = alertStyleFor(n.message);
            return (
              <Card key={n.id} style={s.alertCard}>
                <IconBox bg={st.bg} size={42} radius={13}>
                  {st.icon}
                </IconBox>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Badge label={st.label} tone={st.tone} style={{ marginBottom: 6 }} />
                  <Text style={s.alertMessage}>{n.message}</Text>
                  <View style={s.alertTimeRow}>
                    <IconClock size={12} color={C.muted} />
                    <Text style={s.alertTime}>{new Date(n.created_at).toLocaleString()}</Text>
                  </View>
                </View>
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const INFO = [
  ['Wellness tip', 'Aim for at least 150 minutes of moderate activity each week.'],
  ['Dengue awareness', 'Remove standing water. See a doctor promptly if you have a fever.'],
  ['Promotion', 'Seasonal health check-up packages and vaccination drives at partner hospitals.'],
  ['How do I reschedule?', 'Open Bookings and tap Reschedule on an upcoming appointment.'],
  ['How do I cancel?', 'Open Bookings and tap Cancel appointment.'],
];

const infoMeta = (title) => {
  if (title === 'Wellness tip') {
    return { badge: 'WELLNESS', tone: 'emerald', bg: C.emeraldSoft, icon: <IconHeart size={18} color={C.emerald} /> };
  }
  if (title === 'Dengue awareness') {
    return { badge: 'HEALTH ALERT', tone: 'danger', bg: C.dangerSoft, icon: <IconAlert size={18} color={C.danger} /> };
  }
  if (title === 'Promotion') {
    return { badge: 'PROMOTION', tone: 'amber', bg: C.amberSoft, icon: <IconSparkle size={18} color={C.amber} /> };
  }
  return { badge: 'FAQ', tone: 'teal', bg: C.primarySoft, icon: <IconHelp size={18} color={C.primary} /> };
};

export function Support() {
  const tips = INFO.slice(0, 3);
  const faqs = INFO.slice(3);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <HeroBanner
          compact
          title="Health & Support"
          subtitle="Wellness tips, awareness & booking FAQs"
          right={
            <IconBox bg="rgba(255,255,255,0.16)" size={42} radius={13}>
              <IconHeart size={19} color="#FFFFFF" />
            </IconBox>
          }
        />

        <View style={[s.bodyPad, { paddingTop: 16 }]}>
          <SectionHeader title="Wellness & Awareness" style={{ marginTop: 0 }} />
          {tips.map(([t, b]) => {
            const m = infoMeta(t);
            return (
              <Card key={t} style={s.infoCard}>
                <IconBox bg={m.bg} size={44} radius={13}>
                  {m.icon}
                </IconBox>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Badge label={m.badge} tone={m.tone} style={{ marginBottom: 6 }} />
                  <Text style={s.infoTitle}>{t}</Text>
                  <Text style={s.infoBody}>{b}</Text>
                </View>
              </Card>
            );
          })}

          <SectionHeader title="Frequently Asked Questions" style={{ marginTop: 10 }} />
          {faqs.map(([t, b]) => {
            const m = infoMeta(t);
            return (
              <Card key={t} style={s.infoCard}>
                <IconBox bg={m.bg} size={38} radius={11}>
                  {m.icon}
                </IconBox>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={s.infoTitle}>{t}</Text>
                  <Text style={s.infoBody}>{b}</Text>
                </View>
              </Card>
            );
          })}

          <View style={s.supportCta}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <IconBox bg="rgba(255,255,255,0.16)" size={46} radius={14}>
                <IconMail size={20} color="#FFFFFF" />
              </IconBox>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={s.supportCtaTitle}>Need booking assistance?</Text>
                <Text style={s.supportCtaSub}>Our patient care team is happy to help with appointments and inquiries.</Text>
              </View>
            </View>
            <Button
              label="Email support"
              onPress={() => Linking.openURL('mailto:support@mediconnect.example').catch(() => Alert.alert('No email app found'))}
              icon={<IconMail size={15} color={C.primaryDark} />}
              style={{ backgroundColor: '#FFFFFF', marginTop: 4 }}
              textStyle={{ color: C.primaryDark }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export function Profile() {
  const { user } = useContext(Session);
  const [p, setP] = useState({ name: '', dob: '', history: '' });

  useFocusEffect(useCallback(() => {
    supabase.from('profiles').select('name,dob,history').single().then(({ data, error }) => error ? Alert.alert(error.message) : setP(data));
  }, []));

  const save = async () => {
    if (p.name.trim().length < 3) return Alert.alert('Enter your full name');
    const d = new Date(p.dob);
    if (p.dob && (!/^\d{4}-\d{2}-\d{2}$/.test(p.dob) || isNaN(d) || d.toISOString().slice(0, 10) !== p.dob || d > new Date())) return Alert.alert('Enter a real past date as YYYY-MM-DD');
    const { error } = await supabase.from('profiles').update({ name: p.name.trim(), dob: p.dob || null, history: p.history }).eq('id', user.id);
    if (error) return Alert.alert(error.message);
    Alert.alert('Profile saved');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: C.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 36 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <HeroBanner
          title={p.name?.trim() || 'Patient Profile'}
          subtitle={user.email}
          right={<Avatar name={p.name || user.email} size={56} />}
        >
          <View style={s.profileNote}>
            <IconCalendar size={13} color="#CCF2EE" />
            <Text style={s.profileNoteText}>Signed in as {user.email}. Past appointments are under Bookings.</Text>
          </View>
        </HeroBanner>

        <View style={[s.bodyPad, { paddingTop: 16 }]}>
          <Card>
            <SectionHeader title="Personal Details & History" style={{ marginTop: 0, marginBottom: 14 }} />

            <LabeledInput
              label="FULL NAME"
              placeholder="Full name"
              value={p.name}
              onChangeText={(name) => setP({ ...p, name })}
              icon={<IconUser size={16} color={C.muted} />}
            />

            <LabeledInput
              label="DATE OF BIRTH"
              placeholder="Date of birth (YYYY-MM-DD)"
              value={p.dob ?? ''}
              onChangeText={(dob) => setP({ ...p, dob })}
              icon={<IconCalendar size={16} color={C.muted} />}
              hint="Enter as YYYY-MM-DD (e.g., 1998-05-14)"
            />

            <LabeledInput
              label="MEDICAL HISTORY & ALLERGIES"
              placeholder="Medical history, allergies"
              multiline
              value={p.history ?? ''}
              onChangeText={(history) => setP({ ...p, history })}
              icon={<IconClipboard size={16} color={C.muted} />}
            />

            <Button
              label="Save profile"
              onPress={save}
              icon={<IconCheck size={15} color="#FFFFFF" />}
              style={{ marginTop: 4 }}
            />
          </Card>

          <Card style={{ marginTop: 2 }}>
            <Text style={s.accountLabel}>ACCOUNT</Text>
            <Button
              variant="dangerSoft"
              label="Log out"
              onPress={() => supabase.auth.signOut()}
              icon={<IconLogOut size={16} color={C.danger} />}
              style={{ marginTop: 4 }}
            />
          </Card>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  hero: {
    backgroundColor: C.primaryDark,
    paddingHorizontal: 18,
    paddingBottom: 28,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    overflow: 'hidden',
  },
  heroCompact: {
    paddingBottom: 24,
  },
  heroGlowOne: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(79, 209, 197, 0.14)',
    top: -60,
    right: -40,
  },
  heroGlowTwo: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    bottom: -45,
    left: -30,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: 13.5,
    color: '#B8DEDB',
    marginTop: 3,
    fontWeight: '500',
  },
  heroStatsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
    marginBottom: 8,
  },
  heroStatPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: 99,
    paddingVertical: 5,
    paddingHorizontal: 11,
    gap: 5,
  },
  heroStatNum: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12.5,
  },
  heroStatLbl: {
    color: '#CBEAE7',
    fontWeight: '600',
    fontSize: 11.5,
  },

  searchFloatWrap: {
    paddingHorizontal: 16,
    marginTop: -24,
    marginBottom: 12,
  },
  bodyPad: {
    paddingHorizontal: 16,
  },

  authHero: {
    backgroundColor: C.primaryDark,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 56,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
  },
  authOrbOne: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(79, 209, 197, 0.14)',
    top: -60,
    right: -50,
  },
  authOrbTwo: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -40,
    left: -30,
  },
  authBrand: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.6,
    marginTop: 14,
  },
  authTagline: {
    fontSize: 14,
    color: '#BDE2DF',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  authBody: {
    paddingHorizontal: 18,
    marginTop: -34,
  },
  authCard: {
    backgroundColor: C.card,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: C.line,
    ...shadow.lg,
  },
  authCardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: C.text,
    letterSpacing: -0.3,
  },
  authCardSub: {
    fontSize: 13.5,
    color: C.muted,
    marginTop: 3,
    marginBottom: 18,
  },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 22,
    paddingHorizontal: 8,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '600',
    color: C.secondary,
  },
  trustDot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: C.lineStrong,
  },

  typeBarWrap: { marginBottom: 4 },
  typePill: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.lineStrong,
    borderRadius: 99,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  typePillActive: {
    backgroundColor: C.primary,
    borderColor: C.primary,
    ...shadow.sm,
  },
  typePillText: {
    fontSize: 13,
    fontWeight: '600',
    color: C.secondary,
  },
  typePillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  filterToggleBtn: {
    backgroundColor: C.subtle,
    borderWidth: 1,
    borderColor: C.lineStrong,
    borderRadius: 99,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  filterToggleBtnActive: {
    backgroundColor: C.primarySoft,
    borderColor: C.primaryBorder,
  },
  filterToggleText: {
    fontSize: 13,
    fontWeight: '700',
    color: C.secondary,
  },
  filterPanel: {
    marginTop: 8,
    marginBottom: 2,
    paddingTop: 6,
    paddingBottom: 14,
  },
  resetLink: {
    fontSize: 13,
    fontWeight: '700',
    color: C.primary,
  },

  serviceCard: {
    padding: 15,
  },
  serviceTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '800',
    color: C.text,
    letterSpacing: -0.2,
    marginTop: 5,
  },
  serviceSpec: {
    fontSize: 13,
    color: C.secondary,
    fontWeight: '500',
    marginTop: 2,
  },
  feeText: {
    fontSize: 15,
    fontWeight: '800',
    color: C.primaryDark,
    letterSpacing: -0.2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 11,
  },
  metaText: {
    fontSize: 13,
    color: C.secondary,
    fontWeight: '500',
  },
  availBox: {
    backgroundColor: C.subtle,
    borderRadius: 12,
    padding: 10,
    marginTop: 12,
    borderWidth: 1,
    borderColor: C.line,
  },
  daysRow: {
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'space-between',
  },
  dayDot: {
    flex: 1,
    paddingVertical: 4,
    borderRadius: 7,
    backgroundColor: '#EDF2F2',
    alignItems: 'center',
  },
  dayDotOn: {
    backgroundColor: C.primarySoft,
    borderWidth: 1,
    borderColor: C.primaryBorder,
  },
  dayDotText: {
    fontSize: 10,
    fontWeight: '600',
    color: C.muted,
  },
  dayDotTextOn: {
    color: C.primary,
    fontWeight: '800',
  },
  slotsLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  slotsLineText: {
    fontSize: 12,
    color: C.secondary,
    fontWeight: '600',
  },

  bookHeroCard: {
    backgroundColor: C.card,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  stepNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: C.primarySoft,
    borderWidth: 1,
    borderColor: C.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: C.primary,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: C.text,
  },
  stepSub: {
    fontSize: 12,
    color: C.muted,
    marginTop: 1,
  },
  dateCard: {
    width: 64,
    paddingVertical: 11,
    borderRadius: 14,
    backgroundColor: C.subtle,
    borderWidth: 1.5,
    borderColor: C.line,
    alignItems: 'center',
  },
  dateCardActive: {
    backgroundColor: C.primary,
    borderColor: C.primary,
    ...shadow.sm,
  },
  dateDay: {
    fontSize: 11,
    fontWeight: '700',
    color: C.muted,
    textTransform: 'uppercase',
  },
  dateNum: {
    fontSize: 20,
    fontWeight: '800',
    color: C.text,
    marginVertical: 2,
  },
  dateMon: {
    fontSize: 11,
    fontWeight: '600',
    color: C.secondary,
  },
  dateTextActive: {
    color: '#FFFFFF',
  },
  noSlotsBox: {
    backgroundColor: C.amberSoft,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: C.amberBorder,
  },
  noSlotsText: {
    fontSize: 13,
    color: C.amber,
    fontWeight: '600',
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  slotTile: {
    width: '48%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: C.subtle,
    borderWidth: 1.5,
    borderColor: C.line,
  },
  slotTileActive: {
    backgroundColor: C.primary,
    borderColor: C.primary,
    ...shadow.sm,
  },
  slotTileText: {
    fontSize: 15,
    fontWeight: '700',
    color: C.text,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modeCard: {
    flex: 1,
    backgroundColor: C.subtle,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    borderColor: C.line,
    alignItems: 'center',
  },
  modeCardActive: {
    backgroundColor: C.primarySoft,
    borderColor: C.primary,
  },
  modeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: C.text,
  },
  modeSub: {
    fontSize: 11.5,
    color: C.muted,
    marginTop: 2,
  },
  summaryCard: {
    backgroundColor: C.card,
    borderColor: C.primaryBorder,
    borderWidth: 1.5,
  },
  summaryLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  summaryKey: {
    fontSize: 13.5,
    color: C.secondary,
  },
  summaryVal: {
    fontSize: 13.5,
    fontWeight: '700',
    color: C.text,
  },

  statsOverlap: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    marginTop: -16,
    marginBottom: 16,
  },
  bookingTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  ticketBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.subtle,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: C.line,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 12,
  },
  ticketItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  ticketDivider: {
    width: 1,
    height: 18,
    backgroundColor: C.lineStrong,
    marginHorizontal: 8,
  },
  ticketText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: C.text,
  },
  bookingActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },

  alertCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  alertMessage: {
    fontSize: 14,
    color: C.text,
    lineHeight: 20,
    fontWeight: '500',
  },
  alertTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },
  alertTime: {
    fontSize: 12,
    color: C.muted,
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: C.text,
    marginBottom: 3,
  },
  infoBody: {
    fontSize: 13.5,
    color: C.secondary,
    lineHeight: 20,
  },
  supportCta: {
    backgroundColor: C.primaryDark,
    borderRadius: 20,
    padding: 18,
    marginTop: 10,
    ...shadow.md,
  },
  supportCtaTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  supportCtaSub: {
    fontSize: 13,
    color: '#BCE0DD',
    marginTop: 3,
    lineHeight: 18,
  },

  profileNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 11,
    paddingVertical: 8,
    paddingHorizontal: 11,
    marginTop: 14,
  },
  profileNoteText: {
    fontSize: 12,
    color: '#D2EFEC',
    flex: 1,
    lineHeight: 17,
  },
  accountLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: C.muted,
    letterSpacing: 0.7,
    marginBottom: 6,
  },
});
