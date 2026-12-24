import { createContext, useState } from 'react';
import {
  Text,
  TextInput,
  Pressable,
  View,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native';
import { IconClose, IconEye, IconSearch } from './icons';

export const Session = createContext(null);

export const C = {
  primary: '#0A5C5A',
  primaryDark: '#063B3A',
  primaryBright: '#0F827E',
  primarySoft: '#E6F3F2',
  primaryBorder: '#B8DCDA',
  bg: '#F4F7F7',
  card: '#FFFFFF',
  subtle: '#F8FAFA',
  text: '#0E2424',
  secondary: '#4A6363',
  muted: '#7B9190',
  line: '#E2ECEB',
  lineStrong: '#CBDAD9',
  emerald: '#12805C',
  emeraldSoft: '#E6F5EF',
  emeraldBorder: '#B5DFCE',
  indigo: '#3B5BDB',
  indigoSoft: '#EDF2FF',
  indigoBorder: '#C5D2FB',
  amber: '#B86E00',
  amberSoft: '#FFF4E0',
  amberBorder: '#F5D599',
  danger: '#C9322C',
  dangerSoft: '#FDECEC',
  dangerBorder: '#F5C4C2',
};

export const shadow = {
  sm: Platform.select({
    ios: { shadowColor: '#063B3A', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6 },
    android: { elevation: 2 },
    default: { shadowColor: '#063B3A', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6 },
  }),
  md: Platform.select({
    ios: { shadowColor: '#063B3A', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 16 },
    android: { elevation: 4 },
    default: { shadowColor: '#063B3A', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 16 },
  }),
  lg: Platform.select({
    ios: { shadowColor: '#063B3A', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.14, shadowRadius: 24 },
    android: { elevation: 7 },
    default: { shadowColor: '#063B3A', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.14, shadowRadius: 24 },
  }),
};

export const Screen = ({ children, contentStyle, flush = false }) => (
  <ScrollView
    style={s.screen}
    contentContainerStyle={[
      flush ? s.flushContent : s.screenContent,
      contentStyle,
    ]}
    keyboardShouldPersistTaps="handled"
    showsVerticalScrollIndicator={false}
  >
    {children}
  </ScrollView>
);

export const Card = ({ children, style, accentColor }) => (
  <View style={[s.card, style]}>
    {accentColor ? (
      <View style={[s.cardAccent, { backgroundColor: accentColor }]} />
    ) : null}
    {children}
  </View>
);

export const Title = ({ children, style }) => (
  <Text style={[s.title, style]}>{children}</Text>
);

export const Body = ({ children, style, numberOfLines }) => (
  <Text style={[s.body, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);

export const SectionHeader = ({ title, right, style }) => (
  <View style={[s.sectionRow, style]}>
    <Text style={s.sectionTitle}>{title}</Text>
    {right}
  </View>
);

export const Badge = ({ label, tone = 'teal', dot = false, style }) => {
  const tones = {
    teal: { bg: C.primarySoft, fg: C.primary, border: C.primaryBorder },
    emerald: { bg: C.emeraldSoft, fg: C.emerald, border: C.emeraldBorder },
    indigo: { bg: C.indigoSoft, fg: C.indigo, border: C.indigoBorder },
    amber: { bg: C.amberSoft, fg: C.amber, border: C.amberBorder },
    danger: { bg: C.dangerSoft, fg: C.danger, border: C.dangerBorder },
    muted: { bg: '#EEF2F2', fg: C.secondary, border: C.line },
  };
  const t = tones[tone] || tones.teal;
  return (
    <View style={[s.badge, { backgroundColor: t.bg, borderColor: t.border }, style]}>
      {dot ? <View style={[s.badgeDot, { backgroundColor: t.fg }]} /> : null}
      <Text style={[s.badgeText, { color: t.fg }]}>{label}</Text>
    </View>
  );
};

export const IconBox = ({ children, bg = C.primarySoft, size = 42, radius = 12, style }) => (
  <View style={[{ width: size, height: size, borderRadius: radius, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }, style]}>
    {children}
  </View>
);

export const Divider = ({ style }) => <View style={[s.divider, style]} />;

export const Input = (p) => {
  const [focused, setFocused] = useState(false);
  return (
    <TextInput
      placeholderTextColor={C.muted}
      accessibilityLabel={p.placeholder}
      {...p}
      onFocus={(e) => { setFocused(true); p.onFocus?.(e); }}
      onBlur={(e) => { setFocused(false); p.onBlur?.(e); }}
      style={[
        s.input,
        p.multiline && s.inputMultiline,
        focused && s.inputFocused,
        p.style,
      ]}
    />
  );
};

export const LabeledInput = ({ label, hint, icon, secureTextEntry, style, inputStyle, ...props }) => {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));
  return (
    <View style={[s.fieldWrap, style]}>
      {label ? <Text style={s.fieldLabel}>{label}</Text> : null}
      <View style={[
        s.fieldBox,
        props.multiline && s.fieldBoxMultiline,
        focused && s.inputFocused,
      ]}>
        {icon ? <View style={[s.fieldIcon, props.multiline && { alignSelf: 'flex-start', marginTop: 14 }]}>{icon}</View> : null}
        <TextInput
          placeholderTextColor={C.muted}
          accessibilityLabel={props.placeholder || label}
          {...props}
          secureTextEntry={secureTextEntry ? hidden : false}
          onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
          style={[s.fieldInput, props.multiline && s.fieldInputMultiline, inputStyle]}
        />
        {secureTextEntry ? (
          <Pressable onPress={() => setHidden((v) => !v)} hitSlop={10} style={s.fieldAction}>
            <IconEye size={18} color={focused ? C.primary : C.muted} off={!hidden} />
          </Pressable>
        ) : null}
      </View>
      {hint ? <Text style={s.fieldHint}>{hint}</Text> : null}
    </View>
  );
};

export const SearchInput = ({ value, onChangeText, placeholder }) => {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[s.searchWrap, focused && s.inputFocused]}>
      <IconSearch size={17} color={focused ? C.primary : C.muted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={C.muted}
        accessibilityLabel={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={s.searchInput}
        returnKeyType="search"
      />
      {value?.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={10}
          style={s.searchClear}
          accessibilityLabel="Clear search"
        >
          <IconClose size={12} color={C.secondary} />
        </Pressable>
      ) : null}
    </View>
  );
};

