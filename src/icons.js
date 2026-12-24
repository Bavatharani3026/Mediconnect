import { View } from 'react-native';

/**
 * Pure React Native crisp geometric icon set.
 * Zero external dependencies — renders identically on iOS, Android, and Web.
 */

export function IconMedicalLogo({ size = 44, color = '#FFFFFF', accent = '#4FD1C5' }) {
  const r = Math.round(size * 0.28);
  const arm = Math.round(size * 0.19);
  const len = Math.round(size * 0.5);
  return (
    <View style={{ width: size, height: size, borderRadius: r, backgroundColor: 'rgba(255,255,255,0.14)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.28)', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: len, height: arm, borderRadius: arm / 2, backgroundColor: color, position: 'absolute' }} />
      <View style={{ width: arm, height: len, borderRadius: arm / 2, backgroundColor: color, position: 'absolute' }} />
      <View style={{ width: Math.max(4, arm * 0.45), height: Math.max(4, arm * 0.45), borderRadius: 99, backgroundColor: accent, position: 'absolute' }} />
    </View>
  );
}

export function IconSearch({ size = 18, color = '#4A6363' }) {
  const ring = Math.round(size * 0.68);
  const stroke = Math.max(1.8, size * 0.11);
  return (
    <View style={{ width: size, height: size, position: 'relative' }}>
      <View style={{ width: ring, height: ring, borderRadius: ring / 2, borderWidth: stroke, borderColor: color, position: 'absolute', top: 0, left: 0 }} />
      <View style={{ width: size * 0.34, height: stroke, borderRadius: stroke, backgroundColor: color, position: 'absolute', bottom: size * 0.12, right: 0, transform: [{ rotate: '45deg' }] }} />
    </View>
  );
}

export function IconClose({ size = 16, color = '#4A6363' }) {
  const bar = size * 0.78;
  const stroke = Math.max(1.8, size * 0.12);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: bar, height: stroke, borderRadius: stroke, backgroundColor: color, position: 'absolute', transform: [{ rotate: '45deg' }] }} />
      <View style={{ width: bar, height: stroke, borderRadius: stroke, backgroundColor: color, position: 'absolute', transform: [{ rotate: '-45deg' }] }} />
    </View>
  );
}

export function IconCalendar({ size = 18, color = '#0A5C5A' }) {
  const stroke = Math.max(1.6, size * 0.095);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end' }}>
      <View style={{ position: 'absolute', top: 0, left: size * 0.24, width: stroke, height: size * 0.24, borderRadius: 2, backgroundColor: color }} />
      <View style={{ position: 'absolute', top: 0, right: size * 0.24, width: stroke, height: size * 0.24, borderRadius: 2, backgroundColor: color }} />
      <View style={{ width: size * 0.92, height: size * 0.8, borderRadius: size * 0.18, borderWidth: stroke, borderColor: color, overflow: 'hidden' }}>
        <View style={{ height: size * 0.24, backgroundColor: color, opacity: 0.22, borderBottomWidth: stroke * 0.8, borderBottomColor: color }} />
        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', paddingHorizontal: 1 }}>
          <View style={{ width: stroke * 1.15, height: stroke * 1.15, borderRadius: 2, backgroundColor: color }} />
          <View style={{ width: stroke * 1.15, height: stroke * 1.15, borderRadius: 2, backgroundColor: color }} />
          <View style={{ width: stroke * 1.15, height: stroke * 1.15, borderRadius: 2, backgroundColor: color }} />
        </View>
      </View>
    </View>
  );
}

export function IconClock({ size = 16, color = '#4A6363' }) {
  const stroke = Math.max(1.5, size * 0.1);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: stroke, height: size * 0.28, borderRadius: 2, backgroundColor: color, top: size * 0.2 }} />
      <View style={{ position: 'absolute', width: size * 0.24, height: stroke, borderRadius: 2, backgroundColor: color, right: size * 0.24, top: size * 0.48 - stroke / 2 }} />
    </View>
  );
}

export function IconBell({ size = 18, color = '#0A5C5A' }) {
  const stroke = Math.max(1.6, size * 0.095);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: stroke * 1.6, height: stroke * 1.2, borderRadius: 99, backgroundColor: color, marginBottom: -stroke * 0.4 }} />
      <View style={{ width: size * 0.66, height: size * 0.54, borderTopLeftRadius: size * 0.35, borderTopRightRadius: size * 0.35, borderWidth: stroke, borderBottomWidth: 0, borderColor: color }} />
      <View style={{ width: size * 0.86, height: stroke, borderRadius: 99, backgroundColor: color }} />
      <View style={{ width: size * 0.22, height: size * 0.13, borderBottomLeftRadius: 99, borderBottomRightRadius: 99, backgroundColor: color, marginTop: 1 }} />
    </View>
  );
}

export function IconUser({ size = 18, color = '#0A5C5A' }) {
  const stroke = Math.max(1.6, size * 0.095);
  const head = size * 0.38;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'space-between', paddingVertical: size * 0.06 }}>
      <View style={{ width: head, height: head, borderRadius: head / 2, borderWidth: stroke, borderColor: color }} />
      <View style={{ width: size * 0.78, height: size * 0.38, borderTopLeftRadius: size * 0.4, borderTopRightRadius: size * 0.4, borderWidth: stroke, borderBottomWidth: 0, borderColor: color }} />
    </View>
  );
}

export function IconCompass({ size = 18, color = '#0A5C5A' }) {
  const stroke = Math.max(1.6, size * 0.095);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.46, height: size * 0.2, flexDirection: 'row', transform: [{ rotate: '-45deg' }] }}>
        <View style={{ flex: 1, backgroundColor: color, borderTopLeftRadius: 99, borderBottomLeftRadius: 99 }} />
        <View style={{ flex: 1, borderWidth: stroke * 0.85, borderColor: color, borderTopRightRadius: 99, borderBottomRightRadius: 99 }} />
      </View>
    </View>
  );
}

export function IconHelp({ size = 18, color = '#0A5C5A' }) {
  const stroke = Math.max(1.6, size * 0.095);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.34, height: size * 0.26, borderTopLeftRadius: 99, borderTopRightRadius: 99, borderBottomRightRadius: 99, borderWidth: stroke * 0.9, borderLeftColor: color, borderTopColor: color, borderRightColor: color, borderBottomColor: 'transparent', marginTop: -size * 0.06 }} />
      <View style={{ width: stroke * 1.15, height: stroke * 1.15, borderRadius: 99, backgroundColor: color, marginTop: size * 0.05 }} />
    </View>
  );
}

export function IconCross({ size = 18, color = '#0A5C5A' }) {
  const arm = Math.max(3, size * 0.28);
  const len = size * 0.8;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: len, height: arm, borderRadius: arm / 2, backgroundColor: color, position: 'absolute' }} />
      <View style={{ width: arm, height: len, borderRadius: arm / 2, backgroundColor: color, position: 'absolute' }} />
    </View>
  );
}

export function IconFlask({ size = 18, color = '#3B5BDB' }) {
  const stroke = Math.max(1.5, size * 0.095);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.44, height: stroke * 1.1, borderRadius: 2, backgroundColor: color }} />
      <View style={{ width: size * 0.3, height: size * 0.24, borderLeftWidth: stroke, borderRightWidth: stroke, borderColor: color }} />
      <View style={{ width: size * 0.72, height: size * 0.46, borderRadius: size * 0.14, borderWidth: stroke, borderColor: color, overflow: 'hidden', justifyContent: 'flex-end', marginTop: -stroke * 0.4 }}>
        <View style={{ height: '48%', backgroundColor: color, opacity: 0.28 }} />
      </View>
    </View>
  );
}

export function IconShield({ size = 18, color = '#12805C' }) {
  const stroke = Math.max(1.5, size * 0.095);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.76, height: size * 0.84, borderTopLeftRadius: size * 0.14, borderTopRightRadius: size * 0.14, borderBottomLeftRadius: size * 0.45, borderBottomRightRadius: size * 0.45, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: size * 0.28, height: size * 0.16, borderLeftWidth: stroke * 0.9, borderBottomWidth: stroke * 0.9, borderColor: color, transform: [{ rotate: '-45deg' }], marginTop: -size * 0.06 }} />
      </View>
    </View>
  );
}