export const Button = ({
  label,
  onPress,
  danger,
  variant,
  icon,
  rightIcon,
  compact = false,
  style,
  textStyle,
}) => {
  const resolved = variant || (danger ? 'danger' : 'primary');
  const vStyle =
    resolved === 'danger' ? s.btnDanger
      : resolved === 'dangerSoft' ? s.btnDangerSoft
        : resolved === 'secondary' ? s.btnSecondary
          : resolved === 'outline' ? s.btnOutline
            : s.btnPrimary;
  const tColor =
    resolved === 'dangerSoft' ? C.danger
      : resolved === 'secondary' || resolved === 'outline' ? C.primary
        : '#FFFFFF';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        s.btn,
        compact && s.btnCompact,
        vStyle,
        pressed && s.btnPressed,
        style,
      ]}
    >
      {icon ? <View style={s.btnIconLeft}>{icon}</View> : null}
      <Text style={[s.btnText, compact && s.btnTextCompact, { color: tColor }, textStyle]}>
        {label}
      </Text>
      {rightIcon ? <View style={s.btnIconRight}>{rightIcon}</View> : null}
    </Pressable>
  );
};

export const SegmentedControl = ({ options, value, onChange, style }) => (
  <View style={[s.segWrap, style]}>
    {options.map((o) => {
      const active = value === o;
      return (
        <Pressable
          key={o}
          onPress={() => onChange(o)}
          style={[s.segItem, active && s.segItemActive]}
        >
          <Text style={[s.segText, active && s.segTextActive]}>{o}</Text>
        </Pressable>
      );
    })}
  </View>
);