export function IconMapPin({ size = 15, color = '#4A6363' }) {
  const stroke = Math.max(1.4, size * 0.1);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.66, height: size * 0.66, borderRadius: size * 0.33, borderBottomRightRadius: 2, borderWidth: stroke, borderColor: color, transform: [{ rotate: '45deg' }], marginTop: -size * 0.14, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: size * 0.2, height: size * 0.2, borderRadius: 99, backgroundColor: color }} />
      </View>
    </View>
  );
}

export function IconPhone({ size = 14, color = '#4A6363' }) {
  const stroke = Math.max(1.4, size * 0.1);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.72, height: size * 0.72, borderBottomLeftRadius: size * 0.45, borderTopLeftRadius: size * 0.18, borderBottomRightRadius: size * 0.18, borderLeftWidth: stroke * 1.4, borderBottomWidth: stroke * 1.4, borderColor: color, transform: [{ rotate: '12deg' }] }} />
    </View>
  );
}

export function IconMail({ size = 16, color = '#4A6363' }) {
  const stroke = Math.max(1.4, size * 0.095);
  return (
    <View style={{ width: size, height: size * 0.74, borderRadius: size * 0.14, borderWidth: stroke, borderColor: color, overflow: 'hidden', alignItems: 'center' }}>
      <View style={{ width: size * 0.64, height: size * 0.64, borderBottomWidth: stroke, borderRightWidth: stroke, borderColor: color, transform: [{ rotate: '45deg' }], marginTop: -size * 0.38 }} />
    </View>
  );
}

export function IconLock({ size = 16, color = '#4A6363' }) {
  const stroke = Math.max(1.4, size * 0.095);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.48, height: size * 0.36, borderTopLeftRadius: 99, borderTopRightRadius: 99, borderWidth: stroke, borderBottomWidth: 0, borderColor: color, marginBottom: -stroke * 0.3 }} />
      <View style={{ width: size * 0.76, height: size * 0.54, borderRadius: size * 0.14, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: stroke * 1.3, height: size * 0.16, borderRadius: 99, backgroundColor: color }} />
      </View>
    </View>
  );
}

export function IconEye({ size = 17, color = '#7B9190', off = false }) {
  const stroke = Math.max(1.4, size * 0.095);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.9, height: size * 0.52, borderRadius: size * 0.5, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: size * 0.24, height: size * 0.24, borderRadius: 99, backgroundColor: color }} />
      </View>
      {off && <View style={{ position: 'absolute', width: size * 0.96, height: stroke, borderRadius: 99, backgroundColor: color, transform: [{ rotate: '-35deg' }] }} />}
    </View>
  );
}

export function IconBuilding({ size = 18, color = '#0A5C5A' }) {
  const stroke = Math.max(1.5, size * 0.09);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end' }}>
      <View style={{ width: size * 0.76, height: size * 0.88, borderTopLeftRadius: 4, borderTopRightRadius: 4, borderWidth: stroke, borderColor: color, paddingTop: size * 0.14, alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', gap: size * 0.12 }}>
          <View style={{ width: stroke * 1.2, height: stroke * 1.2, backgroundColor: color, borderRadius: 1 }} />
          <View style={{ width: stroke * 1.2, height: stroke * 1.2, backgroundColor: color, borderRadius: 1 }} />
        </View>
        <View style={{ width: size * 0.24, height: size * 0.26, borderTopLeftRadius: 2, borderTopRightRadius: 2, backgroundColor: color, opacity: 0.35 }} />
      </View>
    </View>
  );
}

export function IconVideo({ size = 18, color = '#0A5C5A' }) {
  const stroke = Math.max(1.5, size * 0.09);
  return (
    <View style={{ width: size, height: size, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.62, height: size * 0.56, borderRadius: size * 0.12, borderWidth: stroke, borderColor: color }} />
      <View style={{ width: 0, height: 0, marginLeft: 1, borderTopWidth: size * 0.18, borderBottomWidth: size * 0.18, borderRightWidth: size * 0.22, borderTopColor: 'transparent', borderBottomColor: 'transparent', borderRightColor: color }} />
    </View>
  );
}

export function IconCheck({ size = 15, color = '#FFFFFF' }) {
  const stroke = Math.max(2, size * 0.14);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.62, height: size * 0.34, borderLeftWidth: stroke, borderBottomWidth: stroke, borderColor: color, transform: [{ rotate: '-45deg' }], marginTop: -size * 0.12 }} />
    </View>
  );
}

export function IconChevronRight({ size = 14, color = '#FFFFFF' }) {
  const stroke = Math.max(1.8, size * 0.14);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.5, height: size * 0.5, borderTopWidth: stroke, borderRightWidth: stroke, borderColor: color, transform: [{ rotate: '45deg' }], marginLeft: -size * 0.14 }} />
    </View>
  );
}

export function IconHeart({ size = 18, color = '#12805C' }) {
  const lobe = size * 0.48;
  const half = lobe / 2;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: lobe, height: lobe, transform: [{ rotate: '-45deg' }], marginTop: size * 0.1 }}>
        <View style={{ width: lobe, height: lobe, backgroundColor: color, position: 'absolute', bottom: 0, left: 0, borderRadius: 2 }} />
        <View style={{ width: lobe, height: lobe, backgroundColor: color, position: 'absolute', top: -half, left: 0, borderRadius: half }} />
        <View style={{ width: lobe, height: lobe, backgroundColor: color, position: 'absolute', bottom: 0, right: -half, borderRadius: half }} />
      </View>
    </View>
  );
}

export function IconAlert({ size = 18, color = '#C9322C' }) {
  const stroke = Math.max(1.6, size * 0.1);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: stroke * 1.1, height: size * 0.34, borderRadius: 99, backgroundColor: color, marginBottom: size * 0.08 }} />
      <View style={{ width: stroke * 1.15, height: stroke * 1.15, borderRadius: 99, backgroundColor: color }} />
    </View>
  );
}

export function IconSparkle({ size = 18, color = '#B86E00' }) {
  const d = size * 0.56;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: d, height: d, borderRadius: 3, backgroundColor: color, transform: [{ rotate: '45deg' }], position: 'absolute' }} />
      <View style={{ width: size * 0.28, height: size * 0.28, borderRadius: 99, backgroundColor: '#FFFFFF', opacity: 0.7 }} />
    </View>
  );
}

export function IconLogOut({ size = 16, color = '#C9322C' }) {
  const stroke = Math.max(1.6, size * 0.1);
  return (
    <View style={{ width: size, height: size, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.48, height: size * 0.78, borderTopLeftRadius: 3, borderBottomLeftRadius: 3, borderWidth: stroke, borderRightWidth: 0, borderColor: color }} />
      <View style={{ width: size * 0.36, height: stroke, backgroundColor: color, marginLeft: -size * 0.14 }} />
      <View style={{ width: size * 0.26, height: size * 0.26, borderTopWidth: stroke, borderRightWidth: stroke, borderColor: color, transform: [{ rotate: '45deg' }], marginLeft: -size * 0.2 }} />
    </View>
  );
}

export function IconClipboard({ size = 16, color = '#4A6363' }) {
  const stroke = Math.max(1.4, size * 0.095);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.4, height: size * 0.16, borderRadius: 2, backgroundColor: color, marginBottom: -stroke * 0.7, zIndex: 1 }} />
      <View style={{ width: size * 0.74, height: size * 0.8, borderRadius: 3, borderWidth: stroke, borderColor: color, alignItems: 'center', justifyContent: 'center', gap: size * 0.1 }}>
        <View style={{ width: size * 0.4, height: stroke * 0.85, borderRadius: 1, backgroundColor: color }} />
        <View style={{ width: size * 0.4, height: stroke * 0.85, borderRadius: 1, backgroundColor: color }} />
      </View>
    </View>
  );
}

export function IconRefresh({ size = 14, color = '#0A5C5A' }) {
  const stroke = Math.max(1.5, size * 0.12);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: size * 0.82, height: size * 0.82, borderRadius: 99, borderWidth: stroke, borderColor: color, borderTopColor: 'transparent' }} />
      <View style={{ position: 'absolute', top: size * 0.06, right: size * 0.12, width: size * 0.24, height: size * 0.24, borderTopWidth: stroke, borderRightWidth: stroke, borderColor: color, transform: [{ rotate: '85deg' }] }} />
    </View>
  );
}