export const FilterStrip = ({ label, options, value, onChange, activeTone = 'teal' }) => {
  if (!options?.length) return null;
  const activeBg = activeTone === 'emerald' ? C.emerald : C.primary;
  return (
    <View style={s.stripWrap}>
      {label ? <Text style={s.stripLabel}>{label}</Text> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.stripRow}>
        {options.map((o) => {
          const active = value === o;
          return (
            <Pressable
              key={o}
              onPress={() => onChange(o)}
              style={({ pressed }) => [
                s.pill,
                active && { backgroundColor: activeBg, borderColor: activeBg },
                pressed && { opacity: 0.75 },
              ]}
            >
              <Text style={[s.pillText, active && s.pillTextActive]}>{o}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

export const Chips = ({ options, value, onChange }) => (
  <View style={s.row}>
    {options.map((o) => {
      const active = value === o;
      return (
        <Pressable
          key={o}
          onPress={() => onChange(o)}
          style={({ pressed }) => [
            s.chip,
            active && s.chipActive,
            pressed && { opacity: 0.75 },
          ]}
        >
          <Text style={[s.chipText, active && s.chipTextActive]}>{o}</Text>
        </Pressable>
      );
    })}
  </View>
);

export const EmptyState = ({ icon, title, message, action }) => (
  <View style={s.emptyCard}>
    <View style={s.emptyIconWrap}>{icon}</View>
    <Text style={s.emptyTitle}>{title}</Text>
    {message ? <Text style={s.emptyBody}>{message}</Text> : null}
    {action ? <View style={{ marginTop: 14 }}>{action}</View> : null}
  </View>
);

export const Avatar = ({ name = 'P', size = 58 }) => {
  const parts = (name || 'P').trim().split(/\s+/).filter(Boolean);
  const initials = parts.length >= 2
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    : (parts[0]?.slice(0, 2) || 'P').toUpperCase();
  return (
    <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[s.avatarText, { fontSize: Math.round(size * 0.36) }]}>{initials}</Text>
    </View>
  );
};

export const StatTile = ({ value, label, color = C.primary, bg = C.card }) => (
  <View style={[s.statTile, { backgroundColor: bg }]}>
    <Text style={[s.statValue, { color }]}>{value}</Text>
    <Text style={s.statLabel}>{label}</Text>
  </View>
);

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  screenContent: { padding: 16, paddingBottom: 36 },
  flushContent: { paddingBottom: 36 },

  card: {
    backgroundColor: C.card,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: C.line,
    overflow: 'hidden',
    ...shadow.sm,
  },
  cardAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    color: C.text,
    letterSpacing: -0.2,
    lineHeight: 22,
    marginBottom: 4,
  },
  body: {
    fontSize: 14,
    color: C.secondary,
    lineHeight: 20,
  },

  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: C.text,
    letterSpacing: -0.2,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 99,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  divider: {
    height: 1,
    backgroundColor: C.line,
    marginVertical: 12,
  },

  input: {
    backgroundColor: C.subtle,
    borderWidth: 1.5,
    borderColor: C.line,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    fontSize: 15,
    color: C.text,
  },
  inputMultiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  inputFocused: {
    borderColor: C.primaryBright,
    backgroundColor: C.card,
  },

  fieldWrap: { marginBottom: 14 },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: C.secondary,
    letterSpacing: 0.3,
    marginBottom: 6,
    marginLeft: 2,
  },
  fieldBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.subtle,
    borderWidth: 1.5,
    borderColor: C.line,
    borderRadius: 13,
    paddingHorizontal: 12,
    minHeight: 50,
  },
  fieldBoxMultiline: {
    alignItems: 'flex-start',
    minHeight: 96,
  },
  fieldIcon: {
    marginRight: 10,
    width: 20,
    alignItems: 'center',
  },
  fieldInput: {
    flex: 1,
    fontSize: 15,
    color: C.text,
    paddingVertical: 12,
  },
  fieldInputMultiline: {
    minHeight: 84,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  fieldAction: { paddingLeft: 8, paddingVertical: 6 },
  fieldHint: {
    fontSize: 11.5,
    color: C.muted,
    marginTop: 5,
    marginLeft: 2,
  },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.line,
    paddingHorizontal: 14,
    height: 50,
    ...shadow.sm,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: C.text,
    paddingVertical: 8,
  },
  searchClear: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: C.bg,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  btn: {
    flexDirection: 'row',
    borderRadius: 13,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  btnCompact: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 11,
  },
  btnPrimary: {
    backgroundColor: C.primary,
    ...shadow.sm,
  },
  btnDanger: {
    backgroundColor: C.danger,
  },
  btnDangerSoft: {
    backgroundColor: C.dangerSoft,
    borderWidth: 1,
    borderColor: C.dangerBorder,
  },
  btnSecondary: {
    backgroundColor: C.primarySoft,
    borderWidth: 1,
    borderColor: C.primaryBorder,
  },
  btnOutline: {
    backgroundColor: C.card,
    borderWidth: 1.5,
    borderColor: C.primaryBorder,
  },
  btnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },
  btnIconLeft: { marginRight: 7 },
  btnIconRight: { marginLeft: 7 },
  btnText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
  btnTextCompact: {
    fontSize: 13.5,
  },

  segWrap: {
    flexDirection: 'row',
    backgroundColor: C.bg,
    borderRadius: 13,
    padding: 4,
    borderWidth: 1,
    borderColor: C.line,
  },
  segItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segItemActive: {
    backgroundColor: C.card,
    ...shadow.sm,
  },
  segText: {
    fontSize: 14,
    fontWeight: '600',
    color: C.secondary,
  },
  segTextActive: {
    color: C.primary,
    fontWeight: '700',
  },

  stripWrap: { marginTop: 10 },
  stripLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: C.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 6,
    marginLeft: 2,
  },
  stripRow: {
    paddingRight: 16,
    gap: 7,
  },
  pill: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.lineStrong,
    borderRadius: 99,
    paddingVertical: 7,
    paddingHorizontal: 14,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
    color: C.secondary,
  },
  pillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 6 },
  chip: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.lineStrong,
    borderRadius: 99,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  chipActive: {
    backgroundColor: C.primary,
    borderColor: C.primary,
  },
  chipText: { fontSize: 13, fontWeight: '600', color: C.secondary },
  chipTextActive: { color: '#FFFFFF', fontWeight: '700' },

  emptyCard: {
    backgroundColor: C.card,
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.line,
    marginTop: 10,
    ...shadow.sm,
  },
  emptyIconWrap: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: C.text,
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 13.5,
    color: C.muted,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 260,
  },

  avatar: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  statTile: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.line,
    ...shadow.sm,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: C.muted,
    marginTop: 2,
    letterSpacing: 0.2,
  },
});
